## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`9060226`](https://github.com/tscircuit/core/commit/90602266c2e86bd626319ad6cc0646a0615fef74)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 53/53 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 3 |
| Core DDR | Skew checks failed | 6 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 259.9s |
| Core DDR | P60 time | 259.9s |
| Core DDR | P70 time | 259.9s |
| Core DDR | P80 time | 259.9s |
| Core DDR | P90 time | 259.9s |
| Core DDR | P95 time | 259.9s |
| Core DDR | Memory P50 | 2360.8 MiB |
| Core DDR | Memory P80 | 2360.8 MiB |
| Core DDR | Memory P90 | 2360.8 MiB |
| Core DDR | Average vias | 100.00 |
| Core DDR | Average wire length (mm) | 595.43 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 6.551 |
| Worst skew (mm) | 16.525 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| h616 | U2 byte0 | 7.547 | 6.779 | Preserved |
| h616 | U2 DQS0 | 0.360 | 3.345 | Regressed |
| h616 | U2 byte1 | 6.419 | 10.254 | Regressed |
| h616 | U2 DQS1 | 2.616 | 1.343 | Preserved |
| h616 | U2 clock | 0.097 | 1.061 | Regressed |
| h616 | U2 address/command | 19.718 | 16.525 | Preserved |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| h616 | ADDR_LEN (from mean) | ≤6.350 mm | 8.886 | Fail |
| h616 | L_BYTE_LANE_LEN (from mean) | ≤2.540 mm | 3.693 | Fail |
| h616 | H_BYTE_LANE_LEN (from mean) | ≤2.540 mm | 5.703 | Fail |
| h616 | INTER_CLASS_1 (from mean) | ≤4.445 mm | 8.998 | Info: Fail |
| h616 | INTER_CLASS_2 (from mean) | ≤4.445 mm | 9.640 | Info: Fail |
| h616 | INTER_CLASS_3 (from mean) | ≤3.175 mm | 5.306 | Info: Fail |
| h616 | U2 byte0 DQ/DM to DQS | Orig ≤7.547 mm | 5.820 | Pass |
| h616 | U2 DQS0 pair | Orig ≤0.360 mm | 3.345 | Fail |
| h616 | U2 byte1 DQ/DM to DQS | Orig ≤5.382 mm | 7.498 | Fail |
| h616 | U2 DQS1 pair | Orig ≤2.616 mm | 1.343 | Pass |
| h616 | U2 clock pair | Orig ≤0.097 mm | 1.061 | Fail |
| h616 | U2 address/command to CK | Orig ≤15.907 mm | 14.780 | Pass |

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

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| byte0 (BusLanesPipelineSolver) | 0.425s | 3.3% |
| byte1 (BusLanesPipelineSolver) | 3.615s | 28.3% |
| remaining (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 8.736s | 68.4% |
| **Total** | **12.775s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| h616 | Outcome | DRC passed |
| h616 | Connected nets | 53/53 |
| h616 | Skew checks passed | 3 |
| h616 | Skew checks failed | 6 |
| h616 | Skew checks incomplete | 0 |
| h616 | Skew checks uncertain | 0 |
| h616 | Wall time | 259.9s |
| h616 | Peak RSS | 2360.8 MiB |
| h616 | Vias | 100 |
| h616 | Wire length (mm) | 595.43 |
| h616 | DRC issues | 0 |
| h616 | Unfinished phase | — |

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

Bun 1.4.3 · linux x64 · Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.
Assessment fingerprint: `sha256:9c64c1b015a971af9f7e58a864a41106e91d8dafbf6a5a352bdd6305450d9cc6`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
