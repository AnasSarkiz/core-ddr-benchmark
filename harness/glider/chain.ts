// Routes bus-lanes requests one after another on one board, handing each
// request the copper of the ones before it, the way Core's phases do.
// Usage: bun chain.ts <out-dir> <request.srj.json.gz>...
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { gunzipSync, gzipSync } from "node:zlib"
import { BusLanesPipelineSolver } from "./lib"
import { busLengthReports } from "./lib/route-lengths"

const [outDir, ...requestPaths] = process.argv.slice(2)
mkdirSync(outDir, { recursive: true })
const started = performance.now()
const elapsed = () => ((performance.now() - started) / 1000).toFixed(1)
let boardTraces: any[] = []
for (const requestPath of requestPaths) {
  const requestName = requestPath.split("/").at(-1)!.replace(".srj.json.gz", "")
  const request = JSON.parse(gunzipSync(readFileSync(requestPath)).toString("utf8"))
  const input = { ...request, traces: boardTraces }
  const requestStarted = performance.now()
  const solver: any = new BusLanesPipelineSolver(input, { maxRoutingTimeMs: 900_000 })
  let lastPhase = ""
  while (!solver.solved && !solver.failed) {
    solver.step()
    if (solver.phase !== lastPhase) {
      lastPhase = solver.phase
      console.log(`CHAIN t=${elapsed()}s ${requestName} phase=${solver.phase} iter=${solver.iterations}`)
    }
  }
  const seconds = ((performance.now() - requestStarted) / 1000).toFixed(1)
  console.log(`CHAIN ${requestName} solved=${solver.solved} failed=${solver.failed} seconds=${seconds} failureCode=${solver.failureCode} error=${solver.error}`)
  if (!solver.solved) break
  for (const report of busLengthReports(input, solver.traces)) {
    const lengths = report.lengths.map((length: any) => length.totalLengthMm)
    console.log(`CHAIN ${requestName} bus=${report.busId} min=${report.minLengthMm} tolerance=${report.toleranceMm} skew=${report.skewMm} matched=${report.matched} aboveMinimum=${report.aboveMinimumLength} shortest=${Math.min(...lengths).toFixed(3)} longest=${Math.max(...lengths).toFixed(3)}`)
  }
  writeFileSync(`${outDir}/chain-${requestName}.json.gz`, gzipSync(JSON.stringify(solver.traces)))
  boardTraces = [...boardTraces, ...solver.traces.map((trace: any) => ({ ...trace, isFixed: true }))]
}
console.log(`CHAIN done t=${elapsed()}s traces=${boardTraces.length}`)
