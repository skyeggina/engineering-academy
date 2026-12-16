# Engineering Academy

**One Foundation. Multiple Destinations.**

A practical open engineering knowledge base covering DevOps, cloud, SRE, data and AI engineering. Courses progress from fundamentals to hands-on implementation, production design and interview practice.

## Contributor and AI agent entry point

**Before editing any file**, read [AGENTS.md](AGENTS.md), then the README in every ancestor folder down to the target directory and any applicable nested AGENTS.md. Follow the closest folder's pattern and relevant templates. See [CONTRIBUTING.md](CONTRIBUTING.md). Claude Code, Cursor and Copilot have repository-specific entry points; other agents should be explicitly directed to AGENTS.md.

## Start here

- [Local environment setup](getting-started/README.md)
- [Senior AI Engineer crash course](docs/ai-engineering/README.md) — focused 12-hour interview track.
- [Projects](projects/README.md)
- [System design](system-design/README.md)
- [Cheat sheets](cheat-sheets/README.md)
- [Course authoring templates](templates/README.md)

## Choose your learning path

[Build a personalized learning roadmap on the website](https://skyeggina.github.io/engineering-academy/#planner). Select a target role, preferred cloud where relevant, weekly study time and existing skills. The initial planner uses proposed module requirements; course outlines and curriculum gaps are labeled explicitly.

![Engineering Academy animated roadmap showing connected learning routes, technology logos and all 20 courses](assets/roadmap/engineering-roadmap.svg)

The stages are suggested learning milestones, not mandatory prerequisites. New engineers should begin with [environment setup](getting-started/README.md) and [Foundations](courses/01-foundations/README.md). Experienced engineers can start with their skill gaps. The connected learning routes animate in sequence; all course labels remain visible without animation.

- **DevOps / Cloud:** [Foundations](courses/01-foundations/README.md) → [Programming](courses/02-programming/README.md) → [Version Control](courses/03-version-control/README.md) → [Containers](courses/04-containers/README.md) → [Cloud Engineering](courses/05-cloud-engineering/README.md) → [Infrastructure as Code](courses/06-infrastructure-as-code/README.md) → [Configuration Mgmt](courses/07-configuration-management/README.md) → [Kubernetes](courses/08-kubernetes/README.md) → [CI/CD](courses/09-cicd/README.md) → [GitOps](courses/10-gitops/README.md) → [Platform Engineering](courses/11-platform-engineering/README.md) → [System Design](courses/20-system-design/README.md)
- **SRE / Security:** [Foundations](courses/01-foundations/README.md) → [Programming](courses/02-programming/README.md) → [Version Control](courses/03-version-control/README.md) → [Containers](courses/04-containers/README.md) → [Kubernetes](courses/08-kubernetes/README.md) → [Observability](courses/12-observability/README.md) → [SRE](courses/13-sre/README.md) → [DevSecOps](courses/14-devsecops/README.md) → [System Design](courses/20-system-design/README.md)
- **Data / AI:** [Foundations](courses/01-foundations/README.md) → [Programming](courses/02-programming/README.md) → [Version Control](courses/03-version-control/README.md) → [Data Engineering](courses/15-data-engineering/README.md) → [AI Engineering](courses/16-ai-engineering/README.md) → [Agentic AI](courses/17-agentic-ai/README.md) → [AI Infrastructure](courses/18-ai-infrastructure/README.md) → [MLOps / LLMOps](courses/19-mlops-llmops/README.md) → [System Design](courses/20-system-design/README.md)

Course outlines are planned; check each course for available lessons and prerequisites.

## Course catalog

| Learning path | Topics | Final mini-project |
| --- | --- | --- |
| [Foundations](courses/01-foundations/README.md) | Hardware, Linux, networking, DNS, HTTP, TLS | Inspect and troubleshoot an Ubuntu server and its network |
| [Programming](courses/02-programming/README.md) | Python, Bash, PowerShell, JavaScript, REST APIs, SQL | Build an asynchronous API service with a database |
| [Version Control](courses/03-version-control/README.md) | Git, GitHub, branches, pull requests | Deliver a reviewed feature through GitHub |
| [Containers](courses/04-containers/README.md) | Docker, Compose, registries | Containerize a three-tier application |
| [Cloud Engineering](courses/05-cloud-engineering/README.md) | AWS, Azure, GCP, IAM, networking | Design and deploy a small cloud application |
| [Infrastructure as Code](courses/06-infrastructure-as-code/README.md) | Terraform, OpenTofu, CloudFormation, Bicep | Provision a repeatable environment |
| [Configuration Management](courses/07-configuration-management/README.md) | Ansible, cloud-init | Configure multiple Ubuntu servers |
| [Kubernetes](courses/08-kubernetes/README.md) | Kind, K3s, AKS, EKS, GKE, Helm | Deploy and troubleshoot a resilient application |
| [CI/CD](courses/09-cicd/README.md) | Jenkins, GitHub Actions, Azure DevOps, GitLab CI | Build a tested container delivery pipeline |
| [GitOps](courses/10-gitops/README.md) | Argo CD, Flux, progressive delivery | Deploy and roll back an application declaratively |
| [Platform Engineering](courses/11-platform-engineering/README.md) | Backstage, Crossplane, internal developer platforms | Build a self-service developer workflow |
| [Observability](courses/12-observability/README.md) | Prometheus, Grafana, OpenTelemetry, ELK, Datadog | Instrument an application and diagnose an incident |
| [SRE](courses/13-sre/README.md) | SLI, SLO, SLA, incident management, disaster recovery | Define reliability targets and run a recovery exercise |
| [DevSecOps](courses/14-devsecops/README.md) | IAM, Vault, Trivy, SonarQube, OPA, Kyverno | Build a secure delivery pipeline |
| [Data Engineering](courses/15-data-engineering/README.md) | PostgreSQL, Redis, Kafka, ETL, Airflow | Build a validated incremental data pipeline |
| [AI Engineering](courses/16-ai-engineering/README.md) | ML, deep learning, LLMs, GenAI, RAG | Build a document assistant with citations |
| [Agentic AI](courses/17-agentic-ai/README.md) | Google ADK, LangChain, LangGraph, MCP, Agent Skills | Build an insurance submission assistant with human review |
| [AI Infrastructure](courses/18-ai-infrastructure/README.md) | GPUs, Ollama, vLLM, model serving, Vertex AI, Bedrock, Foundry | Serve and benchmark an AI application |
| [MLOps & LLMOps](courses/19-mlops-llmops/README.md) | MLflow, Kubeflow, Langfuse, LangSmith, Phoenix, evaluation | Build an AI evaluation and tracing pipeline |
| [System Design](courses/20-system-design/README.md) | Distributed systems, cloud and AI architectures | Design a scalable and secure enterprise system |

Course outlines are planned curricula, not completed training. Existing lessons are linked from the relevant courses.

## Existing lessons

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
