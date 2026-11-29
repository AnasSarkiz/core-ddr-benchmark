// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout
// with lookahead-soft.patch. Before routing A13 bus k, sketch the next bus on
// the current board and pass it as soft look-ahead copper.
import { readFileSync, writeFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"
import { getPadEscape } from "./tests/fixtures/pad-escapes"

const [dir, depthArg, out] = process.argv.slice(2)
const depth = Number(depthArg)
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
const solve = (request: any, label: string): any[] | null => {
  const solver: any = new BusLanesPipelineSolver(structuredClone(request))
  const t0 = performance.now()
  solver.solve()
  console.log(`SOFT ${label} solved=${solver.solved} phase=${solver.phase} t=${((performance.now() - t0) / 1000).toFixed(1)}s ${String(solver.error ?? "").slice(0, 120)}`)
  return solver.solved ? solver.getOutput().traces : null
}
let traces: any[] = []
const phases = [1, 2, 3, 4]
for (const k of phases) {
  const sketches: any[] = []
  for (const later of phases.filter((p) => p > k && p <= k + depth)) {
    const own = new Set(load(`phase-${later}-start.srj.json`).connections.map((c: any) => c.name))
    const result = solve({ ...load(`phase-${later}-start.srj.json`), traces }, `phase=${k} sketch=${later}`)
    if (result) sketches.push(...result.filter((t: any) => own.has(t.connection_name)))
  }
  const result = solve({ ...load(`phase-${k}-start.srj.json`), traces, lookaheadSketches: sketches }, `phase=${k} route sketches=${sketches.length}`)
  if (!result) process.exit(0)
  traces = result
}
const remaining = { ...load("phase-5-error.srj.json"), traces: traces.map((t: any) => ({ ...t, isFixed: true })) }
const conn = remaining.connections.find((c: any) => c.name === "source_net_77")
console.log(`SOFT traces=${traces.length} pad77 ${getPadEscape({ input: { ...remaining, connections: [conn] }, connection: conn, end: 0, viaTargetLayer: "bottom" })}`)
writeFileSync(out!, JSON.stringify(remaining))
