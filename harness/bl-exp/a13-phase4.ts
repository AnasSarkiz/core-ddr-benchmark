// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout.
// Solves A13's fourth byte request as Core hands it, records the pipeline
// phases, and checks pad 77 (source_net_77) escapes and pending exit guides.
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"
import { pendingPackageExits } from "./lib/pending-lane-certificates"
import { fixedCopper } from "./lib/vector-scene"
import { getPadEscape } from "./tests/fixtures/pad-escapes"

const dir = process.argv[2]!
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
const base = load("phase-4-start.srj.json")
// Optional experiment: reserve pad 77's last via site as a keepout.
const mode = process.argv[3] ?? "plain"
const dropped = [...mode.matchAll(/minus(\d+)/g)].map((m) => `source_net_${m[1]}`)
const kept = { ...base, traces: base.traces.filter((t: any) => !dropped.includes(t.connection_name)) }
console.log(`A13 mode=${mode} dropped=${dropped.join(",")} traces=${kept.traces.length}`)
const input = mode.startsWith("reserve")
  ? {
      ...kept,
      obstacles: [
        ...kept.obstacles,
        ...(mode.includes("site146")
          ? [
              { type: "rect", layers: ["top", "inner1", "inner2", "bottom"], center: { x: -6.0, y: 1.46 }, width: 0.45, height: 0.45, connectedTo: [] },
            ]
          : [
              { type: "rect", layers: ["top", "inner1", "inner2", "bottom"], center: { x: -6.0, y: 2.26 }, width: 0.45, height: 0.45, connectedTo: [] },
              { type: "rect", layers: ["top"], center: { x: -5.8, y: 2.46 }, width: 0.3, height: 0.3, connectedTo: [] },
            ]),
      ],
    }
  : kept
const remaining = load("phase-5-error.srj.json")
const solver: any = new BusLanesPipelineSolver(structuredClone(input))
const phases: string[] = []
const t0 = performance.now()
while (!solver.solved && !solver.failed) {
  solver.step()
  const p = String(solver.phase ?? solver.child?.phase)
  if (phases.at(-1) !== p) phases.push(p)
}
console.log(`A13 solved=${solver.solved} t=${((performance.now() - t0) / 1000).toFixed(1)}s error=${String(solver.error).slice(0, 200)}`)
console.log(`A13 phases ${phases.slice(0, 60).join(" > ")}`)
console.log(`A13 stats ${JSON.stringify(solver.stats).slice(0, 600)}`)
const traces = solver.getOutput().traces
const t75 = traces.find((t: any) => t.connection_name === "source_net_75")
console.log(`A13 net75 ${JSON.stringify(t75.route.map((p: any) => [+p.x.toFixed(2), +p.y.toFixed(2), p.layer ?? p.route_type]))}`)
const conn = remaining.connections.find((c: any) => c.name === "source_net_77")
for (const [name, ts] of [["before", input.traces], ["after", traces]] as const)
  console.log(`A13 pad77 ${name} ${getPadEscape({ input: { ...base, traces: ts, connections: [conn] }, connection: conn, end: 0, viaTargetLayer: "bottom" })}`)
const search = pendingPackageExits(input, fixedCopper(input))
let step = search.next()
while (!step.done) step = search.next()
const near = step.value.filter((c: any) => Math.hypot(c.a.x + 5.6, c.a.y - 2.66) < 1.5 || Math.hypot(c.b.x + 5.6, c.b.y - 2.66) < 1.5)
console.log(`A13 pendingExits total=${step.value.length} nearPad77=${JSON.stringify(near.map((c: any) => [c.owners?.slice(0, 2), +c.a.x.toFixed(2), +c.a.y.toFixed(2), +c.b.x.toFixed(2), +c.b.y.toFixed(2), c.layer]))}`)
