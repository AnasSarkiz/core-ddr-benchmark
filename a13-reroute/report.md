## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`78e9586`](https://github.com/tscircuit/core/commit/78e95866a6209b8734617783403873c69158496b)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 96/96 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 1 |
| Core DDR | Skew checks failed | 5 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 25.2s |
| Core DDR | P60 time | 25.2s |
| Core DDR | P70 time | 25.2s |
| Core DDR | P80 time | 25.2s |
| Core DDR | P90 time | 25.2s |
| Core DDR | P95 time | 25.2s |
| Core DDR | Memory P50 | 1196.6 MiB |
| Core DDR | Memory P80 | 1196.6 MiB |
| Core DDR | Memory P90 | 1196.6 MiB |
| Core DDR | Average vias | 78.00 |
| Core DDR | Average wire length (mm) | 986.83 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 14.834 |
| Worst skew (mm) | 35.356 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| a13 | U200 byte0 | 3.519 | 19.145 | Regressed |
| a13 | U200 DQS0 | 0.227 | 0.183 | Preserved |
| a13 | U200 byte1 | 3.388 | 21.950 | Regressed |
| a13 | U200 DQS1 | 0.644 | 10.965 | Regressed |
| a13 | U200 clock | 0.605 | 1.402 | Regressed |
| a13 | U200 address/command | 18.626 | 35.356 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| a13 | U200 byte0 DQ/DM to DQS | Orig ≤2.288 mm | 11.446 | Fail |
| a13 | U200 DQS0 pair | Orig ≤0.227 mm | 0.183 | Pass |
| a13 | U200 byte1 DQ/DM to DQS | Orig ≤2.463 mm | 16.816 | Fail |
| a13 | U200 DQS1 pair | Orig ≤0.644 mm | 10.965 | Fail |
| a13 | U200 clock pair | Orig ≤0.605 mm | 1.402 | Fail |
| a13 | U200 address/command to CK | Orig ≤18.616 mm | 33.239 | Fail |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| a13 | 6 | 2 | 2 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| BUSES (BusLanesPipelineSolver) | 19.018s | 84.7% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 3.426s | 15.3% |
| **Total** | **22.444s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| a13 | Outcome | DRC passed |
| a13 | Connected nets | 96/96 |
| a13 | Skew checks passed | 1 |
| a13 | Skew checks failed | 5 |
| a13 | Skew checks incomplete | 0 |
| a13 | Skew checks uncertain | 0 |
| a13 | Wall time | 25.2s |
| a13 | Peak RSS | 1196.6 MiB |
| a13 | Vias | 78 |
| a13 | Wire length (mm) | 986.83 |
| a13 | DRC issues | 0 |
| a13 | Unfinished phase | — |

</details>

<details>
<summary>Dependency versions</summary>

| Package | Local |
| --- | --- |
| @tscircuit/bus-lanes-solver | 0.0.81 |
| @tscircuit/capacity-autorouter | 0.0.1176 |
| @tscircuit/fanout-solver | 0.0.108 |
| @tscircuit/checks | 0.0.285 |
| @tscircuit/props | 0.0.754 |
| circuit-json | 0.0.570 |

</details>

<details>
<summary>Runtime, provenance and scope</summary>

Bun 1.4.3 · linux x64 · AMD EPYC 9V45 96-Core Processor · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:b9b18e5107ad4a96f5ce35c481ec70842eddbcc419c946bfd013089789801831`.
Assessment fingerprint: `sha256:b9b18e5107ad4a96f5ce35c481ec70842eddbcc419c946bfd013089789801831`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
