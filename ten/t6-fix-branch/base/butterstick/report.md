## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`8dc7f83`](https://github.com/tscircuit/core/commit/8dc7f83dcec7f0e1cefd60bbf7a2f5aa820114af)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 55/55 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 14 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 233.9s |
| Core DDR | P60 time | 233.9s |
| Core DDR | P70 time | 233.9s |
| Core DDR | P80 time | 233.9s |
| Core DDR | P90 time | 233.9s |
| Core DDR | P95 time | 233.9s |
| Core DDR | Memory P50 | 3112.2 MiB |
| Core DDR | Memory P80 | 3112.2 MiB |
| Core DDR | Memory P90 | 3112.2 MiB |
| Core DDR | Average vias | 177.00 |
| Core DDR | Average wire length (mm) | 1906.99 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 12/12 |
| Mean skew (mm) | 13.169 |
| Worst skew (mm) | 58.426 |

Mean and worst use 12 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| butterstick | U11 byte0 | 2.226 | 8.091 | Regressed |
| butterstick | U11 DQS0 | 0.042 | 0.722 | Regressed |
| butterstick | U11 byte1 | 1.827 | 6.887 | Regressed |
| butterstick | U11 DQS1 | 0.076 | 1.356 | Regressed |
| butterstick | U11 clock | 0.046 | 0.740 | Regressed |
| butterstick | U11 address/command | 11.187 | 28.764 | Regressed |
| butterstick | U12 byte0 | 1.934 | 16.588 | Regressed |
| butterstick | U12 DQS0 | 0.186 | 1.409 | Regressed |
| butterstick | U12 byte1 | 3.746 | 20.565 | Regressed |
| butterstick | U12 DQS1 | 0.060 | 11.516 | Regressed |
| butterstick | U12 clock | 0.216 | 2.958 | Regressed |
| butterstick | U12 address/command | 7.411 | 58.426 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| butterstick | U11 byte0 DQ/DM to DQS | ≤1.270 mm | 6.758 | Fail |
| butterstick | U11 DQS0 pair | ≤0.254 mm | 0.722 | Fail |
| butterstick | U11 byte1 DQ/DM to DQS | ≤1.270 mm | 6.887 | Fail |
| butterstick | U11 DQS1 pair | ≤0.254 mm | 1.356 | Fail |
| butterstick | U11 clock pair | ≤0.254 mm | 0.740 | Fail |
| butterstick | U11 inter-byte DQS | ≤2.540 mm | 3.290 | Fail |
| butterstick | U11 address/command to CK | ≤2.540 mm | 24.171 | Fail |
| butterstick | U12 byte0 DQ/DM to DQS | ≤1.270 mm | 10.510 | Fail |
| butterstick | U12 DQS0 pair | ≤0.254 mm | 1.409 | Fail |
| butterstick | U12 byte1 DQ/DM to DQS | ≤1.270 mm | 20.565 | Fail |
| butterstick | U12 DQS1 pair | ≤0.254 mm | 11.516 | Fail |
| butterstick | U12 clock pair | ≤0.254 mm | 2.958 | Fail |
| butterstick | U12 inter-byte DQS | ≤2.540 mm | 11.516 | Fail |
| butterstick | U12 address/command to CK | ≤2.540 mm | 57.453 | Fail |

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

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| byte0 (BusLanesPipelineSolver) | 13.718s | 10.1% |
| byte1 (BusLanesPipelineSolver) | 0.022s | 0.0% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 121.665s | 89.9% |
| **Total** | **135.405s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| butterstick | Outcome | DRC passed |
| butterstick | Connected nets | 55/55 |
| butterstick | Skew checks passed | 0 |
| butterstick | Skew checks failed | 14 |
| butterstick | Skew checks incomplete | 0 |
| butterstick | Skew checks uncertain | 0 |
| butterstick | Wall time | 233.9s |
| butterstick | Peak RSS | 3112.2 MiB |
| butterstick | Vias | 177 |
| butterstick | Wire length (mm) | 1906.99 |
| butterstick | DRC issues | 0 |
| butterstick | Unfinished phase | — |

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

Bun 1.4.3 · linux x64 · AMD EPYC 9V45 96-Core Processor · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.
Assessment fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
