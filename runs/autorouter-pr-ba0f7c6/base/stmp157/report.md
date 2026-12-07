## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`9060226`](https://github.com/tscircuit/core/commit/90602266c2e86bd626319ad6cc0646a0615fef74)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 0.0% (0/1) |
| Core DDR | DRC pass | 0.0% (0/1) |
| Core DDR | Connected nets | 32/74 |
| Core DDR | DRC issues | n/a |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 1 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 12 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.0s |
| Core DDR | P60 time | 300.0s |
| Core DDR | P70 time | 300.0s |
| Core DDR | P80 time | 300.0s |
| Core DDR | P90 time | 300.0s |
| Core DDR | P95 time | 300.0s |
| Core DDR | Memory P50 | 2035.9 MiB |
| Core DDR | Memory P80 | 2035.9 MiB |
| Core DDR | Memory P90 | 2035.9 MiB |
| Core DDR | Average vias | n/a |
| Core DDR | Average wire length (mm) | n/a |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 0 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 0/12 |
| Mean skew (mm) | n/a |
| Worst skew (mm) | n/a |

Mean and worst use 0 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| stmp157 | U2 byte0 | 0.904 | n/a | Incomplete |
| stmp157 | U2 DQS0 | 0.165 | n/a | Info: Incomplete |
| stmp157 | U2 byte1 | 0.775 | n/a | Incomplete |
| stmp157 | U2 DQS1 | 0.047 | n/a | Info: Incomplete |
| stmp157 | U2 clock | 0.069 | n/a | Info: Incomplete |
| stmp157 | U2 address/command | 1.836 | n/a | Incomplete |
| stmp157 | U3 byte0 | 0.605 | n/a | Incomplete |
| stmp157 | U3 DQS0 | 0.048 | n/a | Info: Incomplete |
| stmp157 | U3 byte1 | 0.824 | n/a | Incomplete |
| stmp157 | U3 DQS1 | 0.187 | n/a | Info: Incomplete |
| stmp157 | U3 clock | 0.030 | n/a | Info: Incomplete |
| stmp157 | U3 address/command | 1.591 | n/a | Incomplete |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| stmp157 | U2 byte0 DQ/DM − mean DQS | [-1.016, 1.016] mm | n/a | Incomplete |
| stmp157 | U2 DQS0 mean DQS − mean CK | [-14.986, 0.000] mm | n/a | Incomplete |
| stmp157 | U2 byte1 DQ/DM − mean DQS | [-1.016, 1.016] mm | n/a | Incomplete |
| stmp157 | U2 DQS1 mean DQS − mean CK | [-14.986, 0.000] mm | n/a | Incomplete |
| stmp157 | U2 address/command − mean CK | [-1.016, 0.000] mm | n/a | Incomplete |
| stmp157 | U2 clock mean length | ≤120.000 mm | n/a | Incomplete |
| stmp157 | U3 byte0 DQ/DM − mean DQS | [-1.016, 1.016] mm | n/a | Incomplete |
| stmp157 | U3 DQS0 mean DQS − mean CK | [-14.986, 0.000] mm | n/a | Incomplete |
| stmp157 | U3 byte1 DQ/DM − mean DQS | [-1.016, 1.016] mm | n/a | Incomplete |
| stmp157 | U3 DQS1 mean DQS − mean CK | [-14.986, 0.000] mm | n/a | Incomplete |
| stmp157 | U3 address/command − mean CK | [-1.016, 0.000] mm | n/a | Incomplete |
| stmp157 | U3 clock mean length | ≤120.000 mm | n/a | Incomplete |
| stmp157 | Inter-memory data length difference | [-33.020, 33.020] mm | n/a | Incomplete |
| stmp157 | Inter-memory address/clock length difference | [-33.020, 33.020] mm | n/a | Incomplete |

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

Recorded phases from 1/1 circuits (1 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| byte0 (BusLanesPipelineSolver) | 0.433s | 0.5% |
| byte1 (BusLanesPipelineSolver) | 0.532s | 0.7% |
| byte2 (BusLanesPipelineSolver) | 0.800s | 1.0% |
| byte3 (BusLanesPipelineSolver) | 0.463s | 0.6% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 78.659s | 97.2% |
| **Total** | **80.887s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| stmp157 | Outcome | Timeout |
| stmp157 | Connected nets | 32/74 |
| stmp157 | Skew checks passed | 0 |
| stmp157 | Skew checks failed | 0 |
| stmp157 | Skew checks incomplete | 12 |
| stmp157 | Skew checks uncertain | 0 |
| stmp157 | Wall time | 300.1s |
| stmp157 | Peak RSS | 2035.9 MiB |
| stmp157 | Vias | 56 |
| stmp157 | Wire length (mm) | 475.60 |
| stmp157 | DRC issues | 0 |
| stmp157 | Unfinished phase | remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) |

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
