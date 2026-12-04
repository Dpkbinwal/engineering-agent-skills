#!/usr/bin/env bash
# Run the eval cases that need Bash (verification, debugging, minimal-diff).
# Must run in WSL2/Linux: Bash grants need the OS sandbox (none on native Windows).
#
#   bash scripts/run-bash-evals.sh smoke   # Haiku, 1 run: checks cases and graders work (~$0.50)
#   bash scripts/run-bash-evals.sh check   # Sonnet, 1 run: directional signal (~$2)
#   bash scripts/run-bash-evals.sh gate    # default model, 3 runs: benchmark numbers (~$15)
set -euo pipefail
cd "$(dirname "$0")/.."

MODE="${1:-smoke}"
TAGS=(verification-before-completion systematic-debugging minimal-diff-implementation)
TOOLS=(Edit Write "Bash(npm test*)" "Bash(npm run test*)" "Bash(node *)" "Bash(git diff*)" "Bash(git status*)" "Bash(git log*)")
mkdir -p results

case "$MODE" in
  smoke) ARGS=(--model haiku --runs 1 --max-cost-usd 2) ;;
  check) ARGS=(--model sonnet --runs 1 --max-cost-usd 4) ;;
  gate)  ARGS=(--runs 3 --max-cost-usd 20) ;;
  *) echo "usage: $0 smoke|check|gate" >&2; exit 2 ;;
esac

OUT="results/bash-$MODE-$(date +%Y%m%d-%H%M).json"
claude plugin eval . --tag "${TAGS[@]}" "${ARGS[@]}" -j 4 \
  --scaffold --trust-plugin --no-publish \
  --allow-tools "${TOOLS[@]}" \
  --json "$OUT"

echo "Results: $OUT"
echo "Summarise: python3 evals/harness/report.py results/gate-*.json $OUT --label \"<label>\""
