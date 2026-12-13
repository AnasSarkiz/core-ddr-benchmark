## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`78e9586`](https://github.com/tscircuit/core/commit/78e95866a6209b8734617783403873c69158496b)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 0.0% (0/1) |
| Core DDR | DRC pass | 0.0% (0/1) |
| Core DDR | Connected nets | 42/53 |
| Core DDR | DRC issues | n/a |
| Core DDR | Failed | 1 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 7 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.0s |
| Core DDR | P60 time | 300.0s |
| Core DDR | P70 time | 300.0s |
| Core DDR | P80 time | 300.0s |
| Core DDR | P90 time | 300.0s |
| Core DDR | P95 time | 300.0s |
| Core DDR | Memory P50 | 2552.4 MiB |
| Core DDR | Memory P80 | 2552.4 MiB |
| Core DDR | Memory P90 | 2552.4 MiB |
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
| imx6 | U9 byte0 | 4.388 | n/a | Incomplete |
| imx6 | U9 DQS0 | 0.117 | n/a | Incomplete |
| imx6 | U9 byte1 | 4.769 | n/a | Incomplete |
| imx6 | U9 DQS1 | 2.180 | n/a | Incomplete |
| imx6 | U9 clock | 3.145 | n/a | Incomplete |
| imx6 | U9 address/command | 6.480 | n/a | Incomplete |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| imx6 | Length DDR BANK 0 | [44.000, 44.500] mm | [22.844, 23.479] | Info: Fail |
| imx6 | Length DDR BANK 1 | [36.500, 37.000] mm | [26.183, 26.308] | Info: Fail |
| imx6 | Length DDR ACC | [45.000, 46.000] mm | [31.407, 33.083] | Info: Fail |
| imx6 | Diff Pair Skew | ≤0.100 mm | n/a | Info: Incomplete |
| imx6 | U9 clock | ≤0.127 mm | n/a | Incomplete |
| imx6 | U9 byte0 spread | ≤0.635 mm | n/a | Incomplete |
| imx6 | U9 DQS0 pair | ≤0.254 mm | n/a | Incomplete |
| imx6 | U9 byte0 no longer than CK | ≤0.000 mm | n/a | Incomplete |
| imx6 | U9 byte1 spread | ≤0.635 mm | n/a | Incomplete |
| imx6 | U9 DQS1 pair | ≤0.254 mm | n/a | Incomplete |
| imx6 | U9 byte1 no longer than CK | ≤0.000 mm | n/a | Incomplete |
| imx6 | U9 address/command spread | ≤0.635 mm | n/a | Incomplete |
| imx6 | U9 address/command to shortest CK | [-5.080, 0.000] mm | n/a | Incomplete |
| imx6 | U9 control spread | ≤1.270 mm | n/a | Incomplete |
| imx6 | U9 control to shortest CK | [-5.080, 0.000] mm | n/a | Incomplete |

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

Recorded phases from 1/1 circuits (1 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| BUSES (BusLanesPipelineSolver) | 143.192s | 68.3% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 66.497s | 31.7% |
| **Total** | **209.689s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| imx6 | Outcome | Failed |
| imx6 | Connected nets | 42/53 |
| imx6 | Skew checks passed | 0 |
| imx6 | Skew checks failed | 0 |
| imx6 | Skew checks incomplete | 7 |
| imx6 | Skew checks uncertain | 0 |
| imx6 | Wall time | 215.1s |
| imx6 | Peak RSS | 2552.4 MiB |
| imx6 | Vias | 100 |
| imx6 | Wire length (mm) | 1504.95 |
| imx6 | DRC issues | 0 |
| imx6 | Unfinished phase | REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) |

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

Bun 1.4.3 · linux x64 · AMD EPYC 7763 64-Core Processor · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:b9b18e5107ad4a96f5ce35c481ec70842eddbcc419c946bfd013089789801831`.
Assessment fingerprint: `sha256:b9b18e5107ad4a96f5ce35c481ec70842eddbcc419c946bfd013089789801831`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
