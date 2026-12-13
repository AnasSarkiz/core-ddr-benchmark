## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`78e9586`](https://github.com/tscircuit/core/commit/78e95866a6209b8734617783403873c69158496b)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 0.0% (0/1) |
| Core DDR | DRC pass | 0.0% (0/1) |
| Core DDR | Connected nets | 0/53 |
| Core DDR | DRC issues | n/a |
| Core DDR | Failed | 1 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 0 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 9 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 300.0s |
| Core DDR | P60 time | 300.0s |
| Core DDR | P70 time | 300.0s |
| Core DDR | P80 time | 300.0s |
| Core DDR | P90 time | 300.0s |
| Core DDR | P95 time | 300.0s |
| Core DDR | Memory P50 | 991.1 MiB |
| Core DDR | Memory P80 | 991.1 MiB |
| Core DDR | Memory P90 | 991.1 MiB |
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
| h616 | U2 byte0 | 7.547 | n/a | Incomplete |
| h616 | U2 DQS0 | 0.360 | n/a | Incomplete |
| h616 | U2 byte1 | 6.419 | n/a | Incomplete |
| h616 | U2 DQS1 | 2.616 | n/a | Incomplete |
| h616 | U2 clock | 0.097 | n/a | Incomplete |
| h616 | U2 address/command | 19.718 | n/a | Incomplete |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| h616 | ADDR_LEN (from mean) | ≤6.350 mm | n/a | Incomplete |
| h616 | L_BYTE_LANE_LEN (from mean) | ≤2.540 mm | n/a | Incomplete |
| h616 | H_BYTE_LANE_LEN (from mean) | ≤2.540 mm | n/a | Incomplete |
| h616 | INTER_CLASS_1 (from mean) | ≤4.445 mm | n/a | Info: Incomplete |
| h616 | INTER_CLASS_2 (from mean) | ≤4.445 mm | n/a | Info: Incomplete |
| h616 | INTER_CLASS_3 (from mean) | ≤3.175 mm | n/a | Info: Incomplete |
| h616 | U2 byte0 DQ/DM to DQS | Orig ≤7.547 mm | n/a | Incomplete |
| h616 | U2 DQS0 pair | Orig ≤0.360 mm | n/a | Incomplete |
| h616 | U2 byte1 DQ/DM to DQS | Orig ≤5.382 mm | n/a | Incomplete |
| h616 | U2 DQS1 pair | Orig ≤2.616 mm | n/a | Incomplete |
| h616 | U2 clock pair | Orig ≤0.097 mm | n/a | Incomplete |
| h616 | U2 address/command to CK | Orig ≤15.907 mm | n/a | Incomplete |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| h616 | 6 | 2 | 1 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (1 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| BUSES (BusLanesPipelineSolver) | 278.321s | 100.0% |
| **Total** | **278.321s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| h616 | Outcome | Failed |
| h616 | Connected nets | 0/53 |
| h616 | Skew checks passed | 0 |
| h616 | Skew checks failed | 0 |
| h616 | Skew checks incomplete | 9 |
| h616 | Skew checks uncertain | 0 |
| h616 | Wall time | 281.3s |
| h616 | Peak RSS | 991.1 MiB |
| h616 | Vias | 0 |
| h616 | Wire length (mm) | 0.00 |
| h616 | DRC issues | 0 |
| h616 | Unfinished phase | BUSES (BusLanesPipelineSolver) |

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

Bun 1.4.3 · linux x64 · INTEL(R) XEON(R) PLATINUM 8573C · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:b9b18e5107ad4a96f5ce35c481ec70842eddbcc419c946bfd013089789801831`.
Assessment fingerprint: `sha256:b9b18e5107ad4a96f5ce35c481ec70842eddbcc419c946bfd013089789801831`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
