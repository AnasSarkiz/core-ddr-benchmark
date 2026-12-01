// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout.
// Replays A13's four bus phases as Core #5978 would hand them over: each
// request carries the later phases as pendingRoutingAccess.
import { readFileSync, writeFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"
import { getPadEscape } from "./lib/pad-escape"

const [dir, withPending, out] = process.argv.slice(2)
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
const access = (request: any): any => ({ connections: request.connections, buses: request.buses })
const later = [2, 3, 4].map((k) => load(`phase-${k}-start.srj.json`))
const remainingRequest = load("phase-5-error.srj.json")
let traces: any[] = []
for (const k of [1, 2, 3, 4]) {
  const pending = withPending === "pending"
    ? [...later.slice(k - 1).map(access), access(remainingRequest)]
    : undefined
  const request = { ...load(`phase-${k}-start.srj.json`), traces, pendingRoutingAccess: pending }
  const solver: any = new BusLanesPipelineSolver(structuredClone(request))
  const t0 = performance.now()
  solver.solve()
  console.log(`PEND phase=${k} solved=${solver.solved} sealed=${solver.stats?.sealedPendingPads} kept=${solver.stats?.sealedPendingPadsKept} reused=${solver.stats?.reusedNextRequestPlan} planned=${solver.stats?.nextRequestPlanned} checkMs=${Math.round(solver.stats?.sealedPendingPadCheckMs ?? 0)} attempts=${solver.stats?.sealedPendingPadAttempts?.join("|")} pads=${solver.stats?.sealedPendingPadPorts} t=${((performance.now() - t0) / 1000).toFixed(1)}s ${String(solver.error ?? "").slice(0, 120)}`)
  if (!solver.solved) process.exit(0)
  traces = solver.getOutput().traces.map((t: any) => ({ ...t, isFixed: true }))
}
const remaining = { ...remainingRequest, traces: traces.map((t: any) => ({ ...t, isFixed: true })) }
const conn = remaining.connections.find((c: any) => c.name === "source_net_77")
console.log(`PEND pad77 ${getPadEscape({ input: { ...remaining, connections: [conn] }, connection: conn, end: 0, viaTargetLayer: "bottom" })}`)
writeFileSync(out!, JSON.stringify(remaining))
