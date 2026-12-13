## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`78e9586`](https://github.com/tscircuit/core/commit/78e95866a6209b8734617783403873c69158496b)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 55/55 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 5 |
| Core DDR | Skew checks failed | 9 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 130.1s |
| Core DDR | P60 time | 130.1s |
| Core DDR | P70 time | 130.1s |
| Core DDR | P80 time | 130.1s |
| Core DDR | P90 time | 130.1s |
| Core DDR | P95 time | 130.1s |
| Core DDR | Memory P50 | 1996.9 MiB |
| Core DDR | Memory P80 | 1996.9 MiB |
| Core DDR | Memory P90 | 1996.9 MiB |
| Core DDR | Average vias | 148.00 |
| Core DDR | Average wire length (mm) | 1467.39 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 12/12 |
| Mean skew (mm) | 10.831 |
| Worst skew (mm) | 33.078 |

Mean and worst use 12 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| butterstick | U11 byte0 | 2.226 | 8.393 | Regressed |
| butterstick | U11 DQS0 | 0.042 | 0.254 | Regressed |
| butterstick | U11 byte1 | 1.827 | 4.595 | Regressed |
| butterstick | U11 DQS1 | 0.076 | 0.254 | Regressed |
| butterstick | U11 clock | 0.046 | 0.254 | Regressed |
| butterstick | U11 address/command | 11.187 | 14.903 | Regressed |
| butterstick | U12 byte0 | 1.934 | 23.170 | Regressed |
| butterstick | U12 DQS0 | 0.186 | 11.263 | Regressed |
| butterstick | U12 byte1 | 3.746 | 33.078 | Regressed |
| butterstick | U12 DQS1 | 0.060 | 16.393 | Regressed |
| butterstick | U12 clock | 0.216 | 0.254 | Regressed |
| butterstick | U12 address/command | 7.411 | 17.165 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| butterstick | U11 byte0 DQ/DM to DQS | ≤1.270 mm | 6.002 | Fail |
| butterstick | U11 DQS0 pair | ≤0.254 mm | 0.254 | Pass |
| butterstick | U11 byte1 DQ/DM to DQS | ≤1.270 mm | 4.595 | Fail |
| butterstick | U11 DQS1 pair | ≤0.254 mm | 0.254 | Pass |
| butterstick | U11 clock pair | ≤0.254 mm | 0.254 | Pass |
| butterstick | U11 inter-byte DQS | ≤2.540 mm | 0.689 | Pass |
| butterstick | U11 address/command to CK | ≤2.540 mm | 11.860 | Fail |
| butterstick | U12 byte0 DQ/DM to DQS | ≤1.270 mm | 23.170 | Fail |
| butterstick | U12 DQS0 pair | ≤0.254 mm | 11.263 | Fail |
| butterstick | U12 byte1 DQ/DM to DQS | ≤1.270 mm | 33.078 | Fail |
| butterstick | U12 DQS1 pair | ≤0.254 mm | 16.393 | Fail |
| butterstick | U12 clock pair | ≤0.254 mm | 0.254 | Pass |
| butterstick | U12 inter-byte DQS | ≤2.540 mm | 20.725 | Fail |
| butterstick | U12 address/command to CK | ≤2.540 mm | 20.657 | Fail |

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
| BUSES (BusLanesPipelineSolver) | 48.171s | 38.3% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 77.594s | 61.7% |
| **Total** | **125.765s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| butterstick | Outcome | DRC passed |
| butterstick | Connected nets | 55/55 |
| butterstick | Skew checks passed | 5 |
| butterstick | Skew checks failed | 9 |
| butterstick | Skew checks incomplete | 0 |
| butterstick | Skew checks uncertain | 0 |
| butterstick | Wall time | 130.1s |
| butterstick | Peak RSS | 1996.9 MiB |
| butterstick | Vias | 148 |
| butterstick | Wire length (mm) | 1467.39 |
| butterstick | DRC issues | 0 |
| butterstick | Unfinished phase | — |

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
