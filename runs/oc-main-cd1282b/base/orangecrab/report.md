## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`cd1282b`](https://github.com/tscircuit/core/commit/cd1282b7de5739df17605df9a6b2d932057a6b6a)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 50/50 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 10 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 55.0s |
| Core DDR | P60 time | 55.0s |
| Core DDR | P70 time | 55.0s |
| Core DDR | P80 time | 55.0s |
| Core DDR | P90 time | 55.0s |
| Core DDR | P95 time | 55.0s |
| Core DDR | Memory P50 | 1679.6 MiB |
| Core DDR | Memory P80 | 1679.6 MiB |
| Core DDR | Memory P90 | 1679.6 MiB |
| Core DDR | Average vias | 100.00 |
| Core DDR | Average wire length (mm) | 895.28 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 0.647 |
| Worst skew (mm) | 1.270 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| orangecrab | U4 byte0 | 0.611 | 1.270 | Regressed |
| orangecrab | U4 DQS0 | 0.014 | 0.064 | Regressed |
| orangecrab | U4 byte1 | 0.399 | 1.270 | Regressed |
| orangecrab | U4 DQS1 | 0.094 | 0.254 | Regressed |
| orangecrab | U4 clock | 0.809 | 0.074 | Preserved |
| orangecrab | U4 address/command | 0.252 | 0.947 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| orangecrab | DDR3_CTRL_LM1.0 | &lt;1.000 mm | 0.947 | Pass |
| orangecrab | DDR3_DQS0_LM1.0 | &lt;1.000 mm | 1.000 | Pass |
| orangecrab | DDR3_DQS1_LM1.0 | &lt;1.000 mm | 1.000 | Pass |
| orangecrab | U4 byte0 DQ/DM to DQS | ≤1.270 mm | 1.270 | Pass |
| orangecrab | U4 DQS0 pair | ≤0.254 mm | 0.064 | Pass |
| orangecrab | U4 byte1 DQ/DM to DQS | ≤1.270 mm | 1.270 | Pass |
| orangecrab | U4 DQS1 pair | ≤0.254 mm | 0.254 | Pass |
| orangecrab | U4 clock pair | ≤0.254 mm | 0.074 | Pass |
| orangecrab | U4 inter-byte DQS | ≤2.540 mm | 2.270 | Pass |
| orangecrab | U4 address/command to CK | ≤2.540 mm | 2.540 | Pass |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| orangecrab | 6 | 2 | 1 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| BUSES (BusLanesPipelineSolver) | 35.809s | 68.7% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 16.289s | 31.3% |
| **Total** | **52.098s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| orangecrab | Outcome | DRC passed |
| orangecrab | Connected nets | 50/50 |
| orangecrab | Skew checks passed | 10 |
| orangecrab | Skew checks failed | 0 |
| orangecrab | Skew checks incomplete | 0 |
| orangecrab | Skew checks uncertain | 0 |
| orangecrab | Wall time | 55.0s |
| orangecrab | Peak RSS | 1679.6 MiB |
| orangecrab | Vias | 100 |
| orangecrab | Wire length (mm) | 895.28 |
| orangecrab | DRC issues | 0 |
| orangecrab | Unfinished phase | — |

</details>

<details>
<summary>Dependency versions</summary>

| Package | Local |
| --- | --- |
| @tscircuit/bus-lanes-solver | 0.0.79 |
| @tscircuit/capacity-autorouter | 0.0.1176 |
| @tscircuit/fanout-solver | 0.0.108 |
| @tscircuit/checks | 0.0.285 |
| @tscircuit/props | 0.0.751 |
| circuit-json | 0.0.567 |

</details>

<details>
<summary>Runtime, provenance and scope</summary>

Bun 1.4.3 · linux x64 · Intel(R) Xeon(R) 6975P-C · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:78101b99386ae5d2e588274772e0bdd1671b4e0fd0a98c972d999913e66034f6`.
Assessment fingerprint: `sha256:78101b99386ae5d2e588274772e0bdd1671b4e0fd0a98c972d999913e66034f6`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
