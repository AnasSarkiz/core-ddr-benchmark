"""Experiment on the head of Core PR 5978: also reserve escape sites for length-constrained bus requests."""
path = "lib/utils/autorouting/BusLanesAutorouter.ts"
source = open(path).read()
anchor = """    this.solver = new BusLanesPipelineSolver(
      getBusLanesInputFromSrj(input),
      options,
    )
"""
assert source.count(anchor) == 1
open(path, "w").write(
    source.replace(
        anchor,
        """    const busLanesInput = getBusLanesInputFromSrj(input)
    this.solver = new BusLanesPipelineSolver(busLanesInput, {
      ...options,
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
