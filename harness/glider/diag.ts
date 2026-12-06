// Runs one bus-lanes request inside a bus-lanes-solver checkout and records
// where the pipeline goes, what it throws, and the joined traces it rejects.
// Usage: bun diag.ts <input.srj.json.gz> <out-dir>
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { gunzipSync, gzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"
import { traceStaysInsideOutline } from "./lib/board-outline"
import { joinedSignalGeometryIsValid } from "./lib/joined-signal-geometry"
import { tuningPathIsSelfClear } from "./lib/length-tuning"
import { nativeSignalGeometryIsValid } from "./lib/native-signal-geometry"
import { routeAnglesAreConventional } from "./lib/route-angle-validation"
import { busLengthReports } from "./lib/route-lengths"

const [inputPath, outDir] = process.argv.slice(2)
mkdirSync(outDir, { recursive: true })
const input = JSON.parse(gunzipSync(readFileSync(inputPath)).toString("utf8"))
const dump = (name: string, value: unknown) =>
  writeFileSync(`${outDir}/${name}.json.gz`, gzipSync(JSON.stringify(value)))

const started = performance.now()
const elapsed = () => ((performance.now() - started) / 1000).toFixed(2)
const solver: any = new BusLanesPipelineSolver(input)
console.log(
  `DIAG options=${JSON.stringify(solver.options)} MAX_ITERATIONS=${solver.MAX_ITERATIONS}`,
)

function selfClearRuns(trace: any) {
  const clearance =
    input.minTraceToPadEdgeClearance ?? input.defaultObstacleMargin ?? 0.075
  const runs: any[][] = []
  let run: any[] = []
  for (const point of trace.route) {
    if (
      point.route_type !== "wire" ||
      (run.length > 0 && run[0].layer !== point.layer)
    ) {
      if (run.length > 1) runs.push(run)
      run = []
    }
    if (point.route_type === "wire") run.push(point)
  }
  if (run.length > 1) runs.push(run)
  return runs.map((points) => ({
    layer: points[0].layer,
    points: points.length,
    selfClear: tuningPathIsSelfClear(
      points,
      points.reduce((width, point) => Math.max(width, point.width), 0) +
        clearance,
    ),
  }))
}

function describe(trace: any) {
  return {
    connection_name: trace.connection_name,
    valid: joinedSignalGeometryIsValid({
      input,
      trace,
      smoothTuning: solver.options?.smoothTuning,
    }),
    insideOutline: traceStaysInsideOutline(input, trace),
    nativeGeometry: nativeSignalGeometryIsValid(trace),
    conventionalAngles: routeAnglesAreConventional([trace]),
    runs: selfClearRuns(trace),
  }
}

let lastPhase = ""
let lastAttempt = -1
let lastChild: unknown
let finishingSeen = 0
let steps = 0
let lastBeat = performance.now()
let beats = 0
const summarize = (stats: any) =>
  JSON.stringify(stats ?? {}, (key, value) =>
    Array.isArray(value) && value.length > 6 ? `[${value.length} items]` : value,
  ).slice(0, 700)
while (!solver.solved && !solver.failed) {
  const hadFinishing = Boolean(solver.surfaceFinishing)
  solver.step()
  steps++
  if (performance.now() - lastBeat > 15000) {
    lastBeat = performance.now()
    beats++
    console.log(
      `DIAG beat t=${elapsed()}s step=${steps} iter=${solver.iterations} phase=${solver.phase} childPhase=${solver.child?.phase} lane=${solver.stats?.lane}/${solver.stats?.totalLanes} pass=${solver.stats?.congestionPass} conflicts=${solver.stats?.conflictingLanes}`,
    )
    if (beats % 4 === 1 && beats < 30)
      dump(`provisional-${beats}`, { lanes: solver.child?.traces ?? [], escapes: solver.escapes })
  }
  if (solver.phase !== lastPhase || solver.attempt !== lastAttempt) {
    console.log(
      `DIAG t=${elapsed()}s step=${steps} iter=${solver.iterations} attempt=${solver.attempt} phase=${solver.phase} strategy=${solver.carrierStrategy?.name} stage=${solver.stats?.routingStage}`,
    )
    lastPhase = solver.phase
    lastAttempt = solver.attempt
  }
  if (solver.child && solver.child !== lastChild) {
    lastChild = solver.child
    console.log(
      `DIAG t=${elapsed()}s new child connections=${solver.child.input?.connections?.length} MAX_ITERATIONS=${solver.child.MAX_ITERATIONS}`,
    )
  }
  if (!hadFinishing && solver.surfaceFinishing) {
    finishingSeen++
    const joined = solver.traces ?? []
    const lanes = [
      ...(solver.completedLanes ?? []),
      ...(solver.child?.traces ?? []),
    ]
    const described = joined.map(describe)
    console.log(
      `DIAG t=${elapsed()}s surfaceFinishing #${finishingSeen} started: joined=${joined.length} lanes=${lanes.length} escapes=${solver.escapes?.length} childFailed=${solver.child?.failed} childError=${solver.child?.error}`,
    )
    for (const row of described)
      if (!row.valid) console.log(`DIAG invalid ${JSON.stringify(row)}`)
    try {
      for (const report of busLengthReports(input, joined))
        console.log(`DIAG joined-length ${JSON.stringify(report)}`)
    } catch (error) {
      console.log(`DIAG joined-length failed: ${error}`)
    }
    dump(`finishing-${finishingSeen}`, {
      joined,
      lanes,
      escapes: solver.escapes,
      described,
    })
  }
}
console.log(
  `DIAG t=${elapsed()}s done solved=${solver.solved} failed=${solver.failed} failureCode=${solver.failureCode} error=${solver.error} steps=${steps} iterations=${solver.iterations}`,
)
console.log(`DIAG stats=${JSON.stringify(solver.stats)}`)
if (solver.solved) {
  for (const report of busLengthReports(input, solver.traces))
    console.log(`DIAG final-length ${JSON.stringify(report)}`)
  dump("solved-traces", solver.traces)
}
