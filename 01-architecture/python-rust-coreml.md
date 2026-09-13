# Python, Rust, and Core ML — Division of Labor

> **Document status:** Architectural intent  
> **Implementation status:** All runtimes and conversion pipelines below are **PLANNED**.  
> **Brand:** Robber Baron

---

## Purpose

This document assigns roles to **Python**, **Rust**, and **Core ML** without ideology. Robber Baron chooses tools by **measured fit**: correctness first, then performance, then deployment shape.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | What each tool is for |
| **L2** | Planned division of labor and interfaces |
| **L3** | Conversion caveats and parity discipline |

---

## 1. Guiding principle

> **Measured performance, not ideology.**  
> Do not rewrite working research in Rust “because systems languages are serious.”  
> Do not keep a pathologically slow inner loop in Python “because science.”  
> Do not export to Core ML because it is fashionable — export when local inference is a product need **and** fidelity is proven.

---

## 2. Role summaries

| Technology | Primary role (PLANNED) | Non-role |
|------------|------------------------|----------|
| **Python** | Research, ML training, orchestration glue, reference implementations | Sole answer when hot loops dominate wall clock after profiling |
| **Rust** | Performance-sensitive simulation / tight numerical loops | Replacing Floppydisk; owning product UX |
| **Core ML** | Local/on-device deployment of **selected** trained models | Training system of record; MC/risk engine |

```mermaid
flowchart TB
  NEED[Need arises] --> Q1{Exploring / validating?}
  Q1 -->|yes| PY[Python research PLANNED]
  Q1 -->|no| Q2{Hot path profiled bottleneck?}
  Q2 -->|yes| RS[Rust module + parity tests PLANNED]
  Q2 -->|no| PY2[Keep Python service PLANNED]
  PY --> Q3{Need on-device inference?}
  Q3 -->|yes| CML[Core ML conversion + fidelity gates PLANNED]
  Q3 -->|no| STAY[Server-side inference PLANNED]
```

---

## 3. Python — research home

### L1

Python maximizes iteration speed across data wrangling, ML libraries, and statistical diagnostics.

### L2 (PLANNED)

- Feature prototypes and definition packages  
- Model training and calibration experiments  
- Reference Monte Carlo (correct, possibly slow)  
- Walk-forward harness orchestration  
- Artifact packaging toward General.exchange schemas  

### L3

Python’s danger is **hidden non-determinism** (threaded BLAS, unreproducible notebook state). Research runs must still pin seeds and versions.

> **Decision intent:** [ADR-004](01-architecture/adr/ADR-004-python-for-research).

---

## 4. Rust — performance simulation

### L1

When profiling shows Monte Carlo path loops, payoff evaluators, or similar kernels dominate time **and** matter for production SLAs, Rust is a candidate accelerator.

### L2 (PLANNED)

- Implement hot kernels behind stable FFI / service APIs  
- Match Python reference within documented tolerances  
- Expose seeds, path counts, and deterministic RNG streams  

### L3

Dual implementation risk: subtle divergence in edge handling (NaNs, barriers, day-count). Parity fixtures are mandatory, not ceremonial.

> **Decision intent:** [ADR-005](01-architecture/adr/ADR-005-rust-for-performance-sim).

---

## 5. Core ML — local deploy path

### L1

Some product contexts may want on-device inference (latency, privacy, offline). Core ML is one **deployment** target among others.

### L2 (PLANNED)

1. Train reference model in Python.  
2. Convert subset of ops-supported architectures.  
3. Run fidelity battery: same inputs → compare outputs.  
4. Only then ship local bundle with model card citing tolerances.

### L3 — Conversion caveats (read carefully)

| Caveat | Why it matters |
|--------|----------------|
| Unsupported ops | Silent fallbacks or failed conversion; architecture may need surgery |
| Numerics / float16 | Distribution tails can shift; calibration may degrade |
| Pre/post-processing drift | Features computed differently on-device vs server = skew |
| Batch vs single | Shape assumptions break |
| Nondeterministic GPU vs ANE | Document device targets and tolerances |
| “Close enough” without tests | Becomes an untracked second model |

> **Anti-pattern:** Interpreting conversion error as market insight.  
> **Decision intent:** [ADR-006](01-architecture/adr/ADR-006-coreml-local-deploy).

---

## 6. Parity and promotion contracts

```mermaid
sequenceDiagram
  participant PY as Python reference PLANNED
  participant TEST as Parity suite PLANNED
  participant RS as Rust kernel PLANNED
  participant CML as Core ML bundle PLANNED
  PY->>TEST: golden outputs
  RS->>TEST: candidate outputs
  CML->>TEST: candidate outputs
  TEST-->>PY: pass/fail + tolerances
```

**Minimum parity content (planned):**

- Fixed feature fixtures from Floppydisk golden PIT slices  
- Forecast object comparisons (appropriate metric, not only MSE)  
- MC summary statistics under fixed seeds  
- Explicit absolute/relative tolerances per field  

---

## 7. What stays unified across languages

Regardless of Python, Rust, or Core ML:

1. Floppydisk PIT semantics  
2. Feature definition hashes  
3. Forecast / research result schemas  
4. Validation vocabulary  
5. Provenance blocks on artifacts  

Languages are jackets. Contracts are the skeleton.

---

## 8. Related documents

- [research-vs-production.md](01-architecture/research-vs-production)  
- [computation-flow.md](01-architecture/computation-flow)  
- [adr/ADR-004-python-for-research.md](01-architecture/adr/ADR-004-python-for-research)  
- [adr/ADR-005-rust-for-performance-sim.md](01-architecture/adr/ADR-005-rust-for-performance-sim)  
- [adr/ADR-006-coreml-local-deploy.md](01-architecture/adr/ADR-006-coreml-local-deploy)  

---

*Pick the sharp tool after you measure the wood. Robber Baron’s planned stack is pragmatic on purpose.*
