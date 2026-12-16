# Lab: Inspect the Linux Boot Lifecycle with Multipass

[Back to boot lifecycle notes](../02-linux-boot-lifecycle.md) · [Foundations course](../../../courses/01-foundations/README.md)

**Time:** Approximately 10-15 minutes.

**Goal:** Map firmware evidence, installed boot images, kernel parameters, root-mount state, and service startup to the boot lifecycle.

**Safety:** All inspection commands below are read-only. The completed exercise did not require a reboot, package changes, bootloader edits, filesystem changes, or service restarts.

**Evidence:** The observation summary records terminal output supplied by the learner from the existing Ubuntu Multipass VM. This publication does not claim that a fresh boot was performed or that every boot stage was independently traced.

## Prerequisites and cost

Use an existing isolated Ubuntu Multipass VM. See [macOS setup](../../../getting-started/macos/README.md) and [Linux setup](../../../getting-started/linux/README.md). No paid cloud resources are needed. Recorded observations are from the original learner environment; this review does not rerun the lab.

## 1. Enter the VM

On the Mac:

```bash
multipass list
multipass shell linux-vm
```

Use the actual instance name if different. Run the following commands inside Ubuntu, not in the Mac shell.

## 2. Inspect Firmware Evidence

```bash
ls /sys/firmware/efi
```

The learner observed:

```text
efivars  fw_platform_size  mok-variables  systab
```

This supports an EFI/UEFI guest boot. Absence of this directory in another environment needs interpretation; it should not automatically be treated as a hardware failure.

## 3. Inspect Installed Boot Files

```bash
ls -lh /boot
uname -r
```

Find the versioned `vmlinuz` and `initrd.img` files, their symbolic links, and any loader files. Compare installed images with the running version.

The learner's VM had `6.8.0-147-generic` and `6.8.0-151-generic` image pairs. The running kernel was `6.8.0-151-generic`, matching the version selected by the unversioned image links in this snapshot.

**Checkpoint:** Does an older kernel file prove it is currently running?

<details>
<summary>Answer</summary>

No. It proves the file is installed. `uname -r` reports the running kernel. Old images may support recovery when correctly configured but do not guarantee rollback.

</details>

## 4. Inspect Startup Parameters

```bash
cat /proc/cmdline
```

Identify the selected image information, `root=UUID=...`, `ro`, and the configured consoles. Do not edit any boot configuration.

The learner's command line named the `151` image and included `ro`, `console=tty1`, and `console=ttyAMA0`. The VM-specific UUID is intentionally not reproduced here.

**Checkpoint:** Does `ro` prove that root is read-only right now?

<details>
<summary>Answer</summary>

No. It describes a startup request. Inspect the current mount state separately. Startup can remount root read-write.

</details>

## 5. Inspect Reported Timing

```bash
systemd-analyze time
```

Recorded output:

```text
Startup finished in 1.636s (kernel) + 3.652s (userspace) = 5.289s
graphical.target reached after 3.480s in userspace.
```

Available timing fields depend on the environment and instrumentation. This output does not separately report firmware, loader, or initramfs timing. It does not establish that those stages were skipped or that every application was ready after 5.289 seconds.

**Checkpoint:** Does reaching `graphical.target` prove that a desktop GUI is installed and usable?

<details>
<summary>Answer</summary>

No. A target is a unit grouping/synchronization point. Inspect the actual display services and application behavior if GUI readiness matters.

</details>

## 6. Inspect Current Root and Failed Units

```bash
findmnt -no SOURCE,FSTYPE,OPTIONS /
systemctl --failed --no-pager
```

The learner observed:

```text
/dev/sda1 ext4 rw,relatime,discard,errors=remount-ro,commit=30
```

The failed-unit listing contained no entries and reported:

```text
0 loaded units listed.
```

Interpretation:

- `/dev/sda1` backed the main root filesystem.
- The filesystem type was ext4.
- Root was currently read-write (`rw`).
- `errors=remount-ro` was a configured error-handling policy, not a reported error event.
- No units were listed in the failed state at inspection time.

**Checkpoint:** Can every application be assumed healthy from an empty failed-unit list?

<details>
<summary>Answer</summary>

No. Expected services may be absent or inactive, and a running application can still fail its functional checks. Unit state and application readiness are separate evidence.

</details>

## Observed Results

| Stage / check | Learner-provided evidence | Conclusion supported |
| --- | --- | --- |
| Firmware | Populated `/sys/firmware/efi` | Guest exposed EFI/UEFI boot state |
| Boot files | Kernel/initramfs pairs for versions `147` and `151` | Both image pairs were installed |
| Running kernel | `6.8.0-151-generic` | Version `151` was executing |
| Startup parameters | Root UUID, `ro`, two consoles | Kernel received those boot parameters |
| Root mount | `/dev/sda1`, ext4, `rw` | Main root was mounted read-write |
| Startup timing | Reported total `5.289s` | systemd reported that measured startup interval |
| Failed units | Empty failed-unit listing | No units were listed as failed at that moment |

These are a snapshot of one running VM, not universal expected values. The exercise observes a completed boot; it does not test recovery from a deliberately broken boot.

## Completion Review

The command-inspection portion was completed by the learner. Use these explanation checks to reinforce recall:

- [ ] Explain firmware versus bootloader versus kernel.
- [ ] Identify the kernel and initramfs files.
- [ ] Explain why early userspace may be needed to reach root.
- [ ] Distinguish installed kernels from the running kernel.
- [ ] Explain boot-time `ro` versus current `rw`.
- [ ] Explain the limits of timing and failed-unit output.

**Recall:** Find a boot source -> load Linux -> reach root -> start services.


## Cleanup and continue

Run `exit` to return to the host if still in the guest. No configuration changes need to be reverted. Keep the VM if you will reuse it; stopping or deleting it is not part of this read-only exercise.

[Review lesson](../02-linux-boot-lifecycle.md) · [Continue learning](../../foundations/data-center-hardware-and-networking.md#4-connecting-racks)
