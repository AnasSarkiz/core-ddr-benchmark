## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`8dc7f83`](https://github.com/tscircuit/core/commit/8dc7f83dcec7f0e1cefd60bbf7a2f5aa820114af)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 0.0% (0/1) |
| Core DDR | Connected nets | 96/96 |
| Core DDR | DRC issues | 58 |
| Core DDR | Failed | 1 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 6 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.1s |
| Core DDR | P60 time | 300.1s |
| Core DDR | P70 time | 300.1s |
| Core DDR | P80 time | 300.1s |
| Core DDR | P90 time | 300.1s |
| Core DDR | P95 time | 300.1s |
| Core DDR | Memory P50 | 1713.1 MiB |
| Core DDR | Memory P80 | 1713.1 MiB |
| Core DDR | Memory P90 | 1713.1 MiB |
| Core DDR | Average vias | 64.00 |
| Core DDR | Average wire length (mm) | 1050.28 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 15.233 |
| Worst skew (mm) | 26.363 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| a13 | U200 byte0 | 3.519 | 25.676 | Regressed |
| a13 | U200 DQS0 | 0.227 | 6.035 | Regressed |
| a13 | U200 byte1 | 3.388 | 20.420 | Regressed |
| a13 | U200 DQS1 | 0.644 | 6.736 | Regressed |
| a13 | U200 clock | 0.605 | 6.165 | Regressed |
| a13 | U200 address/command | 18.626 | 26.363 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| a13 | Saved length target 1 | [24.740, 24.940] mm | 25.862 | Fail |
| a13 | U200 byte0 DQ/DM to DQS | Orig ≤2.288 mm | 19.751 | Fail |
| a13 | U200 DQS0 pair | Orig ≤0.227 mm | 6.035 | Fail |
| a13 | U200 byte1 DQ/DM to DQS | Orig ≤2.463 mm | 20.420 | Fail |
| a13 | U200 DQS1 pair | Orig ≤0.644 mm | 6.736 | Fail |
| a13 | U200 clock pair | Orig ≤0.605 mm | 6.165 | Fail |
| a13 | U200 address/command to CK | Orig ≤18.616 mm | 23.862 | Fail |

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
| byte0 (BusLanesPipelineSolver) | 15.278s | 7.1% |
| byte1 (BusLanesPipelineSolver) | 18.128s | 8.4% |
| ram_byte0 (BusLanesPipelineSolver) | 144.626s | 66.8% |
| ram_byte1 (BusLanesPipelineSolver) | 0.018s | 0.0% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 38.446s | 17.8% |
| **Total** | **216.496s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| a13 | Outcome | Completed (checks failed) |
| a13 | Connected nets | 96/96 |
| a13 | Skew checks passed | 0 |
| a13 | Skew checks failed | 6 |
| a13 | Skew checks incomplete | 0 |
| a13 | Skew checks uncertain | 0 |
| a13 | Wall time | 300.1s |
| a13 | Peak RSS | 1713.1 MiB |
| a13 | Vias | 64 |
| a13 | Wire length (mm) | 1050.28 |
| a13 | DRC issues | 58 |
| a13 | Unfinished phase | — |

</details>

<details>
<summary>Dependency versions</summary>

| Package | Local |
| --- | --- |
| @tscircuit/bus-lanes-solver | 0.0.73 |
| @tscircuit/capacity-autorouter | 0.0.1165 |
| @tscircuit/fanout-solver | 0.0.104 |
| @tscircuit/checks | 0.0.285 |
| @tscircuit/props | 0.0.747 |
| circuit-json | 0.0.562 |

</details>

<details>
<summary>Runtime, provenance and scope</summary>

Bun 1.4.3 · linux x64 · AMD EPYC 9V74 80-Core Processor · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.
Assessment fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
