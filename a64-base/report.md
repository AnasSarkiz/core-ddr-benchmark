## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`09434f3`](https://github.com/tscircuit/core/commit/09434f3990f79c3ff2e1b2de6e599fe28dddcfe5)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 0.0% (0/1) |
| Core DDR | DRC pass | 0.0% (0/1) |
| Core DDR | Connected nets | 0/77 |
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
| Core DDR | Memory P50 | 1139.9 MiB |
| Core DDR | Memory P80 | 1139.9 MiB |
| Core DDR | Memory P90 | 1139.9 MiB |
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
| a64 | U2 byte0 | 1.975 | n/a | Incomplete |
| a64 | U2 DQS0 | 1.975 | n/a | Incomplete |
| a64 | U2 byte1 | 0.554 | n/a | Incomplete |
| a64 | U2 DQS1 | 0.055 | n/a | Incomplete |
| a64 | U2 clock | 0.045 | n/a | Incomplete |
| a64 | U2 address/command | 4.110 | n/a | Incomplete |
| a64 | U3 byte0 | 1.486 | n/a | Incomplete |
| a64 | U3 DQS0 | 0.006 | n/a | Incomplete |
| a64 | U3 byte1 | 0.980 | n/a | Incomplete |
| a64 | U3 DQS1 | 0.002 | n/a | Incomplete |
| a64 | U3 clock | 0.018 | n/a | Incomplete |
| a64 | U3 address/command | 2.951 | n/a | Incomplete |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| a64 | U2/U3 clock branch matching | &lt;1.270 mm | n/a | Incomplete |
| a64 | U2/U3 address/command branch matching | &lt;1.270 mm | n/a | Incomplete |
| a64 | U2 byte0 DQ/DM to DQS | Orig ≤1.895 mm | n/a | Incomplete |
| a64 | U2 DQS0 pair | Orig ≤1.975 mm | n/a | Incomplete |
| a64 | U2 byte1 DQ/DM to DQS | Orig ≤0.554 mm | n/a | Incomplete |
| a64 | U2 DQS1 pair | Orig ≤0.055 mm | n/a | Incomplete |
| a64 | U2 clock pair | Orig ≤0.045 mm | n/a | Incomplete |
| a64 | U2 address/command to CK | Orig ≤2.185 mm | n/a | Incomplete |
| a64 | U3 byte0 DQ/DM to DQS | Orig ≤1.486 mm | n/a | Incomplete |
| a64 | U3 DQS0 pair | Orig ≤0.006 mm | n/a | Incomplete |
| a64 | U3 byte1 DQ/DM to DQS | Orig ≤0.980 mm | n/a | Incomplete |
| a64 | U3 DQS1 pair | Orig ≤0.002 mm | n/a | Incomplete |
| a64 | U3 clock pair | Orig ≤0.018 mm | n/a | Incomplete |
| a64 | U3 address/command to CK | Orig ≤1.559 mm | n/a | Incomplete |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| a64 | 12 | 4 | 1 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (1 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| BUSES (BusLanesPipelineSolver) | 15.948s | 100.0% |
| **Total** | **15.948s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| a64 | Outcome | Failed |
| a64 | Connected nets | 0/77 |
| a64 | Skew checks passed | 0 |
| a64 | Skew checks failed | 0 |
| a64 | Skew checks incomplete | 14 |
| a64 | Skew checks uncertain | 0 |
| a64 | Wall time | 19.6s |
| a64 | Peak RSS | 1139.9 MiB |
| a64 | Vias | 0 |
| a64 | Wire length (mm) | 0.00 |
| a64 | DRC issues | 0 |
| a64 | Unfinished phase | BUSES (BusLanesPipelineSolver) |

</details>

<details>
<summary>Dependency versions</summary>

| Package | Local |
| --- | --- |
| @tscircuit/bus-lanes-solver | 0.0.86 |
| @tscircuit/capacity-autorouter | 0.0.1182 |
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
