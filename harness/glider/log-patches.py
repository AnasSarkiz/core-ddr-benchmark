"""Adds DIAG log lines to a bus-lanes-solver checkout. Logging only."""
import sys


def patch(path, anchor, replacement, required=True):
    source = open(path).read()
    count = source.count(anchor)
    if count != 1:
        message = f"{path}: anchor found {count} times: {anchor[:60]!r}"
        if required:
            sys.exit(message)
        print("SKIP " + message)
        return
    open(path, "w").write(source.replace(anchor, replacement))
    print(f"patched {path}")


patch(
    "lib/bus-lanes-pipeline-solver.ts",
    "    } catch (error) {\n      if (this.acceptedTraces) {",
    "    } catch (error) {\n      console.log(`DIAG caught attempt=${this.attempt} phase=${this.phase} childFailed=${this.child?.failed} childCode=${this.child?.failureCode}: ${error}`)\n      if (this.acceptedTraces) {",
)
patch(
    "lib/bus-lanes-pipeline-solver.ts",
    "    const usedNativeFallback = result.connections.some((connection) =>",
    "    console.log(`DIAG dogbones attempt=${this.attempt} strategy=${this.carrierStrategy.name} escapes=${result.traces.length} targets=${JSON.stringify(Object.fromEntries(targets))} native=${JSON.stringify(result.connections.filter((c) => c.pointsToConnect.some((p) => \"layer\" in p && p.layer !== targets.get(c.name))).map((c) => c.name))}`)\n    const usedNativeFallback = result.connections.some((connection) =>",
)
patch(
    "lib/initial-signal-dogbones.ts",
    "      unavailableLocalVia.push(c.name)",
    "      unavailableLocalVia.push(c.name)\n      console.log(`DIAG no-local-via ${c.name}`)",
)
patch(
    "lib/negotiate-lanes.ts",
    "        if (!certificatePaths.length) return null",
    "        if (!certificatePaths.length) {\n          console.log(`DIAG lane-unroutable ${connection.name} iteration=${iteration} layers=${JSON.stringify(available)} routed=${routed.size} hardLimit=${hardLengthLimitsMm.get(connection.name)} limit=${limits.get(connection.name)}`)\n          return null\n        }",
)
patch(
    "lib/route-generated-signal-sites.ts",
    "        maxCandidateSearchNodes: 12000,",
    "        maxCandidateSearchNodes: 12000,\n        onBlockedConnection: (name: string) => console.log(`DIAG site-blocked ${name} expandAllGridSites=${expandAllGridSites} allowPadEdgeSites=${allowPadEdgeSites}`),",
    required=False,
)
patch(
    "lib/route-generated-signal-sites.ts",
    "    if (routed) return routed",
    "    console.log(`DIAG site-negotiation expandAllGridSites=${expandAllGridSites} allowPadEdgeSites=${allowPadEdgeSites} routed=${Boolean(routed)}`)\n    if (routed) return routed",
    required=False,
)
patch(
    "lib/negotiate-lanes.ts",
    "    const currentUnit = queue.shift()!",
    "    if (iteration % 400 === 0) console.log(`DIAG negotiate iteration=${iteration} pass=${pass} queue=${queue.length} routed=${JSON.stringify([...routed.keys()].map((n) => n.replace('source_net_', '')))} visits=${JSON.stringify([...visits].map(([n, v]) => n.replace('source_net_', '') + ':' + v))} limit=${[...limits.values()][0]?.toFixed(2)} layers=${JSON.stringify([...routed.values()].reduce((m: Record<string, number>, t) => { const l = (t.route[0] as Wire).layer; m[l] = (m[l] ?? 0) + 1; return m }, {}))}`)\n    const currentUnit = queue.shift()!",
)
