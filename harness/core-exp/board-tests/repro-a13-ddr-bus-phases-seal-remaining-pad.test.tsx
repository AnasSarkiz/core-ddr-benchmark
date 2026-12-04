import { expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { NativeDdrBoard } from "@tscircuit/core-ddr-benchmark/circuits/native-ddr-board"
import { getTestFixture } from "tests/fixtures/get-test-fixture"

test("A13 DDR bus phases seal a pad the remaining phase starts from", async () => {
  const source: Parameters<typeof NativeDdrBoard>[0]["source"] = JSON.parse(
    gunzipSync(
      readFileSync(
        new URL(
          "./circuits/a13.json.gz",
          import.meta.resolve("@tscircuit/core-ddr-benchmark/package.json"),
        ),
      ),
    ).toString("utf8"),
  )
  const { circuit } = getTestFixture()
  circuit.add(<NativeDdrBoard source={source} matchLengths={false} />)
  await circuit.renderUntilSettled()

  console.log(
    "DISCOVER a13",
    circuit.db.source_trace.list().length,
    circuit.db.source_net.list().length,
    circuit.db.pcb_trace.list().length,
    JSON.stringify(
      circuit.db.pcb_autorouting_error.list().map((error) => error.message.slice(0, 200)),
    ),
  )
  await expect(circuit).toMatchPcbSnapshot(import.meta.path, {
    backgroundColor: "white",
    width: 1400,
    height: 1000,
    shouldDrawErrors: false,
    shouldDrawRatsNest: false,
    showPcbGroups: false,
    showDebugObjects: false,
  })
}, 900_000)
