// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout.
// Replays a board's bus phases as Core #5978 hands them over: each request
// carries the later phases as pendingRoutingAccess. Writes the remaining
// request with the routed buses as fixed traces.
import { readFileSync, writeFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"

const [dir, busPhases, withPending, out] = process.argv.slice(2)
const count = Number(busPhases)
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
const access = (request: any): any => ({ connections: request.connections, buses: request.buses })
const requests = Array.from({ length: count + 1 }, (_, i) => load(`phase-${i + 1}-start.srj.json`))
let traces: any[] = []
for (let k = 0; k < count; k++) {
  const pending = withPending === "pending" ? requests.slice(k + 1).map(access) : undefined
  const solver: any = new BusLanesPipelineSolver(structuredClone({ ...requests[k], traces, pendingRoutingAccess: pending }))
  const t0 = performance.now()
  const ms: Record<string, number> = {}
  while (!solver.solved && !solver.failed) {
    const phase = solver.phase
    const started = performance.now()
    solver.step()
    ms[phase] = (ms[phase] ?? 0) + performance.now() - started
  }
  console.log(`PEND own-phases ${Object.entries(ms).map(([phase, value]) => `${phase}=${(value / 1000).toFixed(1)}`).join(" ")}`)
  console.log(`PEND phase=${k + 1} solved=${solver.solved} kept=${solver.stats?.sealedPendingPadsKept} reused=${solver.stats?.reusedNextRequestPlan} pads=${solver.stats?.sealedPendingPads} t=${((performance.now() - t0) / 1000).toFixed(1)}s ${String(solver.error ?? "").slice(0, 120)} ${(solver.stats?.DIAG ?? []).join(" ")}`)
  if (!solver.solved) process.exit(0)
  traces = solver.getOutput().traces.map((t: any) => ({ ...t, isFixed: true }))
}
writeFileSync(out!, JSON.stringify({ ...requests[count], traces }))
