// Diagnostic only; never part of a PR. Run from a bus-lanes-solver checkout.
// Counts the pads of a remaining-phase request that the copper already on the
// board has sealed (no via site and no surface exit).
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { getPadEscape } from "./lib/pad-escape"

for (const file of process.argv.slice(2)) {
  const raw = JSON.parse(gunzipSync(readFileSync(file)).toString())
  const request = raw.simpleRouteJson ?? raw
  const counts: Record<string, number> = {}
  const sealed: string[] = []
  for (const connection of request.connections)
    connection.pointsToConnect.forEach((point: any, end: number) => {
      let kind: string
      try {
        kind = String(getPadEscape({ input: { ...request, connections: [connection] }, connection, end, viaTargetLayer: "bottom" }))
      } catch (error) {
        kind = "error:" + String(error).slice(0, 60)
      }
      counts[kind] = (counts[kind] ?? 0) + 1
      if (kind === "null") sealed.push(`${connection.name}:${point.pcb_port_id}`)
    })
  console.log(`SEALED ${file.split("/").at(-1)} connections=${request.connections.length} traces=${(request.traces ?? []).length} ${JSON.stringify(counts)} ${sealed.join(",")}`)
}
