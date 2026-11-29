// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout
// with pad-escapes on main. For each Core bus phase (start = request, end =
// request plus its output), reports which terminals of the failing remaining
// phase change escape kind (via_site / surface_exit / none).
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { getPadEscape } from "./tests/fixtures/pad-escapes"

const [dir, phaseCountArg] = process.argv.slice(2)
const load = (name: string): any => {
  const raw = JSON.parse(gunzipSync(readFileSync(`${dir}/${name}.gz`)).toString())
  return raw.simpleRouteJson ?? raw
}
const phaseCount = Number(phaseCountArg)
const remaining = load(`phase-${phaseCount}-error.srj.json`)
const states: { name: string; input: any }[] = []
for (let k = 1; k < phaseCount; k++) {
  const start = load(`phase-${k}-start.srj.json`)
  if (k === 1) states.push({ name: "before-1", input: start })
  states.push({ name: `after-${k}`, input: { ...start, traces: load(`phase-${k}-end.srj.json`).traces } })
}
states.push({ name: "remaining", input: remaining })
const target = remaining.layerCount === 2 ? "bottom" : "bottom"
const rows = new Map<string, string[]>()
for (const state of states) {
  for (const connection of remaining.connections)
    connection.pointsToConnect.forEach((p: any, end: number) => {
      const key = `${connection.name}:${end}@(${p.x.toFixed(2)},${p.y.toFixed(2)},${p.layer})`
      let kind: string
      try {
        kind = String(getPadEscape({ input: { ...state.input, connections: [connection] }, connection, end, viaTargetLayer: target }))
      } catch (e) {
        kind = `error:${String(e).slice(0, 40)}`
      }
      rows.set(key, [...(rows.get(key) ?? []), kind])
    })
  const counts: Record<string, number> = {}
  for (const r of rows.values()) counts[r.at(-1)!] = (counts[r.at(-1)!] ?? 0) + 1
  console.log(`ESC ${state.name} ${JSON.stringify(counts)}`)
}
for (const [key, row] of rows) if (new Set(row).size > 1 || row.at(-1) === "null") console.log(`ESC change ${key} ${row.join(" -> ")}`)
