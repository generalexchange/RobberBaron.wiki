# Research vs Production

> **Document status:** Architectural intent  
> **Implementation status:** Dual-track runtimes described below are **PLANNED**.  
> **Brand:** Robber Baron

---

## Purpose

Robber Baron will eventually live in two climates: a **research climate** optimized for learning and honesty, and a **production climate** optimized for reliable, performant delivery of the same intellectual contracts. This document separates those climates without pretending either exists as shipping code in this repository today.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Why two climates exist |
| **L2** | Planned constraints and ownership |
| **L3** | How teams accidentally destroy parity |

---

## 1. The dual climate model

```mermaid
flowchart LR
  FD[Floppydisk PIT contracts]
  FD --> RES[Research climate PLANNED<br/>Python-first]
  FD --> PROD[Production climate PLANNED<br/>services + Rust hot paths]
  RES -->|promoted recipes + parity tests| PROD
  PROD -->|telemetry / failure lessons| RES
  CML[Core ML local deploy PLANNED] -.->|optional subset| PROD
```

> **Invariant:** Both climates consume the **same Floppydisk point-in-time semantics**. Production speed is never an excuse for a laxer clock.

---

## 2. Research climate (PLANNED: Python-first)

### L1 — Intuition

Research is where ideas are born, tortured, and either killed or promoted. Flexibility beats micro-optimizations.

### L2 — Planned characteristics

| Dimension | Research constraint |
|-----------|---------------------|
| Language | Python-first ecosystems for ML, stats, notebooks, glue |
| Priority | Correctness, leakage control, explainability of failures |
| Data | PIT panels; small-to-medium universes; rich debugging |
| Validation | Walk-forward mandatory for promotion candidates |
| Output | Research results + experiment metadata |
| Change rate | High; many dead ends expected |

### L3 — Implications

- Slow Monte Carlo in research is acceptable if it is correct and comparable.  
- “It works on my laptop CSV” is not a promotion criterion.  
- Research may prototype features that never ship — but prototypes that *do* ship need definition hashes.

> **Decision intent:** [ADR-004](01-architecture/adr/ADR-004-python-for-research).

---

## 3. Production climate (PLANNED)

### L1 — Intuition

Production serves promoted recipes under latency, availability, and audit constraints — without changing the meaning of the recipe.

### L2 — Planned characteristics

| Dimension | Production constraint |
|-----------|------------------------|
| Language mix | Services as needed; **Rust** for measured hot paths (sim / tight loops) |
| Priority | Determinism (documented), throughput, observability, safe config rollout |
| Data | Same PIT contracts; stricter SLAs on freshness and gaps |
| Validation | Continuous monitoring vs research baselines; canaries |
| Output | Artifacts for General.exchange under schema SLAs |
| Change rate | Gated; promotion process |

### L3 — Implications

- Production may refuse a research model that cannot meet latency **or** cannot prove PIT safety.  
- “We rewrote it in Rust, trust us” without parity tests is a production incident waiting for a calendar date.

> **Decision intent:** [ADR-005](01-architecture/adr/ADR-005-rust-for-performance-sim).

---

## 4. Core ML as a local deploy path (PLANNED)

Core ML is **not** the research environment and **not** the system of record for model training.

| Aspect | Intent |
|--------|--------|
| Role | Optional on-device / local inference for selected models |
| Constraint | Conversion fidelity measured against reference outputs |
| Non-role | Training authority; numerical oracle for Greeks/MC |

> **Decision intent:** [ADR-006](01-architecture/adr/ADR-006-coreml-local-deploy).  
> Details: [python-rust-coreml.md](01-architecture/python-rust-coreml).

---

## 5. Different constraints, same contracts

```mermaid
flowchart TB
  subgraph Contracts["Shared intellectual contracts"]
    PIT[Point-in-time joins]
    FEAT[Feature definition hashes]
    FORE[Forecast object schema]
    SCORE[Score version semantics]
    VAL[Validation vocabulary]
  end

  subgraph ResearchDiff["Research-differentiated"]
    EXP[Exploration velocity]
    NB[Notebook interactivity]
    WIDE[Wide dependency sets]
  end

  subgraph ProdDiff["Production-differentiated"]
    LAT[Latency budgets]
    HA[Availability / retries]
    OBS[Metrics / paging]
    PAR[Parity test gates]
  end

  Contracts --> ResearchDiff
  Contracts --> ProdDiff
```

---

## 6. Promotion path (planned)

1. Research produces a recipe with validation report.  
2. Parity suite locks reference outputs on golden fixtures.  
3. Production implements/serves the recipe (Python service and/or Rust accelerators and/or Core ML export).  
4. Canary compares production artifacts to research reference within tolerances.  
5. Only then: broader exposure via General.exchange policy.

> **Anti-pattern:** Hotfix a feature in production notebooks that research never recorded.

---

## 7. Failure modes unique to each climate

| Climate | Classic failure |
|---------|-----------------|
| Research | Look-ahead, overfit, unreproducible “best” run |
| Production | Silent skew vs research, clock drift, partial deploys |
| Core ML path | Quantization / op mismatch treated as “new signal” |

---

## 8. Related documents

- [python-rust-coreml.md](01-architecture/python-rust-coreml)  
- [computation-flow.md](01-architecture/computation-flow)  
- [service-boundaries.md](01-architecture/service-boundaries)  
- [adr/ADR-009-point-in-time-data.md](01-architecture/adr/ADR-009-point-in-time-data)  
- [adr/ADR-010-walk-forward-validation.md](01-architecture/adr/ADR-010-walk-forward-validation)  

---

*Research invents; production keeps the promise. Robber Baron plans both — and documents the seam.*
