## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`9060226`](https://github.com/tscircuit/core/commit/90602266c2e86bd626319ad6cc0646a0615fef74)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 0.0% (0/1) |
| Core DDR | DRC pass | 0.0% (0/1) |
| Core DDR | Connected nets | 32/96 |
| Core DDR | DRC issues | n/a |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 1 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 6 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.0s |
| Core DDR | P60 time | 300.0s |
| Core DDR | P70 time | 300.0s |
| Core DDR | P80 time | 300.0s |
| Core DDR | P90 time | 300.0s |
| Core DDR | P95 time | 300.0s |
| Core DDR | Memory P50 | 1078.7 MiB |
| Core DDR | Memory P80 | 1078.7 MiB |
| Core DDR | Memory P90 | 1078.7 MiB |
| Core DDR | Average vias | n/a |
| Core DDR | Average wire length (mm) | n/a |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 0 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 0/6 |
| Mean skew (mm) | n/a |
| Worst skew (mm) | n/a |

Mean and worst use 0 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| a13 | U200 byte0 | 3.519 | n/a | Incomplete |
| a13 | U200 DQS0 | 0.227 | n/a | Incomplete |
| a13 | U200 byte1 | 3.388 | n/a | Incomplete |
| a13 | U200 DQS1 | 0.644 | n/a | Incomplete |
| a13 | U200 clock | 0.605 | n/a | Incomplete |
| a13 | U200 address/command | 18.626 | n/a | Incomplete |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| a13 | Saved length target 1 | [24.740, 24.940] mm | 23.018 | Fail |
| a13 | U200 byte0 DQ/DM to DQS | Orig ≤2.288 mm | n/a | Incomplete |
| a13 | U200 DQS0 pair | Orig ≤0.227 mm | n/a | Incomplete |
| a13 | U200 byte1 DQ/DM to DQS | Orig ≤2.463 mm | n/a | Incomplete |
| a13 | U200 DQS1 pair | Orig ≤0.644 mm | n/a | Incomplete |
| a13 | U200 clock pair | Orig ≤0.605 mm | n/a | Incomplete |
| a13 | U200 address/command to CK | Orig ≤18.616 mm | n/a | Incomplete |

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

Recorded phases from 1/1 circuits (1 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| byte0 (BusLanesPipelineSolver) | 9.439s | 10.9% |
| byte1 (BusLanesPipelineSolver) | 9.964s | 11.5% |
| ram_byte0 (BusLanesPipelineSolver) | 17.903s | 20.6% |
| ram_byte1 (BusLanesPipelineSolver) | 47.313s | 54.5% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 2.124s | 2.4% |
| **Total** | **86.744s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| a13 | Outcome | Timeout |
| a13 | Connected nets | 32/96 |
| a13 | Skew checks passed | 0 |
| a13 | Skew checks failed | 0 |
| a13 | Skew checks incomplete | 6 |
| a13 | Skew checks uncertain | 0 |
| a13 | Wall time | 300.1s |
| a13 | Peak RSS | 1078.7 MiB |
| a13 | Vias | 10 |
| a13 | Wire length (mm) | 310.76 |
| a13 | DRC issues | 0 |
| a13 | Unfinished phase | remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) |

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

Bun 1.4.3 · linux x64 · Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.
Assessment fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
