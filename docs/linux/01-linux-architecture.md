# Linux architecture

> **Topic 1:** Understand who does what inside a Linux server, then identify those components in an Ubuntu VM.

[Topic index](../../README.md) · [Hands-on Multipass lab](labs/linux-architecture-multipass.md)

## Illustrated Cheat Sheet

![Hand-drawn Linux architecture cheat sheet showing programs, kernel, hardware, terminal and shell, system calls, drivers, systemd, and a Multipass VM](../assets/images/linux-architecture.png)

[Open the full-size illustration](../assets/images/linux-architecture.png)

The drawings describe component responsibilities, not the chronological boot sequence. Commands and diagrams below are the editable reference.

## Learning Outcomes

After studying this topic, you should be able to:

- Explain the difference between a terminal, shell, program, and kernel.
- Follow a file-reading command across the program/kernel boundary.
- Describe the role of drivers and systemd.
- Distinguish a Linux kernel release from a distribution release.
- Inspect these components in a VM without changing its configuration.

## 1. Begin with Three Layers

**Programs request resources. The kernel manages resources. Hardware performs the work.**

```mermaid
flowchart TD
    Programs["Programs: Bash, commands, services, databases"]
    Kernel["Linux kernel: CPU time, memory, files, networking, devices"]
    Hardware["Hardware: CPU, RAM, disks, network interfaces"]
    Programs -->|"Requests through system calls"| Kernel
    Kernel -->|"Results"| Programs
    Kernel -->|"Resource control"| Hardware
    Hardware -->|"Data and device events"| Kernel
```

Imagine a shared workshop: hardware is the equipment, programs are workers, and the kernel coordinates access to shared resources. This analogy explains responsibilities; the kernel is itself software, not a person or a separate physical chip.

### Hardware

| Component | Responsibility |
| --- | --- |
| CPU | Executes instructions |
| RAM | Holds working data and instructions |
| Disk / SSD | Stores persistent data |
| NIC: Network Interface Controller | Sends and receives network traffic |

### Kernel

| Resource | What the kernel handles |
| --- | --- |
| CPU time | Schedules runnable processes and threads |
| Memory | Manages virtual memory, allocation, and protection |
| Files | Implements filesystem access and related checks |
| Networking | Handles sockets, protocol processing, interfaces, and routing |
| Devices | Coordinates access to devices, often through drivers |

### Programs and Processes

A program is software. A process is a running instance of a program, with an execution context and resources.

Examples include Bash, `cat`, an SSH server, and a database. A service is an operationally managed function, commonly implemented by one or more processes. Not every process is a managed service.

## 2. Terminal, Shell, and Command

| Term | Role | Example |
| --- | --- | --- |
| Terminal | Provides a text-session interface | A terminal window on the Mac |
| Shell | Interprets command language and supports launching programs, redirection, and pipes | Bash in Ubuntu |
| Command | An instruction interpreted by the shell; it may resolve to a builtin, function, or external program | `echo`, `cat`, `ip` |

**Terminal is the window. Shell interprets the instruction. A builtin or external program performs the task.**

Bash is a userspace program, not the kernel. Some commands, such as Bash's usual `echo`, run as shell builtins. Do not assume every command starts a separate executable.

## 3. Follow One Command

Run inside Ubuntu:

```bash
cat /etc/os-release
```

```mermaid
flowchart TD
    User["You type: cat /etc/os-release"] --> Shell["Bash resolves the command and launches cat"]
    Shell --> Program["cat requests file access and data"]
    Program --> Kernel["Kernel checks access and obtains the data"]
    Kernel -->|"Returns data"| Output["cat writes the contents to its output"]
    Output --> Terminal["Text appears in the terminal session"]
```

1. Bash interprets the command and starts the external `cat` program.
2. The program requests file operations through system calls, often via library functions.
3. The kernel checks access and obtains the data through the filesystem machinery.
4. The data may already be cached in RAM; a file read does not necessarily cause a new disk operation.
5. `cat` writes to its output using kernel facilities. In this session, the result appears in the terminal.

This is one command path, not a rule that all programs must be launched by a shell. A service manager can start services automatically.

## 4. System Calls: The Request Boundary

A system call is an interface through which a userspace program requests a kernel operation. Examples include opening or reading files, creating processes, and using sockets.

Programs also perform ordinary computation in userspace. Not every program instruction is a system call, and a program generally does not request elevated user privileges simply to make an ordinary permitted system call.

**Memory aid:** System calls are requests to the kernel, not shell commands and not separate hardware components.

## 5. Drivers: Device-Specific Knowledge

A driver knows how to interact with a particular device or device family. Many device drivers run inside the Linux kernel; some device support can involve userspace components.

```mermaid
flowchart TD
    App["Application wants to send data"] --> Network["Kernel networking functions"]
    Network --> Driver["NIC driver: device-specific interaction"]
    Driver --> NIC["Network interface hardware"]
    NIC --> Link["Network link"]
```

This is a simplified transmit path. It does not imply all networking always reaches a physical cable: loopback and virtual networking also exist.

In a VM, the guest driver can operate a virtual device. That virtual NIC still depends on the host's virtualization and networking machinery to reach external networks.

**A connected cable does not prove the driver, interface configuration, addressing, or service path works.** Also, do not route all kernel work through a device driver in your mental model: CPU scheduling and memory management are kernel responsibilities too.

## 6. systemd: Managing Services in Userspace

On a typical Ubuntu VM, systemd runs as PID 1 and acts as the system/service manager. It brings up and maintains userspace services.

```text
Bash can launch your interactive cat command.
systemd can start and supervise the SSH service.
Both run in userspace and rely on the kernel.
```

`systemctl` is a client used to inspect and control systemd-managed units. It is not the kernel or the service manager process itself.

A stopped SSH service does not prove the kernel stopped. The machine may still be running other programs, with an otherwise functioning kernel. Investigate service, network, access, OS, and power evidence as appropriate.

## 7. Linux, Ubuntu, VMs, and Containers

| Name | What it identifies |
| --- | --- |
| Linux | The kernel |
| Ubuntu / Debian / RHEL | Distributions combining a Linux kernel with utilities, packages, configuration, and other software |
| Bash | A shell |
| systemd | A userspace system/service manager used by many distributions |
| Multipass | A tool for managing Ubuntu VMs |

```text
Mac
└── Multipass-managed Ubuntu VM
    ├── Programs: Bash, cat, systemd, SSH server
    ├── Its own Linux kernel
    └── Virtual CPU, RAM, disk, and NIC
```

A VM runs its own guest kernel. Linux containers share the kernel of their Linux host environment. On macOS, Linux containers normally run through a Linux VM environment; they do not use the macOS kernel as a Linux kernel.

The server's BMC is separate from the host Linux software stack. Its management functions can remain available when the host OS is unavailable, subject to power, controller health, networking, and permissions.

## 8. Read-Only Inspection Commands

Run these inside the Ubuntu VM, not directly in the Mac shell.

| Command | What it identifies |
| --- | --- |
| `uname -r` | Running guest kernel release |
| `uname -m` | Architecture reported by the guest kernel |
| `cat /etc/os-release` | Distribution metadata |
| `ps -p 1 -o pid,comm` | The process with PID 1 |
| `ps -p "$$" -o pid,ppid,comm` | Current shell process in this interactive Bash context |
| `type cat` | How Bash resolves the command |
| `type echo` | Whether this shell resolves it as a builtin or something else |
| `head -n 5 /proc/meminfo` | Memory information exported by the kernel |
| `lsblk -o NAME,TYPE,SIZE,MOUNTPOINTS` | Block devices, partitions, and mount points |
| `ip -brief link` | Interfaces and reported link state |

`/proc` and `/sys` expose kernel and device information through virtual filesystems. They are not ordinary collections of static disk files. Some entries support configuration writes; this topic only reads information.

For the step-by-step exercise and interpretation, use the [Multipass lab](labs/linux-architecture-multipass.md).

## 9. Interview Practice

| Question | Key point |
| --- | --- |
| Is Bash the kernel? | No. It is a userspace command interpreter. |
| Is systemd part of the kernel? | No. It is a userspace system/service manager. |
| Does every command start an external program? | No. Shell builtins and functions exist. |
| Does every file read access a disk? | No. Data may be cached in memory. |
| Does SSH failure prove a kernel failure? | No. Multiple service, network, access, and system causes are possible. |
| Are kernel release and Ubuntu release the same? | No. Inspect them separately. |
| Does the VM use the Mac's kernel as its Linux kernel? | No. It runs a guest Linux kernel. |

### A 30-Second Answer

> Linux has userspace programs and a kernel that manages CPU time, memory, files, networking, and devices. Bash interprets commands and can launch programs such as cat. Programs request kernel operations through system calls. Drivers handle device-specific interactions, while systemd manages services in userspace. I inspect each layer separately rather than treating a service failure as a kernel or hardware failure.

## Final Revision

**Shell interprets. Programs request. Kernel manages. Drivers connect devices. Hardware does the work.**

Next learning topic: the server boot lifecycle, from firmware initialization through kernel startup and userspace services.

## References

- [GNU Bash reference manual](https://www.gnu.org/software/bash/manual/bash.html)
- [systemd: system and service manager](https://www.freedesktop.org/software/systemd/man/262/systemd.html)
- [Linux kernel documentation: the proc filesystem](https://docs.kernel.org/filesystems/proc.html)
- [Canonical Multipass: launch reference](https://canonical.com/multipass/docs/latest/reference/command-line-interface/launch/)
