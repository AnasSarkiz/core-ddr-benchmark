## Benchmark Results

Each circuit ran locally in a fresh process.

Dataset: `core-ddr` · Scenarios: 1
Commit: [`49bc95d`](https://github.com/tscircuit/core/commit/49bc95d406a86478a88d45ba76bf9c5b80a3f9fd)

| Solver | Metric | Local |
| --- | --- | ---: |
| Core DDR | Completion | 100.0% (1/1) |
| Core DDR | DRC pass | 100.0% (1/1) |
| Core DDR | Connected nets | 50/50 |
| Core DDR | DRC issues | 0 |
| Core DDR | Failed | 0 |
| Core DDR | Timeouts | 0 |
| Core DDR | Crashes | 0 |
| Core DDR | Skew checks passed | 9 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 68.9s |
| Core DDR | P60 time | 68.9s |
| Core DDR | P70 time | 68.9s |
| Core DDR | P80 time | 68.9s |
| Core DDR | P90 time | 68.9s |
| Core DDR | P95 time | 68.9s |
| Core DDR | Memory P50 | 1467.9 MiB |
| Core DDR | Memory P80 | 1467.9 MiB |
| Core DDR | Memory P90 | 1467.9 MiB |
| Core DDR | Average vias | 90.00 |
| Core DDR | Average wire length (mm) | 1051.15 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 4.267 |
| Worst skew (mm) | 22.769 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| icepi | U2 byte0 | 0.388 | 1.270 | Regressed |
| icepi | U2 DQS0 | 0.018 | 0.078 | Regressed |
| icepi | U2 byte1 | 3.584 | 1.270 | Preserved |
| icepi | U2 DQS1 | 0.009 | 0.122 | Regressed |
| icepi | U2 clock | 0.011 | 0.096 | Regressed |
| icepi | U2 address/command | 6.890 | 22.769 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| icepi | U2 byte0 DQ to DQS | ≤1.270 mm | 1.270 | Pass |
| icepi | U2 DQS0 pair | ≤0.254 mm | 0.078 | Pass |
| icepi | U2 byte1 DQ to DQS | ≤1.270 mm | 1.171 | Pass |
| icepi | U2 DQS1 pair | ≤0.254 mm | 0.122 | Pass |
| icepi | U2 clock pair | ≤0.254 mm | 0.096 | Pass |
| icepi | U2 DQS to CK | ≤20.320 mm | 6.406 | Pass |
| icepi | U2 address/command to CK | ≤15.240 mm | 14.919 | Pass |
| icepi | U2 byte0 DM to DQS | Orig ≤0.078 mm | 0.078 | Pass |
| icepi | U2 byte1 DM to DQS | Orig ≤0.219 mm | 0.122 | Pass |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| icepi | 6 | 2 | 1 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| BUSES (BusLanesPipelineSolver) | 59.734s | 91.0% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 5.878s | 9.0% |
| **Total** | **65.611s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| icepi | Outcome | DRC passed |
| icepi | Connected nets | 50/50 |
| icepi | Skew checks passed | 9 |
| icepi | Skew checks failed | 0 |
| icepi | Skew checks incomplete | 0 |
| icepi | Skew checks uncertain | 0 |
| icepi | Wall time | 68.9s |
| icepi | Peak RSS | 1467.9 MiB |
| icepi | Vias | 90 |
| icepi | Wire length (mm) | 1051.15 |
| icepi | DRC issues | 0 |
| icepi | Unfinished phase | — |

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
