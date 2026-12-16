"""Validate independent tracked uv projects. Run from repository root in read-only CI."""
from pathlib import Path
import subprocess
import sys


def run(*args, cwd=None):
    subprocess.run(args, cwd=cwd, check=True)


def main():
    root = Path(__file__).resolve().parents[2]
    tracked = set(
        subprocess.check_output(["git", "ls-files", "-z"], cwd=root)
        .decode("utf-8")
        .split("\0")
    )
    projects = sorted(p for p in tracked if Path(p).name == "pyproject.toml")
    if not projects:
        print("No tracked Python projects; nothing to validate.")
        return
    for manifest in projects:
        directory = Path(manifest).parent
        for required in ("uv.lock", ".python-version"):
            if (directory / required).as_posix() not in tracked:
                sys.exit(f"{manifest}: missing tracked {required}")
        project = root / directory
        print(f"Validating {directory}", flush=True)
        run("uv", "sync", "--locked", "--all-groups", cwd=project)
        for command in (
            ("ruff", "check", "."),
            ("ruff", "format", "--check", "."),
            ("pyright",),
            ("pytest",),
            ("pip-audit", "--local", "--strict"),
        ):
            run("uv", "run", "--locked", "--all-groups", *command, cwd=project)


if __name__ == "__main__":
    main()
