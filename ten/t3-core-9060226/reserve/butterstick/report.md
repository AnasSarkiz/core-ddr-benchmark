## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`9060226`](https://github.com/tscircuit/core/commit/90602266c2e86bd626319ad6cc0646a0615fef74)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 0.0% (0/1) |
| Core DDR | DRC pass | 0.0% (0/1) |
| Core DDR | Connected nets | 22/55 |
| Core DDR | DRC issues | n/a |
| Core DDR | Failed | 1 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 14 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.0s |
| Core DDR | P60 time | 300.0s |
| Core DDR | P70 time | 300.0s |
| Core DDR | P80 time | 300.0s |
| Core DDR | P90 time | 300.0s |
| Core DDR | P95 time | 300.0s |
| Core DDR | Memory P50 | 1576.7 MiB |
| Core DDR | Memory P80 | 1576.7 MiB |
| Core DDR | Memory P90 | 1576.7 MiB |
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
| butterstick | U11 byte0 | 2.226 | n/a | Incomplete |
| butterstick | U11 DQS0 | 0.042 | n/a | Incomplete |
| butterstick | U11 byte1 | 1.827 | n/a | Incomplete |
| butterstick | U11 DQS1 | 0.076 | n/a | Incomplete |
| butterstick | U11 clock | 0.046 | n/a | Incomplete |
| butterstick | U11 address/command | 11.187 | n/a | Incomplete |
| butterstick | U12 byte0 | 1.934 | n/a | Incomplete |
| butterstick | U12 DQS0 | 0.186 | n/a | Incomplete |
| butterstick | U12 byte1 | 3.746 | n/a | Incomplete |
| butterstick | U12 DQS1 | 0.060 | n/a | Incomplete |
| butterstick | U12 clock | 0.216 | n/a | Incomplete |
| butterstick | U12 address/command | 7.411 | n/a | Incomplete |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| butterstick | U11 byte0 DQ/DM to DQS | ≤1.270 mm | n/a | Incomplete |
| butterstick | U11 DQS0 pair | ≤0.254 mm | n/a | Incomplete |
| butterstick | U11 byte1 DQ/DM to DQS | ≤1.270 mm | n/a | Incomplete |
| butterstick | U11 DQS1 pair | ≤0.254 mm | n/a | Incomplete |
| butterstick | U11 clock pair | ≤0.254 mm | n/a | Incomplete |
| butterstick | U11 inter-byte DQS | ≤2.540 mm | n/a | Incomplete |
| butterstick | U11 address/command to CK | ≤2.540 mm | n/a | Incomplete |
| butterstick | U12 byte0 DQ/DM to DQS | ≤1.270 mm | n/a | Incomplete |
| butterstick | U12 DQS0 pair | ≤0.254 mm | n/a | Incomplete |
| butterstick | U12 byte1 DQ/DM to DQS | ≤1.270 mm | n/a | Incomplete |
| butterstick | U12 DQS1 pair | ≤0.254 mm | n/a | Incomplete |
| butterstick | U12 clock pair | ≤0.254 mm | n/a | Incomplete |
| butterstick | U12 inter-byte DQS | ≤2.540 mm | n/a | Incomplete |
| butterstick | U12 address/command to CK | ≤2.540 mm | n/a | Incomplete |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| butterstick | 12 | 4 | 1 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (1 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| byte0 (BusLanesPipelineSolver) | 1.500s | 3.8% |
| byte1 (BusLanesPipelineSolver) | 17.133s | 43.2% |
| match_DDR_original_U11_address_command (BusLanesPipelineSolver) | 2.138s | 5.4% |
| match_DDR_original_U12_address_command (BusLanesPipelineSolver) | 1.747s | 4.4% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 17.149s | 43.2% |
| **Total** | **39.667s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| butterstick | Outcome | Failed |
| butterstick | Connected nets | 22/55 |
| butterstick | Skew checks passed | 0 |
| butterstick | Skew checks failed | 0 |
| butterstick | Skew checks incomplete | 14 |
| butterstick | Skew checks uncertain | 0 |
| butterstick | Wall time | 85.0s |
| butterstick | Peak RSS | 1576.7 MiB |
| butterstick | Vias | 49 |
| butterstick | Wire length (mm) | 654.94 |
| butterstick | DRC issues | 0 |
| butterstick | Unfinished phase | remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) |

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
