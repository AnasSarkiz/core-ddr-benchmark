## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`49bc95d`](https://github.com/tscircuit/core/commit/49bc95d406a86478a88d45ba76bf9c5b80a3f9fd)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 55/55 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 8 |
| Core DDR | Skew checks failed | 6 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 199.3s |
| Core DDR | P60 time | 199.3s |
| Core DDR | P70 time | 199.3s |
| Core DDR | P80 time | 199.3s |
| Core DDR | P90 time | 199.3s |
| Core DDR | P95 time | 199.3s |
| Core DDR | Memory P50 | 2045.8 MiB |
| Core DDR | Memory P80 | 2045.8 MiB |
| Core DDR | Memory P90 | 2045.8 MiB |
| Core DDR | Average vias | 170.00 |
| Core DDR | Average wire length (mm) | 1861.21 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 12/12 |
| Mean skew (mm) | 17.262 |
| Worst skew (mm) | 61.352 |

Mean and worst use 12 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| butterstick | U11 byte0 | 2.226 | 23.560 | Regressed |
| butterstick | U11 DQS0 | 0.042 | 0.254 | Regressed |
| butterstick | U11 byte1 | 1.827 | 32.755 | Regressed |
| butterstick | U11 DQS1 | 0.076 | 0.145 | Regressed |
| butterstick | U11 clock | 0.046 | 0.254 | Regressed |
| butterstick | U11 address/command | 11.187 | 17.721 | Regressed |
| butterstick | U12 byte0 | 1.934 | 38.757 | Regressed |
| butterstick | U12 DQS0 | 0.186 | 0.243 | Regressed |
| butterstick | U12 byte1 | 3.746 | 61.352 | Regressed |
| butterstick | U12 DQS1 | 0.060 | 0.254 | Regressed |
| butterstick | U12 clock | 0.216 | 0.254 | Regressed |
| butterstick | U12 address/command | 7.411 | 31.592 | Regressed |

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
| butterstick | U11 clock pair | ≤0.254 mm | 0.254 | Pass |
| butterstick | U11 inter-byte DQS | ≤2.540 mm | 2.329 | Pass |
| butterstick | U11 address/command to CK | ≤2.540 mm | 10.434 | Fail |
| butterstick | U12 byte0 DQ/DM to DQS | ≤1.270 mm | 30.108 | Fail |
| butterstick | U12 DQS0 pair | ≤0.254 mm | 0.243 | Pass |
| butterstick | U12 byte1 DQ/DM to DQS | ≤1.270 mm | 52.657 | Fail |
| butterstick | U12 DQS1 pair | ≤0.254 mm | 0.254 | Pass |
| butterstick | U12 clock pair | ≤0.254 mm | 0.254 | Pass |
| butterstick | U12 inter-byte DQS | ≤2.540 mm | 2.504 | Pass |
| butterstick | U12 address/command to CK | ≤2.540 mm | 25.066 | Fail |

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
| BUSES (BusLanesPipelineSolver) | 187.525s | 96.2% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 7.377s | 3.8% |
| **Total** | **194.902s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| butterstick | Outcome | DRC passed |
| butterstick | Connected nets | 55/55 |
| butterstick | Skew checks passed | 8 |
| butterstick | Skew checks failed | 6 |
| butterstick | Skew checks incomplete | 0 |
| butterstick | Skew checks uncertain | 0 |
| butterstick | Wall time | 199.3s |
| butterstick | Peak RSS | 2045.8 MiB |
| butterstick | Vias | 170 |
| butterstick | Wire length (mm) | 1861.21 |
| butterstick | DRC issues | 0 |
| butterstick | Unfinished phase | — |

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

Bun 1.4.3 · linux x64 · Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9dd2eded8b99293fdaf3b56b69b4512259ea5489e4b7db6f0a43cfdae9ff1d2d`.
Assessment fingerprint: `sha256:9dd2eded8b99293fdaf3b56b69b4512259ea5489e4b7db6f0a43cfdae9ff1d2d`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
