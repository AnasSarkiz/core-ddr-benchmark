// Runs Core's phase-2 router (Pipeline 9) on each SRJ given and prints whether it routes.
import { readFileSync } from "fs"; import { gunzipSync } from "zlib"
import { AutoroutingPipelineSolver9_PreloadedTraceGraph } from "@tscircuit/capacity-autorouter"
for (const path of process.argv.slice(2)) {
  const srj = JSON.parse(gunzipSync(readFileSync(path)).toString())
  const solver = new AutoroutingPipelineSolver9_PreloadedTraceGraph(srj, {})
  const start = Date.now()
  let thrown = ""
  try { solver.solve() } catch (error) { thrown = String(error).slice(0, 300) }
  const traces = (() => { try { return (solver as any).getOutputSimpleRouteJson?.().traces?.length } catch { return "?" } })()
  console.log(`RESULT ${path.split("/").pop()} solved=${solver.solved} failed=${solver.failed} seconds=${((Date.now() - start) / 1000).toFixed(1)} traces=${traces} error=${(solver.error ?? thrown ?? "").toString().slice(0, 300)}`)
}
