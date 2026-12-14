## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`78e9586`](https://github.com/tscircuit/core/commit/78e95866a6209b8734617783403873c69158496b)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 53/53 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 7 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 126.0s |
| Core DDR | P60 time | 126.0s |
| Core DDR | P70 time | 126.0s |
| Core DDR | P80 time | 126.0s |
| Core DDR | P90 time | 126.0s |
| Core DDR | P95 time | 126.0s |
| Core DDR | Memory P50 | 2490.3 MiB |
| Core DDR | Memory P80 | 2490.3 MiB |
| Core DDR | Memory P90 | 2490.3 MiB |
| Core DDR | Average vias | 113.00 |
| Core DDR | Average wire length (mm) | 2232.14 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 0.537 |
| Worst skew (mm) | 1.573 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| imx6 | U9 byte0 | 4.388 | 0.635 | Preserved |
| imx6 | U9 DQS0 | 0.117 | 0.254 | Regressed |
| imx6 | U9 byte1 | 4.769 | 0.635 | Preserved |
| imx6 | U9 DQS1 | 2.180 | 0.000 | Preserved |
| imx6 | U9 clock | 3.145 | 0.127 | Preserved |
| imx6 | U9 address/command | 6.480 | 1.573 | Preserved |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| imx6 | Length DDR BANK 0 | [44.000, 44.500] mm | [34.226, 34.861] | Info: Fail |
| imx6 | Length DDR BANK 1 | [36.500, 37.000] mm | [32.227, 32.862] | Info: Fail |
| imx6 | Length DDR ACC | [45.000, 46.000] mm | [29.101, 44.503] | Info: Fail |
| imx6 | Diff Pair Skew | ≤0.100 mm | 0.254 | Info: Fail |
| imx6 | U9 clock | ≤0.127 mm | 0.127 | Pass |
| imx6 | U9 byte0 spread | ≤0.635 mm | 0.635 | Pass |
| imx6 | U9 DQS0 pair | ≤0.254 mm | 0.254 | Pass |
| imx6 | U9 byte0 no longer than CK | ≤0.000 mm | [5.125, 5.760] | Fail |
| imx6 | U9 byte1 spread | ≤0.635 mm | 0.635 | Pass |
| imx6 | U9 DQS1 pair | ≤0.254 mm | 0.000 | Pass |
| imx6 | U9 byte1 no longer than CK | ≤0.000 mm | [3.126, 3.761] | Fail |
| imx6 | U9 address/command spread | ≤0.635 mm | 0.635 | Pass |
| imx6 | U9 address/command to shortest CK | [-5.080, 0.000] mm | [14.767, 15.402] | Fail |
| imx6 | U9 control spread | ≤1.270 mm | 1.189 | Pass |
| imx6 | U9 control to shortest CK | [-5.080, 0.000] mm | [13.829, 15.018] | Fail |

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
| BUSES (BusLanesPipelineSolver) | 63.924s | 52.9% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 56.904s | 47.1% |
| **Total** | **120.828s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| imx6 | Outcome | DRC passed |
| imx6 | Connected nets | 53/53 |
| imx6 | Skew checks passed | 7 |
| imx6 | Skew checks failed | 0 |
| imx6 | Skew checks incomplete | 0 |
| imx6 | Skew checks uncertain | 0 |
| imx6 | Wall time | 126.0s |
| imx6 | Peak RSS | 2490.3 MiB |
| imx6 | Vias | 113 |
| imx6 | Wire length (mm) | 2232.14 |
| imx6 | DRC issues | 0 |
| imx6 | Unfinished phase | — |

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

Bun 1.4.3 · linux x64 · AMD EPYC 9V74 80-Core Processor · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:b9b18e5107ad4a96f5ce35c481ec70842eddbcc419c946bfd013089789801831`.
Assessment fingerprint: `sha256:b9b18e5107ad4a96f5ce35c481ec70842eddbcc419c946bfd013089789801831`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
