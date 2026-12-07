// Diagnostic only; never part of a PR. Times BgaEscapeRoutingSolver variants on
// the BGA solver inputs captured from Core's DDR benchmark.
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { createHash } from "node:crypto"

const [variantsDir, inputsDir, repetitions] = process.argv.slice(2)
const variants = ["main", "pr9", "passes"]
const boards = ["stmp157", "h616", "imx6", "orangecrab"]
for (const board of boards) {
  const text = gunzipSync(readFileSync(`${inputsDir}/${board}-remaining.bga-input.json.gz`)).toString()
  for (const variant of variants) {
    const { BgaEscapeRoutingSolver } = await import(`${variantsDir}/${variant}/lib/index.ts`)
    const times: number[] = []
    let last = ""
    for (let repetition = 0; repetition < Number(repetitions); repetition++) {
      const solver = new BgaEscapeRoutingSolver(JSON.parse(text))
      const started = performance.now()
      solver.solve()
      times.push(Math.round(performance.now() - started))
      const hash = solver.solved ? createHash("sha256").update(JSON.stringify(solver.getOutput())).digest("hex").slice(0, 10) : "-"
      last = `solved=${solver.solved} failure=${solver.failure ?? "none"} routed=${solver.stats.routedPointPairs}/${JSON.parse(text).pointPairs.length} promoted=${solver.stats.promotedNets ?? "n/a"} iterations=${solver.iterations} output=${hash}`
    }
    console.log(`BGATIME ${board} ${variant} ms=${times.join(",")} ${last}`)
  }
}
