## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`49bc95d`](https://github.com/tscircuit/core/commit/49bc95d406a86478a88d45ba76bf9c5b80a3f9fd)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 0.0% (0/1) |
| Core DDR | DRC pass | 0.0% (0/1) |
| Core DDR | Connected nets | 50/55 |
| Core DDR | DRC issues | n/a |
| Core DDR | Failed | 1 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 6 |
| Core DDR | Skew checks failed | 4 |
| Core DDR | Skew checks incomplete | 4 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.0s |
| Core DDR | P60 time | 300.0s |
| Core DDR | P70 time | 300.0s |
| Core DDR | P80 time | 300.0s |
| Core DDR | P90 time | 300.0s |
| Core DDR | P95 time | 300.0s |
| Core DDR | Memory P50 | 2204.8 MiB |
| Core DDR | Memory P80 | 2204.8 MiB |
| Core DDR | Memory P90 | 2204.8 MiB |
| Core DDR | Average vias | n/a |
| Core DDR | Average wire length (mm) | n/a |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 0 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 10/12 |
| Mean skew (mm) | 20.520 |
| Worst skew (mm) | 59.662 |

Mean and worst use 10 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| butterstick | U11 byte0 | 2.226 | 23.560 | Regressed |
| butterstick | U11 DQS0 | 0.042 | 0.254 | Regressed |
| butterstick | U11 byte1 | 1.827 | 32.755 | Regressed |
| butterstick | U11 DQS1 | 0.076 | 0.145 | Regressed |
| butterstick | U11 clock | 0.046 | n/a | Incomplete |
| butterstick | U11 address/command | 11.187 | 17.721 | Regressed |
| butterstick | U12 byte0 | 1.934 | 43.955 | Regressed |
| butterstick | U12 DQS0 | 0.186 | 0.243 | Regressed |
| butterstick | U12 byte1 | 3.746 | 59.662 | Regressed |
| butterstick | U12 DQS1 | 0.060 | 0.254 | Regressed |
| butterstick | U12 clock | 0.216 | n/a | Incomplete |
| butterstick | U12 address/command | 7.411 | 26.646 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| butterstick | U11 byte0 DQ/DM to DQS | ≤1.270 mm | 19.552 | Fail |
| butterstick | U11 DQS0 pair | ≤0.254 mm | 0.254 | Pass |
| butterstick | U11 byte1 DQ/DM to DQS | ≤1.270 mm | 28.110 | Fail |
| butterstick | U11 DQS1 pair | ≤0.254 mm | 0.145 | Pass |
| butterstick | U11 clock pair | ≤0.254 mm | n/a | Incomplete |
| butterstick | U11 inter-byte DQS | ≤2.540 mm | 2.329 | Pass |
| butterstick | U11 address/command to CK | ≤2.540 mm | n/a | Incomplete |
| butterstick | U12 byte0 DQ/DM to DQS | ≤1.270 mm | 34.581 | Fail |
| butterstick | U12 DQS0 pair | ≤0.254 mm | 0.243 | Pass |
| butterstick | U12 byte1 DQ/DM to DQS | ≤1.270 mm | 51.022 | Fail |
| butterstick | U12 DQS1 pair | ≤0.254 mm | 0.254 | Pass |
| butterstick | U12 clock pair | ≤0.254 mm | n/a | Incomplete |
| butterstick | U12 inter-byte DQS | ≤2.540 mm | 2.504 | Pass |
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
| BUSES (BusLanesPipelineSolver) | 132.262s | 90.6% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 13.711s | 9.4% |
| **Total** | **145.974s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| butterstick | Outcome | Failed |
| butterstick | Connected nets | 50/55 |
| butterstick | Skew checks passed | 6 |
| butterstick | Skew checks failed | 4 |
| butterstick | Skew checks incomplete | 4 |
| butterstick | Skew checks uncertain | 0 |
| butterstick | Wall time | 149.4s |
| butterstick | Peak RSS | 2204.8 MiB |
| butterstick | Vias | 159 |
| butterstick | Wire length (mm) | 1766.85 |
| butterstick | DRC issues | 0 |
| butterstick | Unfinished phase | REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) |

</details>

<details>
<summary>Dependency versions</summary>

| Package | Local |
| --- | --- |
| @tscircuit/bus-lanes-solver | 0.0.86 |
| @tscircuit/capacity-autorouter | 0.0.1179 |
| @tscircuit/fanout-solver | 0.0.108 |
| @tscircuit/checks | 0.0.285 |
| @tscircuit/props | 0.0.754 |
| circuit-json | 0.0.572 |

</details>

<details>
<summary>Runtime, provenance and scope</summary>

Bun 1.4.3 · linux x64 · AMD EPYC 9V74 80-Core Processor · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9dd2eded8b99293fdaf3b56b69b4512259ea5489e4b7db6f0a43cfdae9ff1d2d`.
Assessment fingerprint: `sha256:9dd2eded8b99293fdaf3b56b69b4512259ea5489e4b7db6f0a43cfdae9ff1d2d`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
