# System Map

> **Status:** PLANNED architecture + RESEARCH narrative. Not a deployment diagram of running services—none ship from this repository today.
>
> See [`current-state.md`](00-overview/current-state) for the audit: **no source code, APIs, or packages yet.**

---

## Purpose of This Map

This document is the **master architecture sketch** for Robber Baron:

1. Ecosystem placement relative to Floppydisk and General.exchange (**EXTERNAL**).
2. Internal computational loop (**PLANNED**).
3. Research loop (**PLANNED** / **RESEARCH**).
4. Model lifecycle and strategy lifecycle (**PLANNED**).
5. Explicit boundaries—what Robber Baron must **not** become.

---

## Simple View — Three Boxes

```mermaid
flowchart LR
  subgraph EXT1["EXTERNAL"]
    FD[Floppydisk]
  end
  subgraph CORE["THIS REPO — PLANNED"]
    RB[Robber Baron]
  end
  subgraph EXT2["EXTERNAL"]
    GE[General.exchange]
  end

  FD -->|data + context| RB
  RB -->|theses, biases, strategies,<br/>risk, signals, research artifacts| GE
```

**Memory aid:** Floppydisk observes and contextualizes. Robber Baron learns, simulates, and evaluates. General.exchange presents and operationalizes product workflows.

> **IMPORTANT**
> Arrows are contracts-to-be, not imports-you-can-run after `git clone`.

---

## Master Architecture Diagram

```mermaid
flowchart TB
  subgraph Floppydisk["Floppydisk — EXTERNAL"]
    MD[Market data services]
    CI[Contextual intelligence<br/>RAG / CAG-style]
    DQ[Data quality / availability]
  end

  subgraph RobberBaron["Robber Baron — PLANNED"]
    direction TB
    IN[Ingestion adapters]
    FE[Feature engineering]
    TR[Training / model fit]
    INF[Inference / forecasts]
    MC[Monte Carlo / scenarios]
    ST[Strategy engine]
    RK[Risk analytics]
    VL[Validation framework]
    AR[Artifact / experiment archive]
    OUT[Export mappings]
  end

  subgraph GeneralExchange["General.exchange — EXTERNAL"]
    UX[Product surfaces]
    TH[Theses / biases]
    SIG[Signals / strategy views]
    RS[Risk views]
  end

  MD --> IN
  CI --> IN
  DQ --> IN
  IN --> FE --> TR --> INF --> MC
  INF --> ST
  MC --> ST
  ST --> RK
  MC --> RK
  INF --> VL
  ST --> VL
  RK --> VL
  VL --> AR
  AR --> OUT
  OUT --> TH
  OUT --> SIG
  OUT --> RS
  OUT --> UX
```

---

## Practical View — Computational Loop

The **computational loop** is the online/batch machinery that turns new information into updated research artifacts.

```mermaid
sequenceDiagram
  participant FD as Floppydisk (EXTERNAL)
  participant IN as Ingestion (PLANNED)
  participant FE as Features (PLANNED)
  participant M as Models (PLANNED)
  participant MC as Monte Carlo (PLANNED)
  participant ST as Strategies (PLANNED)
  participant VL as Validation (PLANNED)
  participant GE as General.exchange (EXTERNAL)

  FD->>IN: market state + context + timestamps
  IN->>FE: normalized observations
  FE->>M: feature vectors x_t
  M->>MC: forecast objects
  M->>ST: forecasts / signals
  MC->>ST: path ensembles
  ST->>VL: candidate strategy outcomes
  MC->>VL: risk distributions
  VL-->>VL: accept / reject / revise
  VL->>GE: exportable artifacts (only if gated)
```

### Loop invariants (intent)

| Invariant | Rationale |
|-----------|-----------|
| Timestamps travel with every row | Without time, leakage control is impossible |
| Forecasts remain distributions until explicitly summarized | Prevents certainty theater |
| Strategies declare costs/constraints | Economic claims need \(\mathcal{C}\) |
| Exports require validation status | Downstream should not receive raw unchecked tensors as “truth” |

> **PLANNED**
> Scheduling (batch vs streaming), idempotency, and retry semantics are undecided. Do not invent cron layouts in dependent docs as if they existed.

---

## Research Loop

Distinct from the computational loop: the **research loop** is how humans (and future automation) improve hypotheses.

```mermaid
flowchart TB
  Q[Question / economic intuition]
  H[Hypothesis H]
  D[Experiment design]
  X[Execute on compute]
  V[Validate]
  R[Research result archive]
  K[Knowledge: accept, reject, or park]

  Q --> H --> D --> X --> V --> R --> K
  K -->|new question| Q
  V -->|protocol flaw| D
  V -->|model flaw| H
```

| Step | Owner mindset |
|------|----------------|
| Question | What would change a decision under uncertainty? |
| Hypothesis | Make it falsifiable; write \(H\) explicitly |
| Design | Splits, baselines, metrics, budgets, stop rules |
| Execute | Deterministic seeds; logged configs |
| Validate | Integrity first, glory second |
| Archive | Reproducibility equation satisfied |
| Knowledge | Update priors; do not mythologize luck |

Cross-read: [`research-methodology.md`](00-overview/research-methodology), [`philosophy.md`](00-overview/philosophy).

---

## Model Lifecycle

```mermaid
stateDiagram-v2
  [*] --> Spec: define target, features, class
  Spec --> Train: fit under protocol
  Train --> Diagnose: metrics, calibration, ablations
  Diagnose --> Candidate: passes smoke checks
  Candidate --> Validate: holdout / walk-forward / leakage
  Validate --> Rejected: fails battery
  Validate --> AcceptedStudy: provisional accept
  Rejected --> Spec: revise
  AcceptedStudy --> Registered: versioned artifact (PLANNED)
  Registered --> Infer: produce forecasts
  Infer --> Monitor: drift / performance (PLANNED)
  Monitor --> Spec: retrain / redesign trigger
  Monitor --> Retired: decommission
  Retired --> [*]
```

### Lifecycle notes

| State | Meaning | Status |
|-------|---------|--------|
| Spec | Written contract for target & features | PLANNED process |
| Train | Parameter estimation | PLANNED |
| Diagnose | In-sample + diagnostic plots/scores | PLANNED |
| Candidate | Eligible for formal validation | PLANNED |
| Validate | Protocol battery | PLANNED |
| Registered | Immutable version for inference | PLANNED |
| Monitor | Ongoing checks post-registration | PLANNED |
| Retired | No longer eligible for export | PLANNED |

> **WARNING**
> Skipping **Validate** and jumping **Train → Infer → Export** is how false signals reach General.exchange. Architecture must make that path hard.

---

## Strategy Lifecycle

```mermaid
stateDiagram-v2
  [*] --> Idea: economic rationale
  Idea --> SpecS: instruments, triggers, sizing, constraints
  SpecS --> Bind: bind to forecast/signal inputs
  Bind --> Simulate: historical + Monte Carlo
  Simulate --> RiskReview: ensemble risk metrics
  RiskReview --> ValidateS: validation protocol
  ValidateS --> RejectS: fail
  ValidateS --> ResearchOnly: accept for study
  RejectS --> SpecS: revise
  ResearchOnly --> Paper: paper / shadow mode (PLANNED)
  Paper --> Limited: tightly capped live (OUT OF CORE / future)
  Limited --> Scale: capacity-aware scale (OUT OF CORE / future)
  ResearchOnly --> ArchiveS: research result
  ArchiveS --> [*]
```

> **IMPLEMENTATION NOTE**
> Live trading stages (**Paper / Limited / Scale**) are shown for ecosystem honesty. They are **not** Robber Baron’s primary identity and are largely **out of core scope**. Robber Baron’s center of gravity is research evaluation through **Simulate → RiskReview → ValidateS → Archive**.

### Strategy vs model ownership

| Object | Lifecycle home |
|--------|----------------|
| Model | Predictive quality, calibration, forecast objects |
| Strategy | Decision rules, costs, portfolio/option structures, P&L |
| Risk | Functionals on ensembles under constraints |
| Validation | Cross-cutting gate for both models and strategies |

---

## Internal Module Map (Logical, Not File Paths)

Because no packages exist yet, modules are **logical domains**:

```mermaid
flowchart TB
  subgraph Contracts
    DC[Data contracts]
    FC[Feature contracts]
    MC2[Model contracts]
    SC[Strategy contracts]
    EC[Experiment contracts]
  end

  subgraph Engines
    FE2[Feature engine]
    ML[Learning engine]
    MC3[Monte Carlo engine]
    SE[Strategy engine]
    RE[Risk engine]
    VE[Validation engine]
  end

  subgraph Platform
    CFG[Config / seeds]
    ART[Artifact store]
    REP[Reporting]
  end

  DC --> FE2
  FC --> FE2
  FE2 --> ML
  MC2 --> ML
  ML --> MC3
  ML --> SE
  SC --> SE
  MC3 --> RE
  SE --> RE
  ML --> VE
  SE --> VE
  RE --> VE
  CFG --> ML
  CFG --> MC3
  VE --> ART
  ART --> REP
  EC --> ART
```

> **PLANNED**
> Names above are architectural. They are not Python packages or Rust crates in this repository.

---

## Mathematical View — System as Composed Maps

Define interfaces as maps (aspirational types):

\[
\begin{aligned}
\mathbf{Obs}_t &\leftarrow \mathsf{Floppydisk}(t) \\
x_t &= \mathsf{Features}(\mathbf{Obs}_t; \phi) \\
\hat{P}_{t,h} &= \mathsf{Model}(x_t; \theta) \\
\{\omega^{(k)}\}_{k=1}^{K} &= \mathsf{MonteCarlo}(\hat{P}_{t,\cdot}, \psi) \\
a_{\cdot} &= \mathsf{Strategy}(\hat{P}, x, \{\omega\}; \theta_\pi) \\
\rho &= \mathsf{Risk}(a_{\cdot}, \{\omega\}; \mathcal{C}) \\
v &= \mathsf{Validate}(\hat{P}, a_{\cdot}, \rho; \mathcal{V}) \\
\mathsf{Export} &\Leftarrow \mathbf{1}\{v \in \mathcal{A}\} \cdot \mathsf{Artifact}(\ldots)
\end{aligned}
\]

Where \(\mathcal{A}\) is the set of acceptable validation statuses for downstream export.

**Boundary condition:** \(\mathsf{Floppydisk}\) and \(\mathsf{Export}\!\to\!\mathsf{General.exchange}\) are adapters, not the core identity of \(\mathsf{Model}/\mathsf{MonteCarlo}/\mathsf{Validate}\).

---

## Boundaries — What Robber Baron Should NOT Become

| Anti-goal | Why |
|-----------|-----|
| A full market data platform | Duplicates Floppydisk; splits quality ownership |
| A RAG document warehouse | Context retrieval is upstream concern |
| A consumer trading UI | Belongs in General.exchange |
| A broker / OMS / EMS | Execution venue connectivity is a different product risk surface |
| An unsupervised “autonomous hedge fund” myth | Violates philosophy: hypotheses need validation and human-accountable protocol |
| A dumping ground for one-off notebooks without provenance | Breaks reproducibility equation |
| A silent live-trading bot from research kernels | Conflates research and production risk |

```mermaid
flowchart LR
  RB[Robber Baron core]
  BAD1[Data lake rebuild]
  BAD2[Product UI]
  BAD3[Brokerage]
  BAD4[Unvalidated auton trading]

  RB -.->|must not absorb| BAD1
  RB -.->|must not absorb| BAD2
  RB -.->|must not absorb| BAD3
  RB -.->|must not absorb| BAD4
```

> **WARNING**
> Scope creep into EXTERNAL products creates unmaintainable monoliths and muddy accountability when a number is wrong.

---

## Trust Boundaries

| Boundary | Trust issue | Mitigation intent |
|----------|-------------|-------------------|
| Floppydisk → RB | Bad timestamps, quiet revisions | Contract tests; version pins (**PLANNED**) |
| RB internal | Leakage, seed mishandling | Validation engine; hashed configs (**PLANNED**) |
| RB → General.exchange | Over-claiming exports | Validation gates on export (**PLANNED**) |
| Human researcher → archive | Selective reporting | Experiment manifests; forced baselines (**PLANNED**) |

---

## Reference Architectures (Non-Affiliated)

Teams may study external libraries (e.g. **GS Quant** as an API-design reference for instruments and risk) when implementing typed domain objects. That study does **not** imply:

- Goldman Sachs affiliation,
- dependency on GS Quant in this repo (none exists),
- or permission to copy proprietary code.

Cite ideas; do not invent integrations.

---

## Reading Order for Implementers (When Code Starts)

1. [`current-state.md`](00-overview/current-state) — know what is missing.
2. [`terminology.md`](00-overview/terminology) — name things correctly.
3. This system map — keep boundaries.
4. [`philosophy.md`](00-overview/philosophy) — refuse false certainty.
5. [`research-methodology.md`](00-overview/research-methodology) — build the research loop first, not only the happy-path inference demo.

---

## Summary

Robber Baron’s planned system is a **gated pipeline** from EXTERNAL observation (Floppydisk) through features, models, forecasts, Monte Carlo, strategies, risk, and validation, exporting only disciplined artifacts toward General.exchange. Lifecycles for models and strategies exist to prevent “train once, ship forever.” Boundaries exist to prevent the engine from becoming a data platform, a UI, or an unvalidated trading myth.
