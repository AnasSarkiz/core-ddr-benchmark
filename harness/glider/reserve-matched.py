"""Experiment: Core asks bus-lanes to reserve escape sites only for requests that have a length constraint."""
path = "lib/utils/autorouting/BusLanesAutorouter.ts"
source = open(path).read()
anchor = "    this.solver = new BusLanesPipelineSolver(getBusLanesInputFromSrj(input))\n"
assert source.count(anchor) == 1
open(path, "w").write(
    source.replace(
        anchor,
        """    const busLanesInput = getBusLanesInputFromSrj(input)
    this.solver = new BusLanesPipelineSolver(busLanesInput, {
      reserveEscapeSites: Boolean(
        busLanesInput.buses?.some(
          (bus) =>
            bus.minLength !== undefined ||
            bus.maxLength !== undefined ||
            bus.maxLengthSkew !== undefined,
        ),
      ),
    })
""",
    )
)
print("patched", path)
