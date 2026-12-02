# Linux boot lifecycle

> **Topic 2:** Follow the startup handoff from firmware to running services, and use evidence to locate the stage where a boot failed.

[Topic index](../../README.md) · [Previous: Linux architecture](01-linux-architecture.md) · [Hands-on boot inspection lab](labs/linux-boot-lifecycle-multipass.md)

## Illustrated Cheat Sheet

![Illustrated Linux boot lifecycle showing firmware, bootloader, kernel, initramfs, main root filesystem, systemd and services, with observations from the Ubuntu lab](../assets/images/linux-boot-lifecycle.png)

[Open the full-size illustration](../assets/images/linux-boot-lifecycle.png)

The illustration shows a common conceptual Ubuntu path. Exact loaders and image packaging vary. Its read-only/read-write panel compares mount states: the transition to read-write can occur during systemd startup, not necessarily before systemd begins running.

## Learning Outcomes

- Explain the role of firmware, a bootloader, the kernel, and initramfs.
- Distinguish early userspace from the installed system.
- Identify kernel and initial filesystem images in `/boot`.
- Interpret kernel startup parameters separately from current runtime state.
- Read boot timing and failed-unit output without overstating system health.
- Select evidence appropriate to the stage where startup stopped.

## 1. Remember the Handoff

**Find a boot source -> load Linux -> reach the main root -> start services.**

```mermaid
flowchart TD
    Power["Power-on: physical server or VM"] --> Firmware["Firmware: initialize platform and select boot entry"]
    Firmware --> Loader["Bootloader: load kernel and initial filesystem image"]
    Loader --> Kernel["Kernel: initialize core functions"]
    Kernel --> Early["Initramfs: early userspace prepares the main root"]
    Early --> Root["Switch to the installed root filesystem"]
    Root --> Manager["Main system manager: systemd on this Ubuntu VM"]
    Manager --> Services["Mounts, networking, SSH, applications"]
```

This is a learning model, not a universal requirement for a separate executable at every stage. Some systems use direct EFI loading or unified images. Early userspace may itself use systemd or other initialization tools. Service startup also has dependencies and parallel work rather than a single serial list.

## 2. Firmware: Find the Starting Point

Firmware runs before the installed OS. On a physical server, it initializes the platform, performs hardware checks, and selects a configured boot entry. Modern platforms commonly use UEFI; others use legacy BIOS.

Possible boot sources include a local disk, network boot, and installation or recovery media. On a VM, these are guest firmware and virtual-device operations, not the Mac's own boot sequence.

In the completed lab, `/sys/firmware/efi` existed and contained EFI-related entries. This provides evidence that the guest used EFI/UEFI boot.

**Remember:** Firmware finds where startup should continue; it is not the Linux kernel.

## 3. Bootloader: Load the Boot Images

A loader such as GRUB can select a kernel, place the kernel and initial filesystem image in memory, supply startup parameters, and transfer execution to the kernel.

Typical Ubuntu files:

```text
/boot/
├── vmlinuz-6.8.0-151-generic
├── initrd.img-6.8.0-151-generic
├── config-6.8.0-151-generic
├── System.map-6.8.0-151-generic
└── grub/
```

| File or directory | Purpose |
| --- | --- |
| `vmlinuz-<version>` | Kernel image |
| `initrd.img-<version>` | Initial filesystem image; modern Ubuntu uses an initramfs-based early environment despite the filename |
| `config-<version>` | Build-time kernel configuration |
| `System.map-<version>` | Kernel symbol information used for debugging and related tooling |
| `grub/` | GRUB-related configuration and files |

Presence of loader files is supporting evidence, not a complete trace of the loader that executed.

### Symbolic Links and Older Kernels

The learner's output included:

```text
vmlinuz       -> vmlinuz-6.8.0-151-generic
initrd.img    -> initrd.img-6.8.0-151-generic
vmlinuz.old   -> vmlinuz-6.8.0-147-generic
initrd.img.old -> initrd.img-6.8.0-147-generic
```

A symbolic link points to another path; it is not another copy of the image. Older installed kernels can support recovery if an appropriate boot entry and working image pair are available. Their presence does not guarantee automatic rollback. Do not remove or alter boot images as part of this introductory lab.

## 4. Kernel: Start Managing the Machine

The kernel initializes core CPU, memory, device, filesystem, and networking functions. Available built-in drivers and loadable modules support the devices required as startup continues.

A console line identifying the Linux version proves that execution reached the kernel. It does not prove that the main root was mounted or services started successfully.

`uname -r` identifies the running kernel. A file in `/boot` only identifies an installed image; it does not prove that image is currently executing. In this lab, the running version matched the `151` image.

## 5. Initramfs: Reach the Main Root

Initramfs provides a small initial filesystem and early userspace tools in RAM. These can discover storage, load needed modules, prepare logical volumes, unlock encrypted storage, and locate and mount the main root filesystem as configured.

```text
Kernel starts
     ↓
Initial filesystem in RAM
     ↓
Early userspace prepares the main root
     ↓
Switch to the installed system
```

Not every system needs all those preparation steps. The concept is that the installed system may not yet be directly accessible when the kernel starts.

The early initialization program runs as PID 1 and hands over to the main system's initialization program. This is not two concurrent processes competing for PID 1. The exact implementation varies.

**Remember:** Initramfs is the temporary toolkit used to reach the main installed system, not the complete installed OS.

## 6. Main Root and systemd

The main root filesystem is mounted at `/`. In the learner's VM, it was `/dev/sda1`, using ext4. It provides the installed system's directory tree, including paths such as `/etc`, `/usr`, and `/var`.

On this Ubuntu VM, the installed system's systemd runs as PID 1 and manages further mounts and services. Some startup work can happen in parallel. A network interface, an SSH service, and an application can each have separate readiness conditions.

### Boot Request Versus Runtime State

The kernel command line contained `ro`, requesting an initially read-only root. Later inspection showed:

```text
/dev/sda1 ext4 rw,relatime,discard,errors=remount-ro,commit=30
```

| Item | Interpretation |
| --- | --- |
| `/dev/sda1` | Current root's backing device in this VM |
| `ext4` | Filesystem type |
| `rw` | Currently mounted read-write |
| `errors=remount-ro` | Configured ext4 response to filesystem errors; it is not evidence that an error occurred |

Startup commonly remounts root read-write. The current mount state must be inspected rather than inferred from an earlier boot parameter. The read-write transition can be managed during systemd startup.

## 7. Interpret the Kernel Command Line

The learner inspected a command line with this structure; the VM-specific UUID is omitted:

```text
BOOT_IMAGE=/vmlinuz-6.8.0-151-generic root=UUID=<filesystem-uuid> ro console=tty1 console=ttyAMA0
```

This is an illustration of output, not a command to execute.

| Parameter | Meaning |
| --- | --- |
| `BOOT_IMAGE=...` | Loader-supplied information naming the selected image |
| `root=UUID=...` | Identifies the intended main root filesystem by its filesystem UUID |
| `ro` | Requests an initially read-only root |
| `console=tty1` | Configures a virtual-terminal console |
| `console=ttyAMA0` | Configures an ARM serial console |

The loader can use paths relative to its boot filesystem, so an image path here need not be written exactly as the running OS's `/boot/...` path.

## 8. Timing, Targets, and Health

The learner's output was:

```text
Startup finished in 1.636s (kernel) + 3.652s (userspace) = 5.289s
graphical.target reached after 3.480s in userspace.
```

- These are systemd's reported startup measurements for this boot, not proof that all applications finished initialization.
- No separate firmware, loader, or initramfs time was reported. Missing timing fields do not prove those stages were skipped.
- A target groups units and acts as a synchronization point. Reaching `graphical.target` does not by itself establish that a desktop GUI is installed or usable.
- Independently rounded timing fields can differ slightly from a rounded total.

The final failed-unit check reported:

```text
0 loaded units listed.
```

This means no units were listed in the failed state at inspection time. It does not mean every expected application exists, is enabled, is serving requests, or has never encountered an error.

**Remember:** Boot progress, unit state, and application readiness are different kinds of evidence.

## 9. Match the Failure to the Evidence

| Where startup appears to stop | Initial evidence to seek |
| --- | --- |
| No useful firmware output | Power state, hardware health, physical or management console |
| Firmware cannot select a working boot path | Boot entries/order, device visibility, configured local or network path |
| Loader error | Loader messages, image availability, configuration and required image pair |
| Kernel panic or early device problem | Kernel console output, kernel parameters, device/driver context |
| Early userspace cannot reach root | Root identifier, storage discovery, required setup and filesystem evidence |
| Main system enters emergency mode | Console, failed dependencies/mounts, unit and journal evidence |
| System starts but SSH is unavailable | Service/socket configuration, listening ports, networking and access policy |

These are investigation starting points, not one-to-one root-cause mappings. A failed stage can depend on something configured earlier.

The journal begins with available operating-system evidence; it is not guaranteed to contain every preceding firmware or loader message. For pre-OS failures, an approved console path is often essential. Do not reboot or change boot settings before collecting evidence and checking the applicable procedure.

## 10. Read-Only Commands to Remember

| Command | Question answered |
| --- | --- |
| `ls /sys/firmware/efi` | Does the guest expose EFI-related state? |
| `ls -lh /boot` | Which boot images and supporting files are installed? |
| `uname -r` | Which kernel is running? |
| `cat /proc/cmdline` | What parameters did this kernel receive? |
| `findmnt -no SOURCE,FSTYPE,OPTIONS /` | What backs root, and what is its current mount state? |
| `ps -p 1 -o pid,comm` | Which process is PID 1? |
| `systemd-analyze time` | What startup timing is reported? |
| `systemctl --failed --no-pager` | Which units are currently in the failed state? |
| `journalctl -k -b -n 30 --no-pager` | What are the latest available kernel messages from this boot? |

For reproduction steps and recorded results, use the [boot inspection lab](labs/linux-boot-lifecycle-multipass.md).

## Interview Practice

**Explain the boot process in 30 seconds:**

> Firmware initializes the platform and selects a boot path. In a common Ubuntu setup, a bootloader loads the kernel and initramfs. The kernel starts core functions, and early userspace prepares the main root filesystem. Startup switches to the installed system, where systemd manages mounts and services. I locate a failure by finding the last successful handoff and collecting evidence from the corresponding console, storage, kernel, or service layer.

**Scenario:** The machine reaches an initramfs recovery shell but cannot find root. Investigate root identification and storage preparation; do not begin by restarting the SSH service, which belongs to a later stage.

**Scenario:** `ro` appears in `/proc/cmdline`, but `findmnt` shows `rw`. These report an initial request and current state, respectively; they are not contradictory.

**Scenario:** `errors=remount-ro` appears in mount options. This is a policy. Inspect the actual mount state and error evidence before diagnosing a filesystem failure.

## Final Revision

**Firmware finds. Loader loads. Kernel initializes. Initramfs prepares root. systemd manages services.**

Next learning topic: server network interfaces, followed by IP addressing.

## References

- [systemd: boot sequence overview](https://www.freedesktop.org/software/systemd/man/latest/bootup.html)
- [GNU GRUB manual](https://www.gnu.org/software/grub/manual/grub/grub.html)
- [Linux kernel: rootfs and initramfs](https://docs.kernel.org/filesystems/ramfs-rootfs-initramfs.html)
- [Linux kernel: startup parameters](https://docs.kernel.org/admin-guide/kernel-parameters.html)
- [systemd: startup timing and analysis](https://www.freedesktop.org/software/systemd/man/latest/systemd-analyze.html)
- [systemd: special units and targets](https://www.freedesktop.org/software/systemd/man/latest/systemd.special.html)
