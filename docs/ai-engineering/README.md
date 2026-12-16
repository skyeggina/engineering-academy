---
title: Senior AI Engineer Crash Course
description: Practical AI engineering training from foundations to production systems.
status: planned
level: beginner-to-advanced
---

# Senior AI Engineer Crash Course

A reusable learning track for engineers transitioning from software, cloud, DevOps and SRE into agentic AI engineering.

## Study method

For each module: fundamentals → internal architecture → advanced concepts → hands-on lab → troubleshooting → interview Q&A → revision sheet. Mark labs as verified only after execution. Use synthetic data and never commit credentials or confidential employer material.

## Roadmap

| Module | Topic | Minutes | Practical outcome |
|---|---|---:|---|
| 01 | AI and LLM fundamentals | 30 | Explain tokens, attention, inference, embeddings and agents; invoke a model |
| 02 | Python and REST APIs | 90 | Async FastAPI service, Pydantic validation, retries and pytest |
| 03 | LLM application engineering | 45 | Gemini/OpenAI function calling and structured output |
| 04 | RAG engineering | 60 | Index documents, retrieve evidence and generate cited answers |
| 05 | Google Cloud and Vertex AI | 60 | ADC, IAM, Gemini inference, Cloud Run and Pub/Sub |
| 06 | Google ADK | 90 | Tools, runner, events, sessions, state and agent delegation |
| 07 | LangChain | 45 | Models, prompts, retrievers, tools and structured outputs |
| 08 | LangGraph | 90 | Conditional routing, checkpoints, persistence and human approval |
| 09 | AI security | 45 | Authorization, PII, secrets, indirect prompt injection and tool controls |
| 10 | Evaluation and observability | 60 | Groundedness, retrieval metrics, regression tests and traces |
| 11 | Production AI engineering | 45 | Containers, CI/CD, retries, idempotency, scaling and cost |
| 12 | Insurance system design | 60 | Commercial P&C submission processing and human review |

Total: 720 minutes (12 hours). This is a focused interview preparation target, not a mastery estimate.

## Capstone: Intelligent Insurance Underwriting Assistant

Hypothetical learning architecture, not a claim about any employer's actual systems. Build on synthetic insurance submissions. ADK and LangGraph are alternative orchestration implementations, not mandatory simultaneous dependencies.

![Broker or underwriter sends a submission via FastAPI. Processing extracts and validates. Incomplete submissions request missing information and repeat validation. Complete submissions retrieve guidelines from vector index, query claims API and summarize risk, then undergo human review before report.](diagrams/insurance-assistant.svg)

[Open full-size SVG](diagrams/insurance-assistant.svg) · [Editable Draw.io source](diagrams/insurance-assistant.drawio)

Cross-cutting controls: authentication, resource-level authorization, evidence, PII handling, evaluation, tracing, audit and cost budgets.

## Publication

Keep notes platform-neutral in Markdown with relative links, editable Draw.io sources and SVG diagrams. The website publishes this roadmap as planned; module lessons are not yet implemented. Keep personal interview experiences separate from public training content.

## Progress

Roadmap established. Module lessons, labs and interview Q&A will be added as training proceeds.
