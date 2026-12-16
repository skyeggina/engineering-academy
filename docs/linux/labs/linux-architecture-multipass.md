# Lab: Inspect Linux Architecture with Multipass

[Back to Linux architecture](../01-linux-architecture.md) · [Foundations course](../../../courses/01-foundations/README.md)

**Time:** Approximately 10-15 minutes.

**Goal:** Identify the distribution, kernel, shell, service manager, virtual hardware, and NIC driver in an Ubuntu VM.

**Scope:** Read-only observation. No packages are installed, services stopped, network settings changed, or files edited.

## Prerequisites and cost

Use an existing isolated Ubuntu Multipass VM. See [macOS setup](../../../getting-started/macos/README.md) and [Linux setup](../../../getting-started/linux/README.md). No paid cloud resources are needed. Recorded observations are from the original learner environment; this review does not rerun the lab.

## 1. Enter the Correct Environment

On the Mac:

```bash
multipass list
multipass shell linux-vm
```

Use the name reported by `multipass list` if your VM has a different name. All remaining exercise commands run inside the Ubuntu VM. The validated environment already had a running VM named `linux-vm`; no new VM was created for validation.

For every step: predict what the command shows, run it, then explain which architecture layer the result belongs to.

## 2. Separate Kernel from Distribution

```bash
uname -r
uname -m
cat /etc/os-release
```

- `uname -r`: guest kernel release.
- `uname -m`: guest architecture, such as `aarch64` or `x86_64`.
- `/etc/os-release`: distribution metadata, including Ubuntu version.

**Checkpoint:** Which result tells you Ubuntu's release, and which tells you the kernel release?

<details>
<summary>Answer</summary>

`/etc/os-release` identifies the distribution release. `uname -r` identifies the running kernel release. They describe different parts of the system.

</details>

## 3. Identify the Service Manager and Shell

```bash
ps -p 1 -o pid,comm
ps -p "$$" -o pid,ppid,comm
```

On this Ubuntu VM, PID 1 is `systemd`. In an interactive Bash session, the second command shows the shell's PID, parent PID, and command name. These IDs can change between sessions.

**Checkpoint:** Is either process the kernel?

<details>
<summary>Answer</summary>

No. Both systemd and Bash are userspace programs. The kernel is not another ordinary userspace process identified by this command.

</details>

## 4. Distinguish an External Command from a Builtin

```bash
type cat
type echo
cat /etc/os-release
```

In the validated Bash environment, `cat` resolved to `/usr/bin/cat` and `echo` was a shell builtin. Bash may report a cached command path as "hashed". Local functions or configuration can change command resolution.

Explain this sequence aloud:

**Bash launches cat -> cat requests file data -> kernel checks and reads -> cat writes the result.**

**Checkpoint:** Does every command require a separate external executable?

<details>
<summary>Answer</summary>

No. A shell builtin can execute inside the shell. The external `cat` example illustrates one command path, not every command's implementation.

</details>

## 5. Observe Memory and Storage

```bash
head -n 5 /proc/meminfo
free -h
lsblk -o NAME,TYPE,SIZE,MOUNTPOINTS
```

- `/proc/meminfo` exports memory information from the kernel.
- `free` presents memory statistics in a more readable form.
- `lsblk` displays block devices and partitions; the partition mounted at `/` contains the root filesystem.

These are the guest's view of virtualized resources, not a complete inventory of the Mac's physical hardware. Memory values change as the VM runs. "Available" memory and "free" memory are different measures; cached memory can often be reclaimed.

## 6. Find the Network Interface and Its Driver

```bash
ip -brief link
```

Identify the non-loopback interface. `lo` is loopback. In the validated VM, the other interface was `eth0`.

For an interface named `eth0`:

```bash
ls -l /sys/class/net/eth0/device/driver
```

Substitute your interface name if it differs. This path is useful when a device-backed interface exposes a driver link; not every virtual interface has that path.

In the validated VM, the link identified `virtio_net`, a driver for a virtual network device.

**Checkpoint:** Why do we see a virtual NIC driver rather than the Mac's physical NIC driver?

<details>
<summary>Answer</summary>

The Ubuntu guest interacts with a virtual device presented by the virtualization environment. The Mac and virtualization layer handle the underlying physical connectivity.

</details>

## 7. Observe a Service without Changing It

```bash
systemctl is-active ssh
```

In the validated VM, the result was `active`. Other images or configurations may use different units or socket activation, or may not have an SSH server installed. A result of `inactive` or `unknown` does not prove the kernel stopped and may produce a nonzero exit status.

This check reports unit state; it does not by itself prove a successful end-to-end SSH connection. We deliberately do not stop the service during this introductory exercise.

## 8. Exit to the Mac

```bash
exit
```

This closes your shell session. It does not shut down the VM or stop its kernel.

## Verified Observation Summary

The exercise commands were validated against an existing running Multipass VM. Selected observations are recorded below; they are a snapshot, not required values for every learner.

| Observation | Validated result | Meaning |
| --- | --- | --- |
| Distribution family/release | Ubuntu 24.04 LTS | Guest operating-system distribution |
| Kernel release | `6.8.0-151-generic` | Guest Linux kernel |
| Architecture | `aarch64` | ARM64 guest architecture |
| PID 1 | `systemd` | Userspace system/service manager |
| Inspection shell | `bash` | Userspace command interpreter |
| `cat` resolution | `/usr/bin/cat` | External executable |
| `echo` resolution | Shell builtin | No separate executable required for this resolution |
| Non-loopback interface | `eth0` | Guest network interface |
| NIC driver | `virtio_net` | Virtual network device driver |
| SSH service check | `active` | Unit reported active at inspection time |

No configuration changes were made by the exercise. Validation confirms that the commands work in this environment; completing the explanation checkpoints is the learner's practice.

## Completion Checklist

- [ ] Explain kernel release versus distribution release.
- [ ] Identify the shell and PID 1.
- [ ] Explain a shell builtin versus an external program.
- [ ] Describe how cat obtains file data.
- [ ] Identify the VM's NIC driver.
- [ ] Explain why a stopped service does not establish a stopped kernel.

**Recall:** Shell interprets. Programs request. Kernel manages. Drivers connect devices. Hardware does the work.


## Cleanup and continue

Run `exit` to return to the host if still in the guest. No configuration changes need to be reverted. Keep the VM if you will reuse it; stopping or deleting it is not part of this read-only exercise.

[Review lesson](../01-linux-architecture.md) · [Continue learning](../02-linux-boot-lifecycle.md)
