## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`8dc7f83`](https://github.com/tscircuit/core/commit/8dc7f83dcec7f0e1cefd60bbf7a2f5aa820114af)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 53/53 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 7 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 146.2s |
| Core DDR | P60 time | 146.2s |
| Core DDR | P70 time | 146.2s |
| Core DDR | P80 time | 146.2s |
| Core DDR | P90 time | 146.2s |
| Core DDR | P95 time | 146.2s |
| Core DDR | Memory P50 | 1849.8 MiB |
| Core DDR | Memory P80 | 1849.8 MiB |
| Core DDR | Memory P90 | 1849.8 MiB |
| Core DDR | Average vias | 117.00 |
| Core DDR | Average wire length (mm) | 1287.61 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 6.045 |
| Worst skew (mm) | 18.724 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| imx6 | U9 byte0 | 4.388 | 6.594 | Regressed |
| imx6 | U9 DQS0 | 0.117 | 1.821 | Regressed |
| imx6 | U9 byte1 | 4.769 | 7.413 | Regressed |
| imx6 | U9 DQS1 | 2.180 | 0.824 | Preserved |
| imx6 | U9 clock | 3.145 | 0.895 | Preserved |
| imx6 | U9 address/command | 6.480 | 18.724 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| imx6 | Length DDR BANK 0 | [44.000, 44.500] mm | [15.728, 22.323] | Info: Fail |
| imx6 | Length DDR BANK 1 | [36.500, 37.000] mm | [19.313, 26.727] | Info: Fail |
| imx6 | Length DDR ACC | [45.000, 46.000] mm | [17.965, 36.689] | Info: Fail |
| imx6 | Diff Pair Skew | ≤0.100 mm | 1.821 | Info: Fail |
| imx6 | DRAM_CLK_P signed skew target | [43.000, 44.000] mm | 0.895 | Info: Fail |
| imx6 | DRAM_DQSU_P signed skew target | [33.500, 34.000] mm | 0.824 | Info: Fail |
| imx6 | DRAM_DQSL_P signed skew target | [39.300, 39.800] mm | 1.821 | Info: Fail |
| imx6 | U9 clock | ≤0.127 mm | 0.895 | Fail |
| imx6 | U9 byte0 spread | ≤0.635 mm | 6.594 | Fail |
| imx6 | U9 DQS0 pair | ≤0.254 mm | 1.821 | Fail |
| imx6 | U9 byte0 no longer than CK | ≤0.000 mm | [-8.338, -1.744] | Pass |
| imx6 | U9 byte1 spread | ≤0.635 mm | 7.413 | Fail |
| imx6 | U9 DQS1 pair | ≤0.254 mm | 0.824 | Fail |
| imx6 | U9 byte1 no longer than CK | ≤0.000 mm | [-4.753, 2.661] | Fail |
| imx6 | U9 address/command spread | ≤0.635 mm | 16.653 | Fail |
| imx6 | U9 address/command to shortest CK | [-5.080, 0.000] mm | [-4.031, 12.623] | Fail |
| imx6 | U9 control spread | ≤1.270 mm | 15.193 | Fail |
| imx6 | U9 control to shortest CK | [-5.080, 0.000] mm | [-6.101, 9.092] | Fail |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| imx6 | 6 | 2 | 1 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| byte0 (BusLanesPipelineSolver) | 2.095s | 15.3% |
| byte1 (BusLanesPipelineSolver) | 0.019s | 0.1% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 11.611s | 84.6% |
| **Total** | **13.725s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| imx6 | Outcome | DRC passed |
| imx6 | Connected nets | 53/53 |
| imx6 | Skew checks passed | 0 |
| imx6 | Skew checks failed | 7 |
| imx6 | Skew checks incomplete | 0 |
| imx6 | Skew checks uncertain | 0 |
| imx6 | Wall time | 146.2s |
| imx6 | Peak RSS | 1849.8 MiB |
| imx6 | Vias | 117 |
| imx6 | Wire length (mm) | 1287.61 |
| imx6 | DRC issues | 0 |
| imx6 | Unfinished phase | — |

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
