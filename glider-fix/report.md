## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`78e9586`](https://github.com/tscircuit/core/commit/78e95866a6209b8734617783403873c69158496b)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 0.0% (0/1) |
| Core DDR | DRC pass | 0.0% (0/1) |
| Core DDR | Connected nets | 0/49 |
| Core DDR | DRC issues | n/a |
| Core DDR | Failed | 1 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 8 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.0s |
| Core DDR | P60 time | 300.0s |
| Core DDR | P70 time | 300.0s |
| Core DDR | P80 time | 300.0s |
| Core DDR | P90 time | 300.0s |
| Core DDR | P95 time | 300.0s |
| Core DDR | Memory P50 | 1577.2 MiB |
| Core DDR | Memory P80 | 1577.2 MiB |
| Core DDR | Memory P90 | 1577.2 MiB |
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
| glider | U12 byte0 | 1.106 | n/a | Incomplete |
| glider | U12 DQS0 | 0.246 | n/a | Incomplete |
| glider | U12 byte1 | 0.797 | n/a | Incomplete |
| glider | U12 DQS1 | 0.697 | n/a | Incomplete |
| glider | U12 clock | 0.354 | n/a | Incomplete |
| glider | U12 address/command | 0.985 | n/a | Incomplete |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| glider | U12 DQS0 pair | ≤0.254 mm | n/a | Incomplete |
| glider | U12 DQS1 pair | ≤0.254 mm | n/a | Incomplete |
| glider | U12 clock pair | ≤0.254 mm | n/a | Incomplete |
| glider | U12 byte0 to U12 DQS0 (WP479 endpoint) | ±5.000 ps | n/a | Incomplete |
| glider | U12 byte1 to U12 DQS1 (WP479 endpoint) | ±5.000 ps | n/a | Incomplete |
| glider | U12 address/command to U12 clock (WP479 endpoint) | ±25.000 ps | n/a | Incomplete |
| glider | U12 DQS0 P/N pair (WP479) | ±2.000 ps | n/a | Incomplete |
| glider | U12 DQS1 P/N pair (WP479) | ±2.000 ps | n/a | Incomplete |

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

Recorded phases from 1/1 circuits (1 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| BUSES (BusLanesPipelineSolver) | 217.694s | 100.0% |
| **Total** | **217.694s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| glider | Outcome | Failed |
| glider | Connected nets | 0/49 |
| glider | Skew checks passed | 0 |
| glider | Skew checks failed | 0 |
| glider | Skew checks incomplete | 8 |
| glider | Skew checks uncertain | 0 |
| glider | Wall time | 220.5s |
| glider | Peak RSS | 1577.2 MiB |
| glider | Vias | 0 |
| glider | Wire length (mm) | 0.00 |
| glider | DRC issues | 0 |
| glider | Unfinished phase | BUSES (BusLanesPipelineSolver) |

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
