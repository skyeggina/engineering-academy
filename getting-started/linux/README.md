# Linux server setup

Use an Ubuntu LTS VM or an isolated Linux server, not a production host. On a laptop with Multipass installed:

```bash
multipass launch --name academy-linux --cpus 2 --memory 2G --disk 15G
multipass shell academy-linux
```

Inside the Ubuntu VM:

```bash
sudo apt update
sudo apt install -y git python3 python3-venv curl
uname -a
cat /etc/os-release
```

For remote servers use SSH keys, a non-root account and restricted inbound access. Do not expose services publicly by default. Stop the VM with `multipass stop academy-linux` when finished (from the host). Delete only when you no longer need its data.

See [existing Linux lab](../../docs/linux/labs/linux-architecture-multipass.md). Setup commands are proposed, not newly tested.

For Python-dependent labs, follow [uv setup](../python/README.md) in the environment where you run the lab.
