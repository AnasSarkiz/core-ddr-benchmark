## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`adb7801`](https://github.com/tscircuit/core/commit/adb7801c3ecce3ec080763fb9a8f926d951443c8)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 49/49 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 3 |
| Core DDR | Skew checks failed | 2 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 3 |
| Core DDR | P50 time | 78.0s |
| Core DDR | P60 time | 78.0s |
| Core DDR | P70 time | 78.0s |
| Core DDR | P80 time | 78.0s |
| Core DDR | P90 time | 78.0s |
| Core DDR | P95 time | 78.0s |
| Core DDR | Memory P50 | 1435.1 MiB |
| Core DDR | Memory P80 | 1435.1 MiB |
| Core DDR | Memory P90 | 1435.1 MiB |
| Core DDR | Average vias | 98.00 |
| Core DDR | Average wire length (mm) | 1070.41 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 8.264 |
| Worst skew (mm) | 29.800 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| glider | U12 byte0 | 1.106 | 8.283 | Regressed |
| glider | U12 DQS0 | 0.246 | 0.098 | Preserved |
| glider | U12 byte1 | 0.797 | 11.050 | Regressed |
| glider | U12 DQS1 | 0.697 | 0.254 | Preserved |
| glider | U12 clock | 0.354 | 0.098 | Preserved |
| glider | U12 address/command | 0.985 | 29.800 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| glider | U12 DQS0 pair | ≤0.254 mm | 0.098 | Pass |
| glider | U12 DQS1 pair | ≤0.254 mm | 0.254 | Pass |
| glider | U12 clock pair | ≤0.254 mm | 0.098 | Pass |
| glider | U12 byte0 to U12 DQS0 (WP479 endpoint) | ±5.000 ps | [-92.781, 115.499] | Uncertain |
| glider | U12 byte1 to U12 DQS1 (WP479 endpoint) | ±5.000 ps | [-173.717, 55.155] | Fail |
| glider | U12 address/command to U12 clock (WP479 endpoint) | ±25.000 ps | [-117.503, 246.015] | Fail |
| glider | U12 DQS0 P/N pair (WP479) | ±2.000 ps | [-70.333, 71.667] | Uncertain |
| glider | U12 DQS1 P/N pair (WP479) | ±2.000 ps | [-72.737, 69.263] | Uncertain |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| glider | 6 | 2 | 2 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| BUSES (BusLanesPipelineSolver) | 63.642s | 85.1% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 11.121s | 14.9% |
| **Total** | **74.764s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| glider | Outcome | DRC passed |
| glider | Connected nets | 49/49 |
| glider | Skew checks passed | 3 |
| glider | Skew checks failed | 2 |
| glider | Skew checks incomplete | 0 |
| glider | Skew checks uncertain | 3 |
| glider | Wall time | 78.0s |
| glider | Peak RSS | 1435.1 MiB |
| glider | Vias | 98 |
| glider | Wire length (mm) | 1070.41 |
| glider | DRC issues | 0 |
| glider | Unfinished phase | — |

</details>

<details>
<summary>Dependency versions</summary>

| Package | Local |
| --- | --- |
| @tscircuit/bus-lanes-solver | 0.0.82 |
| @tscircuit/capacity-autorouter | 0.0.1177 |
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
