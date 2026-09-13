# Overview Documentation Index

**Section:** `docs/00-overview/`  
**Product:** Robber Baron (two words; identifiers may use `RobberBaron`)  
**Audience:** Researchers, engineers, and reviewers who need a truthful map of what this repository is—and is not.

---

## Start Here

> **IMPORTANT**
> This repository currently contains essentially **only** a root `README.md` and git history. There is **no** application source code, **no** tests, **no** configured languages/frameworks, **no** data, and **no** APIs in-tree. Read [`current-state.md`](00-overview/current-state) before treating any architectural diagram as shipping software.

**Tagline:** OBSERVE. LEARN. SIMULATE. EVALUATE.

**Pipeline (PLANNED):**  
DATA → FEATURES → MODELS → FORECASTS → MONTE CARLO → STRATEGIES → RISK → VALIDATION → RESEARCH RESULT

**Ecosystem:** Floppydisk (**EXTERNAL**) → Robber Baron (**PLANNED** in this repo) → General.exchange (**EXTERNAL**)

---

## Document Map

| Document | Role | Primary labels |
|----------|------|----------------|
| [current-state.md](00-overview/current-state) | **Source of truth audit** — what exists vs what does not | IMPLEMENTED (minimal), PLANNED, EXTERNAL, RESEARCH |
| [what-is-robber-baron.md](00-overview/what-is-robber-baron) | Product definition, non-goals, ecosystem, research pipeline | RESEARCH / PLANNED |
| [philosophy.md](00-overview/philosophy) | Epistemic constraints: prediction ≠ proof; evidence pipeline | RESEARCH |
| [terminology.md](00-overview/terminology) | Canonical vocabulary (forecast, signal, strategy, leakage, …) | RESEARCH |
| [system-map.md](00-overview/system-map) | Master architecture, loops, lifecycles, boundaries | PLANNED |
| [research-methodology.md](00-overview/research-methodology) | Workflow, baselines, reproducibility equation, checklists | RESEARCH / PLANNED |
| [README.md](00-overview/README) | This index | — |

---

## Recommended Reading Orders

### For a new contributor

1. [current-state.md](00-overview/current-state) — calibrate expectations  
2. [what-is-robber-baron.md](00-overview/what-is-robber-baron) — learn the intended product  
3. [terminology.md](00-overview/terminology) — share vocabulary  
4. [philosophy.md](00-overview/philosophy) — learn what claims are forbidden  
5. [system-map.md](00-overview/system-map) — see boundaries  
6. [research-methodology.md](00-overview/research-methodology) — learn how work should be done  

### For a skeptical reviewer / auditor

1. [current-state.md](00-overview/current-state)  
2. [philosophy.md](00-overview/philosophy)  
3. [research-methodology.md](00-overview/research-methodology)  
4. Skim [system-map.md](00-overview/system-map) for anti-goals  

### For someone designing the first modules (future)

1. [terminology.md](00-overview/terminology)  
2. [system-map.md](00-overview/system-map)  
3. [research-methodology.md](00-overview/research-methodology)  
4. Re-check [current-state.md](00-overview/current-state) so you do not document fiction as done  

---

## Status Label Legend

| Label | Meaning |
|-------|---------|
| **IMPLEMENTED** | Working capability in this repository |
| **PARTIAL** | Incomplete in-repo work |
| **EXPERIMENTAL** | Prototype only |
| **PLANNED** | Architectural / product intention |
| **EXTERNAL** | Sibling product (Floppydisk, General.exchange)—not in this repo |
| **RESEARCH** | Conceptual / methodological content |

Almost everything in this section is **PLANNED** or **RESEARCH**. Almost nothing is **IMPLEMENTED**.

---

## Ecosystem Sketch

```mermaid
flowchart LR
  FD[Floppydisk<br/>EXTERNAL]
  RB[Robber Baron<br/>PLANNED]
  GE[General.exchange<br/>EXTERNAL]
  FD --> RB --> GE
```

---

## Three-Level Reading Hint

Several overview pages use a **Simple / Practical / Mathematical** progression:

| Level | Use when you need… |
|-------|---------------------|
| **Simple** | Orientation without formalism |
| **Practical** | Operational checklists, diagrams, failure modes |
| **Mathematical** | Precise objects (\(\mathcal{I}_t\), \(\hat{P}_{t,h}\), reproducibility equation) |

You can stop at Simple; Practical is the working depth for builders; Mathematical is for protocol designers.

---

## Callout Conventions

Documents in this tree use callouts such as:

| Callout | Intent |
|---------|--------|
| **IMPORTANT** | Cross-cutting truth you must not skip |
| **WARNING** | Common failure mode or integrity hazard |
| **RESEARCH NOTE** | Methodological guidance |
| **IMPLEMENTATION NOTE** | Guidance for future code (not a claim that code exists) |
| **PLANNED** | Explicitly not built yet |

---

## What This Section Does Not Contain

- Runnable tutorials against live APIs (none exist here)
- Performance metrics, Sharpe tables, or backtest scorecards (none exist; inventing them is forbidden)
- Goldman Sachs affiliation claims (GS Quant may appear elsewhere only as an architectural reference)
- Source layouts for Python/Rust packages (not configured)

---

## Maintenance Rule

When code lands:

1. Update [current-state.md](00-overview/current-state) **first** (flip status bits only with evidence).  
2. Adjust [system-map.md](00-overview/system-map) to match real module boundaries.  
3. Keep [terminology.md](00-overview/terminology) normative; change it deliberately.  
4. Do not weaken [philosophy.md](00-overview/philosophy) to excuse a demo.

---

## Quick Links (Absolute Paths in Repo)

- `docs/00-overview/current-state.md`
- `docs/00-overview/what-is-robber-baron.md`
- `docs/00-overview/philosophy.md`
- `docs/00-overview/terminology.md`
- `docs/00-overview/system-map.md`
- `docs/00-overview/research-methodology.md`
- `docs/00-overview/README.md` (this file)

---

*Robber Baron overview — documentation of intention under uncertainty, not a catalog of shipped capabilities.*
