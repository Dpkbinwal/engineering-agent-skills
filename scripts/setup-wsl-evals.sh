#!/usr/bin/env bash
# One-time setup so Bash-granting eval cases can run (they need the Linux sandbox).
#
# Run inside WSL2 Ubuntu (from Windows: `wsl -d Ubuntu`), then:
#   bash /mnt/c/Users/<you>/Desktop/Skills/engineering-agent-skills/scripts/setup-wsl-evals.sh
#
# Installs: Node.js 22 LTS (via NodeSource), Claude Code, and sandbox deps (bubblewrap, socat).
# Asks for your sudo password once. Then run `claude` once to log in.
set -euo pipefail

if ! grep -qi microsoft /proc/version 2>/dev/null && [ "$(uname -s)" != "Linux" ]; then
  echo "Run this inside WSL2 or Linux." >&2
  exit 1
fi

echo "==> Sandbox dependencies (bubblewrap, socat) and build tools"
sudo apt-get update -y
sudo apt-get install -y bubblewrap socat git curl ca-certificates

if ! command -v node >/dev/null || [ "$(node -v | cut -d. -f1 | tr -d v)" -lt 20 ]; then
  echo "==> Node.js 22 LTS"
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
node -v

echo "==> Claude Code (user-level npm prefix, no sudo)"
mkdir -p "$HOME/.npm-global"
npm config set prefix "$HOME/.npm-global"
if ! grep -q 'npm-global/bin' "$HOME/.bashrc"; then
  echo 'export PATH="$HOME/.npm-global/bin:$PATH"' >> "$HOME/.bashrc"
fi
export PATH="$HOME/.npm-global/bin:$PATH"
npm install -g @anthropic-ai/claude-code
claude --version

cat <<'EOF'

Done. Next:
  1. Run `claude` once and log in.
  2. From the repo (WSL path, e.g. /mnt/c/Users/<you>/Desktop/Skills/engineering-agent-skills):
       bash scripts/run-bash-evals.sh smoke     # Haiku, 1 run, ~$0.50: checks cases work
       bash scripts/run-bash-evals.sh gate      # default model, 3 runs, ~$15: the benchmark
EOF
