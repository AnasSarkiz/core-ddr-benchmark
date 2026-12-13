#!/bin/sh
# Adds a dump of every bus-lanes input/options pair Core creates (diagnostic only).
f=lib/utils/autorouting/BusLanesAutorouter.ts
perl -0pi -e 's/(  \) \{\n    this\.solver = new BusLanesPipelineSolver\(\n      getBusLanesInputFromSrj\(input\),\n      options,\n    \))/  ) {\n    {\n      const fs = require("node:fs")\n      const dir = process.env.BUS_LANES_DUMP_DIR\n      if (dir) {\n        fs.mkdirSync(dir, { recursive: true })\n        const n = fs.readdirSync(dir).length\n        fs.writeFileSync(`\${dir}\/bus-lanes-\${n}.json`, JSON.stringify({ busLanesInput: getBusLanesInputFromSrj(input), options, srj: input }))\n      }\n    }\n    this.solver = new BusLanesPipelineSolver(\n      getBusLanesInputFromSrj(input),\n      options,\n    )/' $f
grep -n "BUS_LANES_DUMP_DIR" $f
