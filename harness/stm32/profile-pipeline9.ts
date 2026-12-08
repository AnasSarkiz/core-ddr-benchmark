// Diagnostic only; never part of a PR. Runs Pipeline 9 on a Core phase SRJ and
// prints the time spent in each pipeline stage.
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { AutoroutingPipelineSolver9_PreloadedTraceGraph } from "lib/autorouter-pipelines/AutoroutingPipeline9_PreloadedTraceGraph/AutoroutingPipelineSolver9_PreloadedTraceGraph"

const [label, srjPath] = process.argv.slice(2)
const raw = JSON.parse(gunzipSync(readFileSync(srjPath!)).toString())
const srj = raw.simpleRouteJson ?? raw
const pipeline: any = new AutoroutingPipelineSolver9_PreloadedTraceGraph(srj, { cacheProvider: null })
const started = performance.now()
let bgaSelectedAtMs: number | undefined
let bgaDoneAtMs: number | undefined
const deadline = started + 280_000
const wallByPhase: Record<string, number> = {}
const firstStepByPhase: Record<string, number> = {}
while (!pipeline.solved && !pipeline.failed && performance.now() < deadline) {
  const phase = pipeline.getCurrentPhase()
  const before = performance.now()
  pipeline.step()
  const elapsed = performance.now() - before
  wallByPhase[phase] = (wallByPhase[phase] ?? 0) + elapsed
  if (firstStepByPhase[phase] === undefined) firstStepByPhase[phase] = elapsed
  const attempt = pipeline.highDensityRouteSolver?.bgaEscapeAttempt
  if (attempt && bgaSelectedAtMs === undefined) bgaSelectedAtMs = performance.now() - started
  if (attempt?.solver.solved && bgaDoneAtMs === undefined) bgaDoneAtMs = performance.now() - started
}
const totalMs = performance.now() - started
console.log(`P9PROFILE ${label} solved=${pipeline.solved} failed=${pipeline.failed} error=${String(pipeline.error).slice(0, 160)} totalMs=${Math.round(totalMs)} bgaSelectedAtMs=${bgaSelectedAtMs === undefined ? "never" : Math.round(bgaSelectedAtMs)} bgaDoneAtMs=${bgaDoneAtMs === undefined ? "never" : Math.round(bgaDoneAtMs)} connections=${srj.connections.length} traces=${(srj.traces ?? []).length}`)
const order = pipeline.pipelineDef.map((step: any) => step.solverName)
for (const name of order) {
  const ms = pipeline.timeSpentOnPhase[name]
  if (ms === undefined) continue
  console.log(`P9STAGE ${label} ${String(Math.round(ms)).padStart(7)} ms ${((ms / totalMs) * 100).toFixed(1).padStart(5)}% ${name}`)
}
for (const name of order) {
  if (wallByPhase[name] === undefined) continue
  console.log(`P9WALL ${label} ${String(Math.round(wallByPhase[name]!)).padStart(7)} ms wall, first step ${String(Math.round(firstStepByPhase[name]!)).padStart(7)} ms  ${name}`)
}
console.log(`P9HDSTATS ${label} ${JSON.stringify(pipeline.highDensityRouteSolver?.stats ?? {}).slice(0, 500)}`)
