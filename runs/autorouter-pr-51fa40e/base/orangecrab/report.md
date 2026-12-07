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
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 10 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.2s |
| Core DDR | P60 time | 300.2s |
| Core DDR | P70 time | 300.2s |
| Core DDR | P80 time | 300.2s |
| Core DDR | P90 time | 300.2s |
| Core DDR | P95 time | 300.2s |
| Core DDR | Memory P50 | 1725.4 MiB |
| Core DDR | Memory P80 | 1725.4 MiB |
| Core DDR | Memory P90 | 1725.4 MiB |
| Core DDR | Average vias | 94.00 |
| Core DDR | Average wire length (mm) | 735.17 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 7.766 |
| Worst skew (mm) | 24.297 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| orangecrab | U4 byte0 | 0.611 | 5.424 | Regressed |
| orangecrab | U4 DQS0 | 0.014 | 1.751 | Regressed |
| orangecrab | U4 byte1 | 0.399 | 10.270 | Regressed |
| orangecrab | U4 DQS1 | 0.094 | 0.707 | Regressed |
| orangecrab | U4 clock | 0.809 | 4.144 | Regressed |
| orangecrab | U4 address/command | 0.252 | 24.297 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| orangecrab | DDR3_CTRL_LM1.0 | &lt;1.000 mm | 24.297 | Fail |
| orangecrab | DDR3_DQS0_LM1.0 | &lt;1.000 mm | 8.158 | Fail |
| orangecrab | DDR3_DQS1_LM1.0 | &lt;1.000 mm | 10.973 | Fail |
| orangecrab | U4 byte0 DQ/DM to DQS | ≤1.270 mm | 4.450 | Fail |
| orangecrab | U4 DQS0 pair | ≤0.254 mm | 1.751 | Fail |
| orangecrab | U4 byte1 DQ/DM to DQS | ≤1.270 mm | 6.221 | Fail |
| orangecrab | U4 DQS1 pair | ≤0.254 mm | 0.707 | Fail |
| orangecrab | U4 clock pair | ≤0.254 mm | 4.144 | Fail |
| orangecrab | U4 inter-byte DQS | ≤2.540 mm | 5.459 | Fail |
| orangecrab | U4 address/command to CK | ≤2.540 mm | 15.876 | Fail |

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
| byte0 (BusLanesPipelineSolver) | 0.291s | 0.6% |
| byte1 (BusLanesPipelineSolver) | 0.308s | 0.6% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 51.667s | 98.9% |
| **Total** | **52.266s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| orangecrab | Outcome | DRC passed |
| orangecrab | Connected nets | 50/50 |
| orangecrab | Skew checks passed | 0 |
| orangecrab | Skew checks failed | 10 |
| orangecrab | Skew checks incomplete | 0 |
| orangecrab | Skew checks uncertain | 0 |
| orangecrab | Wall time | 300.2s |
| orangecrab | Peak RSS | 1725.4 MiB |
| orangecrab | Vias | 94 |
| orangecrab | Wire length (mm) | 735.17 |
| orangecrab | DRC issues | 0 |
| orangecrab | Unfinished phase | — |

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

Bun 1.4.3 · linux x64 · AMD EPYC 9V74 80-Core Processor · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.
Assessment fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
