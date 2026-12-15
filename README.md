# Engineering Interview Playbook

Reusable engineering interview preparation notes, architecture diagrams, troubleshooting scenarios, and visual revision sheets.

## Topic Index

| Section | Topic | Coverage |
| --- | --- | --- |
| Foundations | [Data Center, hardware and networking](docs/foundations/data-center-hardware-and-networking.md) | Rack layout, server connections, management access, leaf-spine networking, inventory, and fault isolation |
| Linux: Topic 1 | [Linux architecture](docs/linux/01-linux-architecture.md) | Kernel, shell, programs, system calls, drivers, systemd, and a [Multipass lab](docs/linux/labs/linux-architecture-multipass.md) |
| Linux: Topic 2 | [Linux boot lifecycle](docs/linux/02-linux-boot-lifecycle.md) | Firmware, bootloader, kernel, initramfs, root filesystem, services, and a [read-only boot inspection lab](docs/linux/labs/linux-boot-lifecycle-multipass.md) |

## AI Engineering

| Section | Topic | Coverage |
| --- | --- | --- |
| AI Engineering | [Senior AI Engineer crash course](docs/ai-engineering/README.md) | LLMs, Python, RAG, Vertex AI, ADK, LangChain, LangGraph, security, evaluation and production system design |

## How to Study

1. Read the topic's mental model and follow the diagrams.
2. Explain the components and connections aloud without looking at the notes.
3. Work through the troubleshooting scenarios and justify each next check.
4. Use the illustrated cheat sheet for a final revision pass.

The examples are illustrative. Actual equipment, access controls, network designs, and operational procedures vary by environment. Follow the applicable runbook for production actions.

## License

Original materials in Engineering Academy are licensed by category:

- **Software — Apache License 2.0 (SPDX: Apache-2.0):** source code, executable scripts, code examples (including code snippets in Markdown), configuration and infrastructure-as-code, and software used in hands-on labs or to build the website. See [LICENSE](LICENSE) and the [official Apache license](https://www.apache.org/licenses/LICENSE-2.0).
- **Educational content — Creative Commons Attribution 4.0 International (SPDX: CC-BY-4.0):** original explanatory text, training notes, lab instructions, interview questions and answers, cheat sheets, and original architecture diagrams and illustrations. See [LICENSE-DOCS](LICENSE-DOCS) and the [official CC BY 4.0 legal code](https://creativecommons.org/licenses/by/4.0/legalcode.en).

For mixed documents, the software portions and educational portions follow their respective licenses above. Unless explicitly stated otherwise, the applicable license covers only material the project has the right to license. Third-party content, software, trademarks and logos retain their respective rights and license terms; no endorsement or trademark permission is implied.

When sharing educational content, attribute **Engineering Academy and its contributors**, link to the [source repository](https://github.com/skyeggina/engineering-academy) and CC BY 4.0, retain supplied attribution notices, and indicate changes as required by the license. Software redistribution must comply with Apache 2.0, including its notice and attribution requirements.

The licenses permit commercial use subject to their terms. They do not imply any warranty or support commitment.
