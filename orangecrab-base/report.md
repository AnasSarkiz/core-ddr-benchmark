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
| Core DDR | Skew checks passed | 10 |
| Core DDR | Skew checks failed | 0 |
| Core DDR | Skew checks incomplete | 0 |
| Core DDR | Skew checks uncertain | 0 |
| Core DDR | P50 time | 27.2s |
| Core DDR | P60 time | 27.2s |
| Core DDR | P70 time | 27.2s |
| Core DDR | P80 time | 27.2s |
| Core DDR | P90 time | 27.2s |
| Core DDR | P95 time | 27.2s |
| Core DDR | Memory P50 | 1155.5 MiB |
| Core DDR | Memory P80 | 1155.5 MiB |
| Core DDR | Memory P90 | 1155.5 MiB |
| Core DDR | Average vias | 103.00 |
| Core DDR | Average wire length (mm) | 793.76 |

Completion = all requested nets routed. DRC pass = completed routing and clean physical checks. Length/skew misses are reported separately and do not discard a route.
Failed and timed-out circuits count as 300s in timing percentiles. Lower time is better. Vias and wire length use 1 completed circuits.

### Length matching

Skew counts are individual required checks, not whole boards. Incomplete = missing routes; uncertain = unresolved timing. Lower skew is better.

| Metric | Local |
| --- | ---: |
| Measured groups | 6/6 |
| Mean skew (mm) | 0.708 |
| Worst skew (mm) | 1.270 |

Mean and worst use 6 complete groups. Missing results are n/a.

<details>
<summary>Matching against the original board</summary>

Preserved means no worse than the original board. Timing limits are checked separately. ST P/N pairs are informational.

| Circuit | Lane | Original (mm) | Local (mm) | Matching |
| --- | --- | ---: | ---: | --- |
| orangecrab | U4 byte0 | 0.611 | 1.270 | Regressed |
| orangecrab | U4 DQS0 | 0.014 | 0.254 | Regressed |
| orangecrab | U4 byte1 | 0.399 | 1.270 | Regressed |
| orangecrab | U4 DQS1 | 0.094 | 0.241 | Regressed |
| orangecrab | U4 clock | 0.809 | 0.214 | Preserved |
| orangecrab | U4 address/command | 0.252 | 1.000 | Regressed |

</details>

<details>
<summary>Length and skew checks</summary>

Values use the unit in Target. Orig = original-board matching target. Info = comparison only. Timing estimates can be uncertain.

| Circuit | Check | Target | Local | Status |
| --- | --- | ---: | ---: | --- |
| orangecrab | DDR3_CTRL_LM1.0 | &lt;1.000 mm | 1.000 | Pass |
| orangecrab | DDR3_DQS0_LM1.0 | &lt;1.000 mm | 0.987 | Pass |
| orangecrab | DDR3_DQS1_LM1.0 | &lt;1.000 mm | 1.000 | Pass |
| orangecrab | U4 byte0 DQ/DM to DQS | ≤1.270 mm | 1.270 | Pass |
| orangecrab | U4 DQS0 pair | ≤0.254 mm | 0.254 | Pass |
| orangecrab | U4 byte1 DQ/DM to DQS | ≤1.270 mm | 1.270 | Pass |
| orangecrab | U4 DQS1 pair | ≤0.254 mm | 0.241 | Pass |
| orangecrab | U4 clock pair | ≤0.254 mm | 0.214 | Pass |
| orangecrab | U4 inter-byte DQS | ≤2.540 mm | 0.524 | Pass |
| orangecrab | U4 address/command to CK | ≤2.540 mm | 1.816 | Pass |

</details>

<details>
<summary>Lane audit</summary>

Full signal mappings, sources and routing targets are in results.json.

| Circuit | Groups | Cross-lane decisions | Reset/static paths | Uncovered signals |
| --- | ---: | ---: | ---: | ---: |
| orangecrab | 6 | 2 | 1 | 0 |

</details>

<details>
<summary>Local pipeline stage timings</summary>

**Core DDR**

Recorded phases from 1/1 circuits (0 partial).
Times are summed; unfinished phases are excluded.

| Stage | Total time | % of stage time |
| --- | ---: | ---: |
| BUSES (BusLanesPipelineSolver) | 20.472s | 85.8% |
| REMAINING (AutoroutingPipelineSolver9_PreloadedTraceGraph) | 3.395s | 14.2% |
| **Total** | **23.866s** | **100.0%** |

</details>

<details>
<summary>Per-circuit results (1)</summary>

| Circuit | Metric | Local |
| --- | --- | ---: |
| orangecrab | Outcome | DRC passed |
| orangecrab | Connected nets | 50/50 |
| orangecrab | Skew checks passed | 10 |
| orangecrab | Skew checks failed | 0 |
| orangecrab | Skew checks incomplete | 0 |
| orangecrab | Skew checks uncertain | 0 |
| orangecrab | Wall time | 27.2s |
| orangecrab | Peak RSS | 1155.5 MiB |
| orangecrab | Vias | 103 |
| orangecrab | Wire length (mm) | 793.76 |
| orangecrab | DRC issues | 0 |
| orangecrab | Unfinished phase | — |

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

Bun 1.4.3 · linux x64 · INTEL(R) XEON(R) PLATINUM 8573C · 300s render budget per circuit.
Benchmark render fingerprint: `sha256:9dd2eded8b99293fdaf3b56b69b4512259ea5489e4b7db6f0a43cfdae9ff1d2d`.
Assessment fingerprint: `sha256:9dd2eded8b99293fdaf3b56b69b4512259ea5489e4b7db6f0a43cfdae9ff1d2d`.

Fresh process per circuit. Validation is timed separately. Connectivity uses final saved copper.

Fixtures keep original placements and routing rules. Detailed sources, audit decisions and model assumptions are retained in results.json.

</details>
