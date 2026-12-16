# Python development with uv

Use [Astral uv](https://docs.astral.sh/uv/) for independent Python projects in Engineering Academy. Install it only when a course needs Python. This guide is proposed; commands have not been executed across all supported operating systems.

## Install

- macOS: `brew install uv` if Homebrew is already installed.
- Windows: `winget install --id astral-sh.uv -e` in PowerShell; if using WSL2, install uv inside Ubuntu instead.
- Linux / WSL2: follow the [official installation guide](https://docs.astral.sh/uv/getting-started/installation/). Review downloaded installers before running them; do not run as root.

Verify `uv --version`. The initial teaching default is Python 3.12; follow the specific lab's supported version.

## Start a new project

```bash
uv init --python 3.12
uv python pin 3.12
uv add --dev ruff pytest pyright pip-audit
uv lock
uv sync --locked --all-groups
```

Add only actual runtime dependencies with `uv add PACKAGE`. Commit pyproject.toml, uv.lock and .python-version. Keep .venv/, __pycache__/, .pytest_cache/, .ruff_cache/ and secrets out of Git. Use isolated projects instead of one enormous environment. Do not commit dummy manifests for planned labs.

## Work on an existing project

```bash
uv sync --locked --all-groups
uv run --locked ruff check .
uv run --locked ruff format --check .
uv run --locked pyright
uv run --locked pytest
uv run --locked pip-audit --local --strict
```

Lockfile updates are intentional reviewed changes, not CI side effects. Configure Pyright and Ruff in the manifest as appropriate. Include meaningful tests; do not hide failures or collect no tests. Each project must register its real directory in [Dependabot configuration](../../.github/dependabot.yml) and follow the [dependency policy](../../.github/dependency-policy.md). Python updates require review; npm continues to manage the website.

For existing standalone standard-library scripts, Python alone is sufficient. For examples that need paid cloud or external model APIs, use mocks in automated tests and document optional manual exercises.
