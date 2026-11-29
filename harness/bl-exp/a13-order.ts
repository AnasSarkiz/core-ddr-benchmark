// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout.
// Does a joint solution for A13 phases 3 and 4 exist? Routes the given phase
// order on top of Core's phases 1-2, then writes the remaining request with
// every bus trace fixed, as Core hands it over.
import { readFileSync, writeFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"
import { getPadEscape } from "./tests/fixtures/pad-escapes"

const [dir, order, out] = process.argv.slice(2)
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
let traces = load("phase-3-start.srj.json").traces
for (const k of order!.split(",").map(Number)) {
  const request = { ...load(`phase-${k}-start.srj.json`), traces }
  const solver: any = new BusLanesPipelineSolver(structuredClone(request))
  const t0 = performance.now()
  solver.solve()
  console.log(`ORDER ${order} phase=${k} solved=${solver.solved} t=${((performance.now() - t0) / 1000).toFixed(1)}s ${String(solver.error ?? "").slice(0, 150)}`)
  if (!solver.solved) process.exit(0)
  traces = solver.getOutput().traces
}
const remaining = { ...load("phase-5-error.srj.json"), traces: traces.map((t: any) => ({ ...t, isFixed: true })) }
const conn = remaining.connections.find((c: any) => c.name === "source_net_77")
console.log(`ORDER pad77 ${getPadEscape({ input: { ...remaining, connections: [conn] }, connection: conn, end: 0, viaTargetLayer: "bottom" })}`)
writeFileSync(out!, JSON.stringify(remaining))
