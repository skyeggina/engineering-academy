# Data Center, hardware and networking

> **Purpose:** Understand where a server lives, how it is connected, how an engineer accesses it remotely, and how inventory supports troubleshooting.
>
> **Scope:** Foundational SRE and bare-metal infrastructure concepts. All names, addresses, locations, and connections below are fictional examples, not a client's architecture.

[Foundations course](../../courses/01-foundations/README.md) · [Next: Linux architecture](../linux/01-linux-architecture.md)

## Illustrated Cheat Sheet

![Review location hierarchy, networking and power responsibilities, access and inventory, then investigation.](diagrams/hardware-revision.svg)

[Open full-size SVG](diagrams/hardware-revision.svg) · [Editable Draw.io source](diagrams/hardware-revision.drawio)

[Original detailed illustration (PNG)](../assets/images/data-center-hardware-and-networking.png)

The illustration is a schematic learning aid. Port placement, equipment appearance, and cable routing are simplified; use the explanations below for the distinctions that matter.

## Learning Outcomes

- Identify the physical location and components of a rack-mounted server.
- Distinguish host networking, BMC management and power connections.
- Explain leaf–spine connectivity and authorized remote access.
- Use inventory and operational evidence to guide troubleshooting.

## Contents

- [1. The Physical Address](#1-the-physical-address)
- [2. Inside the Rack](#2-inside-the-rack)
- [3. One Server, Different Connections](#3-one-server-different-connections)
- [4. Connecting Racks](#4-connecting-racks)
- [5. Access from the Office](#5-access-from-the-office)
- [6. Inventory and Operational Tools](#6-inventory-and-operational-tools)
- [7. A Remote Investigation](#7-a-remote-investigation)
- [8. Interview Practice](#8-interview-practice)
- [9. Final Revision](#9-final-revision)
- [References](#references)

## 1. The Physical Address

A physical location identifies where a technician should go. A logical grouping identifies which system the machine belongs to.

```text
Site: DC-01
└── Hall A
    └── Row C
        └── Rack R12
            └── U19-U20, front
                └── Server srv-01
                    └── Component / slot / port
```

| Term | Meaning | Memory aid |
| --- | --- | --- |
| Datacenter / site | A facility containing IT equipment with power, cooling, connectivity, and physical security | The facility |
| Hall | A room or equipment area within the facility | The room |
| Row | A physical line of racks | The aisle address |
| Rack | The frame or cabinet holding equipment | The equipment cabinet |
| Rack unit: U / RU | A vertical measurement; 1U is 1.75 inches | Equipment height |
| Server | A physical computer | The machine |
| Node | A machine or computing instance described as part of a larger system | Its role in a system |
| Cluster | A logical group of computing resources working together | The team of machines |

Common rack heights include 42U and 48U; actual sizes vary. A 2U machine occupies two rack units. Rack numbering conventions and front/rear mounting must be checked in the site's documentation.

**Do not equate a rack with a cluster.** A cluster can span multiple racks. A Kubernetes Pod is also different from a datacenter or accelerator pod: terminology depends on context.

## 2. Inside the Rack

![Simplified front elevation of an equipment rack, with top-of-rack switches, management switch, patch panel, rack-mounted servers, blanking panels, and side-mounted PDUs. Rack units count upward from the bottom.](diagrams/rack-elevation.svg)

[Open full-size SVG](diagrams/rack-elevation.svg) · [Editable Draw.io source](diagrams/rack-elevation.drawio)

| Component | Role |
| --- | --- |
| Server | Provides CPU, memory, storage, network interfaces, and possibly accelerators |
| ToR: Top-of-Rack switch | Connects server network interfaces into the network fabric |
| Management switch | Connects management endpoints such as BMCs in a dedicated-management example |
| PDU: Power Distribution Unit | Distributes electrical power to rack equipment |
| PSU: Power Supply Unit | Converts incoming electrical power for a device |
| Patch panel | Provides organized cable termination or cross-connection points |
| Transceiver | Provides the interface between equipment and a transmission medium; optical transceivers convert electrical and optical signals |
| Cable managers / blanking panels | Help organize cabling and manage airflow |

ToR is a common deployment description, not a requirement that a switch be physically installed in the highest rack position. A passive patch panel does not switch packets.

Facility systems support the rack: electrical distribution, potentially UPS and generator systems, cooling, and physical security. Cooling may be air-based, liquid-based, or a combination.

## 3. One Server, Different Connections

Keep **host networking**, **hardware management**, and **electrical power** separate in your mental model.

![Host interfaces connect to two ToR switches; the BMC connects to the management switch and manages the host; dual PSUs connect to separate PDUs.](diagrams/server-connections.svg)

[Open full-size SVG](diagrams/server-connections.svg) · [Editable Draw.io source](diagrams/server-connections.drawio)

This example uses dedicated BMC cabling and dual host connections. Other designs can share physical ports or use different redundancy arrangements.

### Host Networking

A NIC is a Network Interface Controller. Host interfaces can carry provisioning downloads, SSH sessions, application traffic, Kubernetes networking, or storage traffic.

Networks can be logically separated using VLANs and other mechanisms. Provisioning does not always have a separate physical cable. One interface can also have multiple addresses.

### BMC and Out-of-Band Management

A Baseboard Management Controller is a small management computer associated with the server hardware. Vendor implementations include Dell iDRAC and HPE iLO.

Depending on the platform and permissions, it provides:

- Power state and remote power controls.
- Hardware sensors and event logs.
- Remote graphical or serial console access.
- Firmware and boot information.

The BMC can remain accessible when the host OS is unavailable or the host is powered off, provided necessary standby power, controller health, and network connectivity remain available. Out-of-band access is independent of the host OS; it does not necessarily mean a completely independent physical network.

| Host OS access | BMC access |
| --- | --- |
| Inspect Linux services, processes, files, and logs | Inspect power, hardware events, sensors, and console output |
| Requires the relevant host software and access path to work | Does not require the host OS to be running |
| Common interface: SSH terminal | Common interfaces: management web UI, console, approved APIs |

Redfish is a management API standard. IPMI is another management interface/protocol. They are not names for the inventory system or the host OS.

### Electrical Power

```text
Server PSU 1 -> PDU A -> upstream supply A
Server PSU 2 -> PDU B -> upstream supply B
```

Two properly designed independent paths can provide redundancy. Two plugs alone do not prove end-to-end independence or sufficient capacity after a failure.

**Memory aid:** NIC carries data; BMC manages hardware; PSU receives power; PDU distributes power.

## 4. Connecting Racks

A common datacenter network uses a two-tier leaf-spine fabric. **Leaf and spine describe architectural roles, not separate equipment categories.** In a modern routed Ethernet fabric, both are typically Layer 3 switches.

| Device | Typical equipment | Responsibility |
| --- | --- | --- |
| Leaf | L3 switch in a routed fabric; endpoint access can also use L2 switching | Connects servers and uplinks to every spine |
| Spine | High-speed L3 switch | Interconnects leaves and forwards traffic across the fabric |
| Border | Border router or border leaf switch | Connects the fabric with external networks |
| Management switch | Ethernet switch (L2 or L3 as required) | Connects out-of-band management endpoints |

L2 switching forwards Ethernet frames within a Layer 2 domain; L3 routing forwards IP packets between networks. An L3 switch can perform both. The illustration uses a representative dedicated border router; actual fabrics may attach external networks through border leaves instead. The shown links do not prescribe a particular routing protocol, vendor or physical equipment model.

![Both L3 leaf switches connect to both L3 spine switches. Each rack connects to its leaf. A representative border router provides external connectivity.](diagrams/leaf-spine-fabric.svg)

[Open full-size SVG](diagrams/leaf-spine-fabric.svg) · [Editable Draw.io source](diagrams/leaf-spine-fabric.drawio)

In this illustrative two-tier topology, each leaf connects to each spine. Actual fabrics can have more tiers, different redundancy, and separate management or storage networks.

An example cross-rack path is:

**Source server -> source leaf -> spine -> destination leaf -> destination server.**

Servers may connect to one or multiple leaf switches, depending on design. The management network is not shown here and need not follow the same physical path.

Accelerator systems may additionally use specialized interconnects. TPU ICI/OCS and NVIDIA GPU fabrics require platform-specific explanations; do not assume they are the same as this Ethernet example.

## 5. Access from the Office

The engineer reaches protected systems through the organization's approved access architecture. VPNs, bastions, and identity-aware proxies are alternatives or combinations, not a mandatory chain.

![Engineer reaches an approved gateway authenticated by SSO and MFA. Gateway provides access to host SSH, BMC, Kubernetes API and operational tools; API leads to cluster resources.](diagrams/remote-access.svg)

[Open full-size SVG](diagrams/remote-access.svg) · [Editable Draw.io source](diagrams/remote-access.drawio)

SSO means Single Sign-On. MFA means Multi-Factor Authentication. Authentication establishes identity; authorization determines which resources and actions that identity may access.

Teleport is relevant to the target role: it provides controlled access to protected resources through its services. Exact routing, authentication, session recording, and permissions depend on deployment.

| Task | Access target | Evidence available |
| --- | --- | --- |
| Inspect Linux service failures | Host OS | Service state and system logs |
| Watch firmware initialization or installation | BMC remote console | POST, boot, or installer output |
| Inspect a Kubernetes workload | Kubernetes API | Objects, events, status, and logs |
| Locate a physical component | Inventory / DCIM | Identity, rack position, components, cable endpoints |
| Inspect a failed turn-up step | Workflow system | Execution history, attempts, timing, and errors |

`kubectl` normally communicates with the Kubernetes API; it does not SSH into every server. A host SSH failure alone does not prove a hardware failure.

## 6. Inventory and Operational Tools

### Different Tools Answer Different Questions

| Question | Tool category | Example |
| --- | --- | --- |
| Where is this device and what connects to it? | DCIM / physical inventory | NetBox |
| Which addresses, prefixes, and VLANs are assigned? | IPAM | NetBox |
| Who owns this asset and which service depends on it? | Asset management / CMDB | An enterprise CMDB |
| How can I access it? | Access management | Teleport or an approved bastion |
| Which operation failed? | Workflow orchestration | Temporal |
| What is happening now? | Observability | Prometheus, Grafana, logs |
| Who owns the repair? | Ticketing | Jira |

- **DCIM:** Data Center Infrastructure Management.
- **IPAM:** IP Address Management.
- **CMDB:** Configuration Management Database.

The role description also names Foundry. Its exact implementation should be confirmed with the team; do not assume it is a particular public product.

### What an Inventory Application Shows

```text
Sites -> Racks -> Rack elevation -> Device
                                  ├── Identity and serial number
                                  ├── Location and rack position
                                  ├── Interfaces and IP addresses
                                  ├── Cables and far-end ports
                                  └── Power and console connections
```

| Example field | Fictional value |
| --- | --- |
| Device | srv-01 |
| Location | DC-01 / Hall A / Row C / R12 |
| Rack position | U19-U20, front |
| Serial | DEMO-S01 |
| Host NIC address | 10.20.12.21 |
| BMC address | 10.99.12.21 |
| Host NIC A cable endpoint | ToR A, Ethernet1/17 |
| BMC cable endpoint | Management switch, port 17 |

The value is in the relationships: an alert identifies a machine, its inventory record identifies a location and interface, and its cable record identifies the far-end switch port.

NetBox is a documented source of truth, not by itself a live monitoring or provisioning system. A recorded status does not establish current health. Records must be maintained and reconciled; verify identity before disruptive work.

**Memory aid:** Inventory is the map; monitoring reports conditions; automation performs work; tickets coordinate people.

## 7. A Remote Investigation

**Scenario:** A turn-up workflow reports that srv-01 failed provisioning.

1. Identify the affected machine, failure scope, failed step, and last successful step.
2. Use inventory to confirm its identity, physical location, provisioning interface, and connected switch port.
3. Choose the access target: host OS for Linux evidence, or BMC console for boot-level visibility.
4. Correlate console output, workflow history, network observations, and relevant service logs.
5. Follow the documented remediation or dispatch precise physical work.
6. Re-run the required checks and record whether the failed stage now passes.

A useful hardware dispatch identifies:

**Site -> hall -> row -> rack -> RU -> machine/serial -> component/port -> far endpoint -> approved action -> verification.**

Include diagnostic evidence, relevant workflow/ticket identifiers, and blocking dependencies. Use the applicable runbook; preserve evidence and escalate undocumented behavior rather than improvising disruptive actions.

## 8. Interview Practice

### A Machine Receives an IP Address but Does Not Start the Installer

First determine which endpoint received the address: BMC or host provisioning interface.

A host DHCP lease supports successful DHCP communication at that point. It does not prove BMC reachability, boot-file correctness, routing to every required service, or successful installation.

Next inspect the console, boot information, boot-server reachability, and boot-asset transfer. Investigate installer logs once you establish that the installer started.

### The Host Does Not Respond to SSH

Consider host-network connectivity, routing/access policy, the SSH service, OS state, and power. Use the approved BMC path to collect independent power/console evidence where available. Do not immediately conclude that the machine needs replacement.

### Many Machines in One Rack Fail Together

Prioritize shared dependencies while testing the hypothesis: rack switching, VLAN/relay configuration, uplinks, power, shared provisioning services, or a common recent change. Compare affected and unaffected machines to locate the boundary.

### Explain Remote Triage in 30 Seconds

> I locate the machine and its connections in inventory, identify the failed workflow stage, and choose the appropriate access path. I use host, console, network, and workflow evidence to isolate the cause. Then I follow the documented action or dispatch precise physical work, verify recovery, and record the outcome.

## 9. Final Revision

| Remember | Meaning |
| --- | --- |
| Rack address | Physical location |
| Host NIC | Host network connection |
| BMC | Hardware management independent of the host OS |
| Leaf / ToR | Typically connects server interfaces; leaf is a fabric role, ToR is a placement convention |
| Spine | Typically an L3 switch interconnecting leaves |
| PSU / PDU | Device power supply / rack power distribution |
| Inventory | Recorded identity, location, and connections |
| Access gateway | Controlled entry to protected resources |

**Host IP does not equal BMC IP. IP assigned does not equal successful boot. Inventory status does not equal live health.**

**Locate -> Access -> Inspect -> Act -> Verify.**

Continue with [Linux architecture](../linux/01-linux-architecture.md) and its read-only lab.

## References

- [NetBox: Introduction and source-of-truth scope](https://netbox.readthedocs.io/en/stable/introduction/)
- [NetBox: Racks](https://netboxlabs.com/docs/netbox/models/dcim/rack/)
- [NetBox: Devices and cabling](https://netboxlabs.com/docs/netbox/features/devices-cabling/)
- [Dell: iDRAC and system management overview](https://www.dell.com/support/kbdoc/en-ca/000179517/dell-poweredge-how-to-configure-the-idrac-system-management-options-on-servers)
- [Teleport: Proxy Service architecture](https://goteleport.com/docs/reference/architecture/proxy/)
- [Cisco: Datacenter fabric design and operation](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-743245.pdf)
