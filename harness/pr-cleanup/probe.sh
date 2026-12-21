#!/usr/bin/env bash
# probe.sh MODE REF SET_FROM SET_BASE
#   on-main: overlay REF's versions of the test files that SET_FROM adds or
#            changes against SET_BASE onto bus-lanes main, then run them.
#   merge:   merge main into REF, report conflicts, then typecheck and run
#            REF's own tests (files REF changes against SET_BASE).
set -u
MODE=$1 REF=$2 SET_FROM=$3 SET_BASE=$4
cd bl
git config user.name harness-bot; git config user.email harness-bot@users.noreply.github.com
git fetch -q origin "+refs/heads/*:refs/remotes/origin/*"
base=$(git merge-base "origin/$SET_BASE" "origin/$SET_FROM")
mapfile -t files < <(git diff --name-only --diff-filter=AM "$base" "origin/$SET_FROM" -- tests)
mapfile -t tests < <(printf '%s\n' "${files[@]}" | grep -E '\.test\.tsx?$')
echo "TEST FILES: ${tests[*]}"
if [ "$MODE" = on-main ]; then
  git checkout -q origin/main
  git checkout "origin/$REF" -- "${files[@]}"
  if [ "${EXTRA_HELPERS:-}" = 1 ]; then
    mapfile -t helpers < <(git ls-tree -r --name-only "origin/$REF" tests/fixtures | grep -E '\.tsx?$' | while read f; do [ -e "$f" ] || echo "$f"; done)
    [ ${#helpers[@]} -gt 0 ] && git checkout "origin/$REF" -- "${helpers[@]}" && echo "HELPERS ${helpers[*]}"
  fi
  echo "MAIN $(git rev-parse --short origin/main) with tests from $REF $(git rev-parse --short origin/$REF)"
else
  git checkout -q -B probe "origin/$REF"
  if git merge -q --no-edit origin/main > merge.log 2>&1; then echo "MERGE-CLEAN"
  elif [ "${RESOLVED:-}" = 1 ]; then
    for f in $(git diff --name-only --diff-filter=U); do cp "../harness-repo/harness/pr-cleanup/resolved/$f" "$f" && git add "$f" && echo "RESOLVED $f"; done
    git commit -q --no-edit && echo MERGE-RESOLVED || { echo MERGE-CONFLICT; exit 0; }
  else echo "MERGE-CONFLICT"; git diff --name-only --diff-filter=U | sed 's/^/CONFLICT /'; exit 0; fi
  for t in ${EXTRA_TESTS:-}; do tests+=("$t"); done
fi
bun install > /dev/null 2>&1 || bun install
if [ "$MODE" = merge ]; then bunx tsc --noEmit > tsc.log 2>&1 && echo TYPECHECK-OK || { echo TYPECHECK-FAIL; head -30 tsc.log; }; bun run format:check > /dev/null 2>&1 && echo FORMAT-OK || echo FORMAT-FAIL; fi
for t in "${tests[@]}"; do
  [ -f "$t" ] || { echo "GONE $t"; continue; }
  echo "== $t"
  timeout 900 bun test --timeout 600000 "$t" 2>&1 | grep -E "\(pass\)|\(fail\)|error:|Expected|Received|Snapshot| ms\]|^ *[0-9]+ (pass|fail)" | head -30
done
