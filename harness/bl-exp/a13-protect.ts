// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout
// with the sealed-pads patch. A13 replay of "earlier phase leaves room":
// route ram_byte0 (phase 3) around a sketch of ram_byte1 (phase 4) that keeps
// one site of each pad ram_byte1 would seal, then route ram_byte1 with its
// own sealed-pad reroute, then write the remaining request.
import { readFileSync, writeFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"
import { getPadEscape } from "./lib/pad-escape"
import { getSealedPendingPads, getViaSiteKeepouts } from "./lib/pending-via-sites"
import { routeCopper } from "./lib/vector-scene"

const [dir, mode, siteArg, out] = process.argv.slice(2)
const site = Number(siteArg)
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
const remainingRequest = load("phase-5-error.srj.json")
const remainingAccess = { connections: remainingRequest.connections }
const solve = (request: any, label: string, options: any = {}): any[] | null => {
  const solver: any = new BusLanesPipelineSolver(structuredClone(request), options)
  const t0 = performance.now()
  solver.solve()
  console.log(`PROT ${label} solved=${solver.solved} t=${((performance.now() - t0) / 1000).toFixed(1)}s sealed=${solver.stats?.sealedPendingPads} kept=${solver.stats?.sealedPendingPadsKept} ${String(solver.error ?? solver.stats?.sealedPendingPadsRerouteError ?? "").slice(0, 120)}`)
  return solver.solved ? solver.getOutput().traces : null
}
const own = (request: any, traces: any[]) => {
  const names = new Set(request.connections.map((c: any) => c.name))
  return traces.filter((t: any) => names.has(t.connection_name))
}
let traces: any[] = []
for (const k of [1, 2]) {
  const request = { ...load(`phase-${k}-start.srj.json`), traces }
  traces = solve(request, `phase=${k}`)!
}
const p3 = load("phase-3-start.srj.json")
const p4 = load("phase-4-start.srj.json")
const before3 = traces
// What ram_byte1 does after a plain ram_byte0.
const plain3 = solve({ ...p3, traces: before3 }, "phase=3 plain")!
const plain4 = solve({ ...p4, traces: plain3 }, "phase=4 sketch")!
const sealed = getSealedPendingPads(
  { ...p4, traces: plain3, pendingRoutingAccess: [remainingAccess] },
  own(p4, plain4),
)
console.log(`PROT sealed after plain=${sealed.map((p) => `${p.port}:${p.openSites.length}`).join(",")}`)
let routed3 = plain3
if (sealed.length && mode !== "none") {
  const keepouts = sealed.flatMap((p) => getViaSiteKeepouts(p.openSites[Math.min(site, p.openSites.length - 1)]!))
  const protectedSketch = solve(
    { ...p4, traces: before3, obstacles: [...p4.obstacles, ...keepouts] },
    `phase=4 protected-sketch site=${site}`,
  )
  if (protectedSketch) {
    const sketch = own(p4, protectedSketch)
    routed3 =
      mode === "soft"
        ? solve({ ...p3, traces: before3 }, "phase=3 soft", { lookaheadCopper: sketch.flatMap(routeCopper) })!
        : own(p3, solve({ ...p3, traces: [...before3, ...sketch.map((t: any) => ({ ...t, isFixed: true }))] }, "phase=3 hard") ?? []).concat(before3)
  }
}
if (!routed3) process.exit(0)
const final = solve({ ...p4, traces: routed3, pendingRoutingAccess: [remainingAccess] }, "phase=4 real")
if (!final) process.exit(0)
const remaining = { ...remainingRequest, traces: final.map((t: any) => ({ ...t, isFixed: true })) }
const conn = remaining.connections.find((c: any) => c.name === "source_net_77")
console.log(`PROT pad77 ${getPadEscape({ input: { ...remaining, connections: [conn] }, connection: conn, end: 0, viaTargetLayer: "bottom" })}`)
writeFileSync(out!, JSON.stringify(remaining))
