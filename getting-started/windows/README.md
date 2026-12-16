# Windows setup

1. Install Git, VS Code and Python from trusted official installers.
2. In an elevated PowerShell terminal run `wsl --install -d Ubuntu` if WSL is not installed. Restart if prompted.
3. Open Ubuntu and configure your Linux user.
4. Install Docker Desktop with WSL2 integration, subject to its license, or another compatible runtime.
5. Verify with `git --version`, `python3 --version`, `docker version` and `wsl -l -v` (last command in PowerShell).
6. Follow [local Kubernetes](../kubernetes/README.md) as needed.

References: [WSL](https://learn.microsoft.com/windows/wsl/install), [Docker](https://docs.docker.com/desktop/setup/install/windows-install/). This guide has not been executed in this repository.

For Python-dependent labs, follow [uv setup](../python/README.md) in the environment where you run the lab.
