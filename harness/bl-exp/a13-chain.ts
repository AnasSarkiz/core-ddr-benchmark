// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout.
// Replays A13 phases 3 and 4 as Core hands them over, optionally keeping one
// via site of pad 75 out of phase 3, then writes the remaining-phase request.
import { readFileSync, writeFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"
import { getPadEscape } from "./tests/fixtures/pad-escapes"

const [dir, mode, out] = process.argv.slice(2)
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
const keepout = (x: number, y: number) => ({ type: "rect", layers: ["top", "inner1", "inner2", "bottom"], center: { x, y }, width: 0.45, height: 0.45, connectedTo: [] })
let traces = load("phase-3-start.srj.json").traces
for (const k of [3, 4]) {
  const request = { ...load(`phase-${k}-start.srj.json`), traces }
  const input = k === 3 && mode === "keep75"
    ? { ...request, obstacles: [...request.obstacles, keepout(-6.0, 3.86)] }
    : request
  const solver: any = new BusLanesPipelineSolver(structuredClone(input))
  const t0 = performance.now()
  solver.solve()
  console.log(`CHAIN phase=${k} mode=${mode} solved=${solver.solved} t=${((performance.now() - t0) / 1000).toFixed(1)}s ${String(solver.error ?? "").slice(0, 150)}`)
  if (!solver.solved) process.exit(0)
  traces = solver.getOutput().traces
}
const coreEnd = load("phase-4-end.srj.json").traces
const differing = traces.filter((t: any) => JSON.stringify(t.route) !== JSON.stringify(coreEnd.find((c: any) => c.pcb_trace_id === t.pcb_trace_id)?.route)).map((t: any) => t.connection_name)
console.log(`CHAIN differsFromCore=${differing.length} ${differing.join(",")}`)
const coreRemaining = load("phase-5-error.srj.json")
console.log(`CHAIN coreRemainingTracesEqualPhase4End=${JSON.stringify(coreRemaining.traces) === JSON.stringify(coreEnd)} remainingKeys=${Object.keys(coreRemaining).join(",")}`)
const remaining = { ...coreRemaining, traces }
const conn = remaining.connections.find((c: any) => c.name === "source_net_77")
console.log(`CHAIN pad77 ${getPadEscape({ input: { ...remaining, connections: [conn] }, connection: conn, end: 0, viaTargetLayer: "bottom" })}`)
writeFileSync(out!, JSON.stringify(remaining))
