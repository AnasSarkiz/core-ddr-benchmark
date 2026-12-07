## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`9060226`](https://github.com/tscircuit/core/commit/90602266c2e86bd626319ad6cc0646a0615fef74)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 50/50 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 3 |
| Core DDR | Skew checks failed | 7 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.1s |
| Core DDR | P60 time | 300.1s |
| Core DDR | P70 time | 300.1s |
| Core DDR | P80 time | 300.1s |
| Core DDR | P90 time | 300.1s |
| Core DDR | P95 time | 300.1s |
| Core DDR | Memory P50 | 1961.7 MiB |
| Core DDR | Memory P80 | 1961.7 MiB |
| Core DDR | Memory P90 | 1961.7 MiB |
| Core DDR | Average vias | 111.00 |
| Core DDR | Average wire length (mm) | 840.12 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 7.380 |
| Worst skew (mm) | 25.207 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| icepi | U2 byte0 | 0.388 | 6.501 | Regressed |
| icepi | U2 DQS0 | 0.018 | 2.634 | Regressed |
| icepi | U2 byte1 | 3.584 | 8.799 | Regressed |
| icepi | U2 DQS1 | 0.009 | 1.134 | Regressed |
| icepi | U2 clock | 0.011 | 0.002 | Preserved |
| icepi | U2 address/command | 6.890 | 25.207 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| icepi | CLK- pair | ≤0.100 mm | 0.002 | Pass |
| icepi | Saved length target 2 | [26.900, 27.100] mm | [10.751, 35.958] | Fail |
| icepi | Saved length target 3 | [20.400, 20.600] mm | [8.655, 17.507] | Fail |
| icepi | U2 byte0 DQ to DQS | ≤1.270 mm | 5.363 | Fail |
| icepi | U2 DQS0 pair | ≤0.254 mm | 2.634 | Fail |
| icepi | U2 byte1 DQ to DQS | ≤1.270 mm | 8.799 | Fail |
| icepi | U2 DQS1 pair | ≤0.254 mm | 1.134 | Fail |
| icepi | U2 clock pair | ≤0.254 mm | 0.002 | Pass |
| icepi | U2 DQS to CK | ≤20.320 mm | 4.598 | Pass |
| icepi | U2 address/command to CK | ≤15.240 mm | 21.848 | Fail |
| icepi | U2 byte0 DM to DQS | Orig ≤0.078 mm | 5.643 | Fail |
| icepi | U2 byte1 DM to DQS | Orig ≤0.219 mm | 5.464 | Fail |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| icepi | 6 | 2 | 1 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| byte0 (BusLanesPipelineSolver) | 0.264s | 0.3% |
| byte1 (BusLanesPipelineSolver) | 0.225s | 0.2% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 102.253s | 99.5% |
| **Total** | **102.742s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| icepi | Outcome | DRC passed |
| icepi | Connected nets | 50/50 |
| icepi | Skew checks passed | 3 |
| icepi | Skew checks failed | 7 |
| icepi | Skew checks incomplete | 0 |
| icepi | Skew checks uncertain | 0 |
| icepi | Wall time | 300.1s |
| icepi | Peak RSS | 1961.7 MiB |
| icepi | Vias | 111 |
| icepi | Wire length (mm) | 840.12 |
| icepi | DRC issues | 0 |
| icepi | Unfinished phase | — |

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

Bun 1.4.3 · linux x64 · AMD EPYC 7763 64-Core Processor · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.
Assessment fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
