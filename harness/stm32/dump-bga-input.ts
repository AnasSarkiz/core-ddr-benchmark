// Diagnostic only; never part of a PR. Runs Pipeline 9 on a Core phase SRJ up to
// the point where it selects (or does not select) the BGA escape strategy, saves
// the exact BgaEscapeRoutingSolver input, and reports how that solver ends.
import { readFileSync, writeFileSync } from "node:fs"
import { gunzipSync, gzipSync } from "node:zlib"
import { BgaEscapeRoutingSolver } from "@tscircuit/bga-escape-routing-solver"
import { AutoroutingPipelineSolver9_PreloadedTraceGraph } from "lib/autorouter-pipelines/AutoroutingPipeline9_PreloadedTraceGraph/AutoroutingPipelineSolver9_PreloadedTraceGraph"

const [label, srjPath, outPath] = process.argv.slice(2)
const raw = JSON.parse(gunzipSync(readFileSync(srjPath!)).toString())
const srj = raw.simpleRouteJson ?? raw
const pipeline: any = new AutoroutingPipelineSolver9_PreloadedTraceGraph(srj, { cacheProvider: null })
const deadline = performance.now() + 240_000
let attempt: any
while (!pipeline.solved && !pipeline.failed && performance.now() < deadline) {
  pipeline.step()
  const hd = pipeline.highDensityRouteSolver
  if (!hd) continue
  attempt = hd.bgaEscapeAttempt
  if (attempt || hd.iterations >= 1) break
}
if (!attempt) {
  console.log(`BGAIN ${label} selected=false pipelineFailed=${pipeline.failed} error=${String(pipeline.error).slice(0, 160)} hdReached=${Boolean(pipeline.highDensityRouteSolver)}`)
  process.exit(0)
}
const input = attempt.solver.input
writeFileSync(outPath!, gzipSync(JSON.stringify(input), { level: 9 }))
const started = performance.now()
const solver: any = new BgaEscapeRoutingSolver(structuredClone(input))
solver.MAX_ITERATIONS = 1e9
while (!solver.solved && !solver.failed && performance.now() - started < 200_000) solver.step()
console.log(`BGAIN ${label} selected=true connections=${input.board.connections.length} pointPairs=${input.pointPairs.length} fixedTraces=${input.board.fixedTraces.length} layers=${input.board.layerCount} signal=${input.signalLayers} pitch=${input.bga.pitch} solved=${solver.solved} failure=${solver.failure ?? "none"} error=${String(solver.error).slice(0, 140)} stats=${JSON.stringify(solver.stats)} ms=${Math.round(performance.now() - started)}`)
