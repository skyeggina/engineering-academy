# macOS setup

1. Install Git, Python and VS Code. For package management use Homebrew if preferred.
2. Install Docker Desktop or Colima with a Docker-compatible client.
3. Install Multipass for Linux VM labs (choose native ARM64 images on Apple Silicon).
4. Verify `git --version`, `python3 --version`, `docker version`, `multipass version`.
5. Follow [Linux server](../linux/README.md) and [local Kubernetes](../kubernetes/README.md) as needed.

References: [Multipass](https://canonical.com/multipass/docs), [Docker](https://docs.docker.com/desktop/setup/install/mac-install/), [Colima](https://github.com/abiosoft/colima). Not yet executed in this repository.

For Python-dependent labs, follow [uv setup](../python/README.md) in the environment where you run the lab.
