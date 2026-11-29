// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout.
// Emulates look-ahead for A13: before routing bus k, sketch every later bus
// on the current board (in Core order), route bus k with the sketches as
// supplied copper, then keep only bus k's own traces.
import { readFileSync, writeFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"
import { getPadEscape } from "./tests/fixtures/pad-escapes"

const [dir, out] = process.argv.slice(2)
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
const solve = (request: any, label: string): any[] | null => {
  const solver: any = new BusLanesPipelineSolver(structuredClone(request))
  const t0 = performance.now()
  solver.solve()
  console.log(`LOOK ${label} solved=${solver.solved} t=${((performance.now() - t0) / 1000).toFixed(1)}s ${String(solver.error ?? "").slice(0, 120)}`)
  return solver.solved ? solver.getOutput().traces : null
}
let traces: any[] = []
const phases = [1, 2, 3, 4]
for (const k of phases) {
  let sketched = traces
  for (const later of phases.filter((p) => p > k)) {
    const result = solve({ ...load(`phase-${later}-start.srj.json`), traces: sketched }, `phase=${k} sketch=${later}`)
    if (result) sketched = result
  }
  const result = solve({ ...load(`phase-${k}-start.srj.json`), traces: sketched }, `phase=${k} route`)
  if (!result) process.exit(0)
  const own = new Set(load(`phase-${k}-start.srj.json`).connections.map((c: any) => c.name))
  traces = [...traces, ...result.filter((t: any) => own.has(t.connection_name))]
}
const remaining = { ...load("phase-5-error.srj.json"), traces: traces.map((t: any) => ({ ...t, isFixed: true })) }
const conn = remaining.connections.find((c: any) => c.name === "source_net_77")
console.log(`LOOK traces=${traces.length} pad77 ${getPadEscape({ input: { ...remaining, connections: [conn] }, connection: conn, end: 0, viaTargetLayer: "bottom" })}`)
writeFileSync(out!, JSON.stringify(remaining))
