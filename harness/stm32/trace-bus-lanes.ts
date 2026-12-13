// Diagnostic only; never part of a PR. Steps the bus-lanes pipeline on a Core
// phase request the way Core's BusLanesAutorouter does and logs where time goes.
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "@tscircuit/bus-lanes-solver"
import { getBusLanesInputFromSrj } from "../lib/utils/autorouting/get-bus-lanes-input-from-srj"

const [label, srjPath, limitSeconds] = process.argv.slice(2)
const raw = JSON.parse(gunzipSync(readFileSync(srjPath!)).toString())
const srj = raw.simpleRouteJson ?? raw
console.log(`BLTRACE ${label} keys=${Object.keys(raw).join(",")} connections=${srj.connections.length} buses=${(srj.buses ?? []).length} differentialPairs=${(srj.differentialPairs ?? []).length} traces=${(srj.traces ?? []).length} layers=${srj.layerCount}`)
for (const bus of srj.buses ?? []) console.log(`BLBUS ${label} ${JSON.stringify({ ...bus, connectionNames: `${bus.connectionNames?.length} names` }).slice(0, 300)}`)
const solver: any = new BusLanesPipelineSolver(getBusLanesInputFromSrj(srj), { reserveEscapeSites: "auto", hasLaterBusRequest: false })
const started = performance.now()
const deadline = started + Number(limitSeconds) * 1000
let phase = ""
let phaseStarted = started
let phaseIterations = 0
let nextReport = started + 30_000
while (!solver.solved && !solver.failed && performance.now() < deadline) {
  if (solver.phase !== phase) {
    if (phase) console.log(`BLPHASE ${label} ${phase.padEnd(34)} ${((performance.now() - phaseStarted) / 1000).toFixed(1).padStart(7)} s ${String(solver.iterations - phaseIterations).padStart(8)} steps`)
    phase = solver.phase
    phaseStarted = performance.now()
    phaseIterations = solver.iterations
  }
  solver.step()
  if (performance.now() > nextReport) {
    console.log(`BLTICK ${label} t=${((performance.now() - started) / 1000).toFixed(0)}s phase=${solver.phase} iterations=${solver.iterations} progress=${Number(solver.progress ?? 0).toFixed(3)} traces=${solver.traces?.length ?? 0}`)
    nextReport += 30_000
  }
}
console.log(`BLPHASE ${label} ${phase.padEnd(34)} ${((performance.now() - phaseStarted) / 1000).toFixed(1).padStart(7)} s ${String(solver.iterations - phaseIterations).padStart(8)} steps (last)`)
console.log(`BLEND ${label} solved=${solver.solved} failed=${solver.failed} failureCode=${solver.failureCode} error=${String(solver.error).slice(0, 300)} totalS=${((performance.now() - started) / 1000).toFixed(1)} iterations=${solver.iterations} traces=${solver.traces?.length ?? 0} stats=${JSON.stringify(solver.stats ?? {}).slice(0, 500)}`)
