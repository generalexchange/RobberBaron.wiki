# Getting Started (Docs-First)

> **Status:** RESEARCH / PLANNED onboarding  
> **As of:** documentation pass 2026-09  
> **Brand:** Robber Baron  
>
> There is **no** installable quant engine in this repository yet. This page teaches you how to orient in the documentation—not how to `pip install` a trading engine that does not exist.

---

## What you can do today

| Action | Supported? |
|--------|------------|
| Read product definition and philosophy | Yes — `docs/00-overview/` |
| Read architecture ADRs and planned pipeline | Yes — `docs/01-architecture/` |
| Study domain docs (options, MC, risk, ML, …) | Yes — `docs/03`–`18` |
| Install Robber Baron quant packages | **No** — packages not published |
| Call Robber Baron HTTP/gRPC APIs | **No** — APIs do not exist |
| Run engine unit/integration tests | **No** — test suite does not exist |
| Connect with Floppydisk / General.exchange credentials from this repo | **No** — sibling products are EXTERNAL |

---

## Prerequisites for reading

You do **not** need a local build toolchain to contribute to documentation. For eventual code work (PLANNED), expect:

- Comfort with quantitative finance concepts at glossary level ([`../23-glossary/`](../23-glossary/))
- Familiarity with Python scientific stack concepts (NumPy → SciPy → pandas/Polars → statsmodels → scikit-learn)
- Willingness to treat Monte Carlo and risk as first-class, not afterthoughts
- Discipline around point-in-time data and leakage (see financial ML docs)

Optional later (when code lands): Rust toolchain, Apple Core ML tooling for on-device paths.

---

## First hour reading path

1. [`../00-overview/current-state.md`](../00-overview/current-state.md) — calibrate what exists  
2. [`../00-overview/what-is-robber-baron.md`](../00-overview/what-is-robber-baron.md) — product definition  
3. [`../00-overview/philosophy.md`](../00-overview/philosophy.md) — claim discipline  
4. [`../01-architecture/architecture.md`](../01-architecture/architecture.md) — planned system shape  
5. This section’s [implementation-map.md](19-developer/implementation-map) — where modules *will* live  
6. Pick a domain deep-dive matching your interest (options, MC, risk, or financial ML)

```mermaid
flowchart TD
  A[Clone repo] --> B[Read current-state]
  B --> C[Read what-is + philosophy]
  C --> D[Read architecture]
  D --> E{Your role?}
  E -->|Quant researcher| F[stats / TS / options / MC / risk]
  E -->|ML engineer| G[ML / financial ML / validation]
  E -->|Systems engineer| H[developer / open-source / roadmap]
  E -->|Product / PM| I[overview / strategies / marketplace]
```

---

## What “install” will mean later (PLANNED)

When an engine exists, getting started is expected to look roughly like:

1. Clone repository  
2. Create isolated Python environment  
3. Install research extras from a future `pyproject.toml`  
4. Optionally build Rust extensions for simulation hot paths  
5. Point config at Floppydisk (EXTERNAL) data contracts—not ad-hoc CSVs as the long-term source of truth  
6. Run a **smoke research notebook** that produces a `ResearchResult` artifact under validation discipline  

Until then, treat any command blocks in other docs as **illustrative intent**, not runnable recipes for this repo.

---

## Contribution modes (today)

| Mode | How to help now |
|------|-----------------|
| Documentation | Improve clarity, fix contradictions, add citations |
| Literature / survey | Expand [`../21-literature/`](../21-literature/) and [`../24-references/`](../24-references/) with honest summaries |
| Open-source survey | Keep license notes accurate; mark “verify before vendoring” |
| Case studies | Narrative failure modes and research discipline ([`../20-case-studies/`](../20-case-studies/)) |
| Spec sharpening | Tighten PLANNED interfaces in this section without inventing implementations |

---

## Anti-patterns for newcomers

- Assuming diagrams imply shipping code  
- Pasting proprietary GS Quant internals or Marquee credentials into docs  
- Claiming performance numbers without measurement (no fake benchmarks)  
- Treating ML point forecasts as trade instructions  
- Skipping point-in-time / leakage discussions when proposing features  

---

## Next documents

- [documentation-system.md](19-developer/documentation-system) — labels and doc hygiene  
- [python.md](19-developer/python) / [rust.md](19-developer/rust) / [coreml.md](19-developer/coreml) — language conventions  
- [`../22-open-source/README.md`](../22-open-source/README.md) — stack and licenses  

---

*Docs-first onboarding for Robber Baron. No engine install yet.*
