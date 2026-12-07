## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`9060226`](https://github.com/tscircuit/core/commit/90602266c2e86bd626319ad6cc0646a0615fef74)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 74/74 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 4 |
| Core DDR | Skew checks failed | 6 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 2 |
| Core DDR | P50 time | 300.1s |
| Core DDR | P60 time | 300.1s |
| Core DDR | P70 time | 300.1s |
| Core DDR | P80 time | 300.1s |
| Core DDR | P90 time | 300.1s |
| Core DDR | P95 time | 300.1s |
| Core DDR | Memory P50 | 1945.0 MiB |
| Core DDR | Memory P80 | 1945.0 MiB |
| Core DDR | Memory P90 | 1945.0 MiB |
| Core DDR | Average vias | 248.00 |
| Core DDR | Average wire length (mm) | 1899.79 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 12/12 |
| Mean skew (mm) | 6.931 |
| Worst skew (mm) | 27.515 |

Mean and worst use 12 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| stmp157 | U2 byte0 | 0.904 | 2.731 | Regressed |
| stmp157 | U2 DQS0 | 0.165 | 1.997 | Info: Regressed |
| stmp157 | U2 byte1 | 0.775 | 5.551 | Regressed |
| stmp157 | U2 DQS1 | 0.047 | 0.571 | Info: Regressed |
| stmp157 | U2 clock | 0.069 | 1.539 | Info: Regressed |
| stmp157 | U2 address/command | 1.836 | 27.515 | Regressed |
| stmp157 | U3 byte0 | 0.605 | 10.417 | Regressed |
| stmp157 | U3 DQS0 | 0.048 | 0.022 | Info: Preserved |
| stmp157 | U3 byte1 | 0.824 | 3.063 | Regressed |
| stmp157 | U3 DQS1 | 0.187 | 0.876 | Info: Regressed |
| stmp157 | U3 clock | 0.030 | 1.996 | Info: Regressed |
| stmp157 | U3 address/command | 1.591 | 26.897 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| stmp157 | U2 byte0 DQ/DM − mean DQS | [-1.016, 1.016] mm | [-5.458, 2.493] | Uncertain |
| stmp157 | U2 DQS0 mean DQS − mean CK | [-14.986, 0.000] mm | [-9.830, -3.110] | Pass |
| stmp157 | U2 byte1 DQ/DM − mean DQS | [-1.016, 1.016] mm | [-4.729, 5.257] | Fail |
| stmp157 | U2 DQS1 mean DQS − mean CK | [-14.986, 0.000] mm | [-14.468, -6.068] | Pass |
| stmp157 | U2 address/command − mean CK | [-1.016, 0.000] mm | [-8.788, 30.264] | Fail |
| stmp157 | U2 clock mean length | ≤120.000 mm | [26.237, 31.277] | Pass |
| stmp157 | U3 byte0 DQ/DM − mean DQS | [-1.016, 1.016] mm | [-12.316, -0.974] | Fail |
| stmp157 | U3 DQS0 mean DQS − mean CK | [-14.986, 0.000] mm | [7.273, 15.673] | Fail |
| stmp157 | U3 byte1 DQ/DM − mean DQS | [-1.016, 1.016] mm | [-4.986, 4.567] | Fail |
| stmp157 | U3 DQS1 mean DQS − mean CK | [-14.986, 0.000] mm | [-15.381, -5.301] | Uncertain |
| stmp157 | U3 address/command − mean CK | [-1.016, 0.000] mm | [-6.749, 41.427] | Fail |
| stmp157 | U3 clock mean length | ≤120.000 mm | [25.408, 33.808] | Pass |
| stmp157 | Inter-memory data length difference | [-33.020, 33.020] mm | [-8.819, 25.642] | Pass |
| stmp157 | Inter-memory address/clock length difference | [-33.020, 33.020] mm | [-28.445, 28.048] | Pass |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| stmp157 | 12 | 4 | 1 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| byte0 (BusLanesPipelineSolver) | 0.487s | 0.5% |
| byte1 (BusLanesPipelineSolver) | 0.511s | 0.5% |
| byte2 (BusLanesPipelineSolver) | 0.773s | 0.8% |
| byte3 (BusLanesPipelineSolver) | 0.495s | 0.5% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 90.697s | 97.6% |
| **Total** | **92.963s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| stmp157 | Outcome | DRC passed |
| stmp157 | Connected nets | 74/74 |
| stmp157 | Skew checks passed | 4 |
| stmp157 | Skew checks failed | 6 |
| stmp157 | Skew checks incomplete | 0 |
| stmp157 | Skew checks uncertain | 2 |
| stmp157 | Wall time | 300.1s |
| stmp157 | Peak RSS | 1945.0 MiB |
| stmp157 | Vias | 248 |
| stmp157 | Wire length (mm) | 1899.79 |
| stmp157 | DRC issues | 0 |
| stmp157 | Unfinished phase | — |

</details>

<details>
<summary>Dependency versions</summary>

| Package | Local |
| --- | --- |
| @tscircuit/bus-lanes-solver | 0.0.70 |
| @tscircuit/capacity-autorouter | 0.0.1165 |
| @tscircuit/fanout-solver | 0.0.104 |
| @tscircuit/checks | 0.0.285 |
| @tscircuit/props | 0.0.747 |
| circuit-json | 0.0.562 |

</details>

<details>
<summary>Runtime, provenance and scope</summary>

Bun 1.4.3 · linux x64 · Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.
Assessment fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
