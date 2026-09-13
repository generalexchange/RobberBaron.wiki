# Developer Documentation Index

**Section:** `docs/19-developer/`  
**Product:** Robber Baron (two words; identifiers may use `RobberBaron` / `robber_baron`)  
**Audience:** Engineers who will eventually implement, configure, test, and document the quant engine  
**As of:** documentation pass 2026-09

---

## Critical status

> **IMPORTANT**
> This repository has **no** quant engine source code, **no** public or private APIs, **no** SDKs, **no** test suites, and **no** package manifests yet. Everything in this section documents **PLANNED** conventions so future implementation can land coherently.
>
> Do **not** treat these pages as evidence that installable packages, CI, or endpoints exist. See [`../00-overview/current-state.md`](../00-overview/current-state.md).

**Tagline:** OBSERVE. LEARN. SIMULATE. EVALUATE.

**Pipeline (PLANNED):**  
DATA → FEATURES → MODELS → FORECASTS → MONTE CARLO → STRATEGIES → RISK → VALIDATION → RESEARCH RESULT

---

## Document map

| Document | Role | Status |
|----------|------|--------|
| [getting-started.md](19-developer/getting-started) | Docs-first onboarding; no engine install yet | PLANNED / RESEARCH |
| [python.md](19-developer/python) | Python research stack conventions | PLANNED |
| [rust.md](19-developer/rust) | Rust performance-sim conventions | PLANNED |
| [coreml.md](19-developer/coreml) | Core ML local-deploy conventions | PLANNED |
| [api.md](19-developer/api) | API surface — **does not exist yet** | PLANNED |
| [sdk.md](19-developer/sdk) | Client SDK — **PLANNED only** | PLANNED |
| [configuration.md](19-developer/configuration) | Config hierarchy and secrets boundaries | PLANNED |
| [testing.md](19-developer/testing) | Test categories — **no tests yet** | PLANNED |
| [performance.md](19-developer/performance) | Profiling and parity discipline | PLANNED |
| [quality-gates.md](19-developer/quality-gates) | Merge / release gates (intent) | PLANNED |
| [documentation-system.md](19-developer/documentation-system) | How docs are organized and labeled | RESEARCH |
| [implementation-map.md](19-developer/implementation-map) | Planned module → responsibility map | PLANNED |
| [code-to-documentation-mapping.md](19-developer/code-to-documentation-mapping) | Planned code paths ↔ docs (paths absent) | PLANNED |
| [security.md](19-developer/security) | Threat model and engineering hygiene | PLANNED / RESEARCH |
| [README.md](19-developer/README) | This index | — |

---

## Reading orders

### New contributor (docs-first)

1. [getting-started.md](19-developer/getting-started)  
2. [`../00-overview/current-state.md`](../00-overview/current-state.md)  
3. [documentation-system.md](19-developer/documentation-system)  
4. [implementation-map.md](19-developer/implementation-map)  
5. Language pages matching your work: [python.md](19-developer/python), [rust.md](19-developer/rust), [coreml.md](19-developer/coreml)

### Engineer designing first modules

1. [implementation-map.md](19-developer/implementation-map)  
2. [code-to-documentation-mapping.md](19-developer/code-to-documentation-mapping)  
3. [configuration.md](19-developer/configuration)  
4. [testing.md](19-developer/testing) and [quality-gates.md](19-developer/quality-gates)  
5. [api.md](19-developer/api) / [sdk.md](19-developer/sdk) for interface intent only

### Skeptical reviewer

1. Confirm **no** engine code in repo root  
2. [api.md](19-developer/api) — STATUS callout  
3. [testing.md](19-developer/testing) — no tests yet  
4. [security.md](19-developer/security) — planned controls, not deployed controls  

---

## Design principles (PLANNED)

| Principle | Implication |
|-----------|-------------|
| Docs before myths | Prefer labeling **PLANNED** over inventing shipping claims |
| Research ≠ production | Python explores; Rust accelerates measured bottlenecks; Core ML deploys selected models |
| Floppydisk owns data | Robber Baron consumes; it does not become a data vendor |
| Forecast ≠ trade | ML produces distributions/signals; strategy selection and risk sit downstream |
| Parity over slogans | Any Rust/Core ML path must prove numerical agreement with a Python reference |

---

## GS Quant relationship (architecture study only)

Robber Baron studies **GS Quant** ([github.com/goldmansachs/gs-quant](https://github.com/goldmansachs/gs-quant), **Apache-2.0**) as an **architectural and open-source packaging reference**.

- Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
- Do **not** copy proprietary GS material.  
- Do **not** claim “Goldman Sachs-grade” quality or equivalence.  
- License facts and integration posture: [`../22-open-source/gs-quant.md`](../22-open-source/gs-quant.md).

---

## Neighbor sections

| Section | Path | Why developers care |
|---------|------|---------------------|
| Overview | [`../00-overview/`](../00-overview/) | Truthful product definition |
| Architecture | [`../01-architecture/`](../01-architecture/) | ADRs and boundaries |
| Open source | [`../22-open-source/`](../22-open-source/) | Stack choices and licenses |
| Roadmap | [`../25-roadmap/`](../25-roadmap/) | Sequencing of build work |

---

*No secrets. No fake benchmarks. No pretend APIs. Planned engineering conventions for Robber Baron.*
