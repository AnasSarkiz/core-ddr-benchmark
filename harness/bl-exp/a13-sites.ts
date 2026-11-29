// Diagnostic only; never part of a PR. Counts the expanded via sites of A13
// pads 75 and 77 (and their neighbours) after each Core bus phase.
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { getCopperLayerNames } from "@tscircuit/fanout-solver"
import { expandedSignalSites } from "./lib/expanded-signal-sites"

const dir = process.argv[2]!
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
const states: [string, any][] = [["before-1", load("phase-1-start.srj.json")]]
for (let k = 1; k <= 4; k++) states.push([`after-${k}`, { ...load(`phase-${k}-start.srj.json`), traces: load(`phase-${k}-end.srj.json`).traces }])
const targets = [[-5.6, 3.46], [-5.6, 2.66], [-6.4, 3.46], [-5.6, 1.86]]
for (const [name, input] of states) {
  const row: string[] = []
  for (const [x, y] of targets) {
    const pad = input.obstacles.find((o: any) => Math.hypot(o.center.x - x, o.center.y - y) < 0.05)
    const port = pad.circuitJsonMetadata?.pcb_port_id ?? "p"
    const point = { x: pad.center.x, y: pad.center.y, layer: pad.layers[0], layers: pad.layers, pcb_port_id: port }
    const connection = { name: port, pointsToConnect: [point, point] }
    const search = expandedSignalSites({ input: { ...input, connections: [connection] }, connection, targetLayer: getCopperLayerNames(input.layerCount).at(-1)! })
    let step = search.next()
    while (!step.done) step = search.next()
    const sites = step.value[0].map((s: any) => `(${s.point.x.toFixed(2)},${s.point.y.toFixed(2)})`)
    row.push(`pad(${x},${y})[${pad.connectedTo.find((c: string) => c.startsWith("source_net_"))}] ${sites.length}: ${sites.slice(0, 6).join(" ")}`)
  }
  console.log(`SITES ${name} | ${row.join(" | ")}`)
}
