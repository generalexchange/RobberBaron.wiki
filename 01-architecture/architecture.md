# Robber Baron — Master Architecture

> **Document status:** Architectural intent  
> **Implementation status:** **PLANNED** — this repository currently contains documentation only. No production services, models, or data pipelines are claimed to exist here.  
> **Brand:** Robber Baron

---

## How to read this paper

This document is written as a textbook chapter for builders who will eventually implement Robber Baron. Every software component below is **PLANNED** unless it is a pure domain concept (e.g., “what is a forecast distribution”).

### Three levels of depth

| Level | Name | Purpose |
|-------|------|---------|
| **L1** | Intuition | What the layer is for, in plain language |
| **L2** | Mechanics | How information and computation are supposed to move |
| **L3** | Implications | Failure modes, research discipline, and design constraints |

### Callout legend

> **Concept** — domain idea; not a shipping claim.  
> **PLANNED** — software component or interface intended for future implementation.  
> **Invariant** — rule that must hold if the system is to be trustworthy.  
> **Anti-pattern** — what Robber Baron must refuse to become.

---

## 1. Positioning

**Robber Baron** is the quantitative trading engine behind **General.exchange**. It is designed to transform market data and contextual intelligence from **Floppydisk** into:

- quantitative market theses  
- trading biases  
- options / strategy structures  
- risk analysis  
- scored research results that can inform (not blindly dictate) actionable signals  

Robber Baron sits between a curated data substrate and a product surface:

```text
Floppydisk  →  Robber Baron  →  General.exchange
(data + context)   (quant computation)   (downstream product)
```

> **Anti-pattern:** Treating Robber Baron as a “buy/sell oracle.”  
> Forecasts are distributions. Strategies are hypotheses. Scores are research artifacts. Humans and product policy decide what becomes a trade.

---

## 2. The Robber Baron equation (conceptual)

> **Concept** — This is a conceptual identity for the research pipeline, not a literal code API.

At the highest level, Robber Baron computes a **research result** as a composition of transforms:

\[
\begin{aligned}
\mathcal{R}
&= \mathrm{Score}\Big(
  \mathrm{Validate}\big(
    \mathrm{Risk}\big(
      \mathrm{MC}\big(
        \mathrm{Strategy}\big(
          \mathrm{Options}\big(
            \mathrm{Forecast}\big(
              \mathrm{ML}\big(
                \mathrm{Store}\big(
                  \mathrm{Features}\big(
                    \mathrm{Canon}\big(
                      \mathrm{Ingest}(\mathcal{D})
                    \big)
                  \big)
                \big)
              \big)
            \big)
          \big)
        \big)
      \big)
    \big)
  \big)
\Big)
\end{aligned}
\]

Where:

| Symbol | Layer | Meaning |
|--------|-------|---------|
| \(\mathcal{D}\) | Data | Raw and contextual inputs (Floppydisk-sourced) |
| \(\mathrm{Ingest}\) | Ingestion | Bring data into the research boundary |
| \(\mathrm{Canon}\) | Canonicalization | Normalize to a point-in-time market state |
| \(\mathrm{Features}\) | Feature engine | Deterministic transforms of canonical state |
| \(\mathrm{Store}\) | Feature store | Versioned, queryable feature materialization |
| \(\mathrm{ML}\) | Machine learning | Learn conditional structure of outcomes |
| \(\mathrm{Forecast}\) | Forecast distributions | Emit probabilistic views, not point tips |
| \(\mathrm{Options}\) / \(\mathrm{Strategy}\) | Structure | Map views into tradable or hypothetical structures |
| \(\mathrm{MC}\) | Monte Carlo | Propagate uncertainty through payoffs |
| \(\mathrm{Risk}\) | Risk | Constraints, Greeks, scenarios, drawdowns |
| \(\mathrm{Validate}\) | Validation | Walk-forward / purged checks against leakage |
| \(\mathrm{Score}\) | Strategy score | Compress evidence into a comparable research score |
| \(\mathcal{R}\) | Research result | Artifact for General.exchange / researchers |

> **Invariant:** Every arrow is **causal in research time**. A feature at \(t\) may only use information that was knowable at \(t\).

A looser verbal form of the equation:

> **Robber Baron research result** = scored, validated risk of Monte Carlo’d strategy structures built from forecast distributions produced by ML over a point-in-time feature store of canonicalized Floppydisk data.

---

## 3. End-to-end pipeline

### 3.1 Pipeline overview (Mermaid)

```mermaid
flowchart LR
  D[DATA] --> I[INGESTION]
  I --> C[CANONICALIZATION]
  C --> FE[FEATURE ENGINE]
  FE --> FS[FEATURE STORE]
  FS --> ML[ML]
  ML --> FD[FORECAST DISTRIBUTIONS]
  FD --> OS[OPTIONS / STRATEGY]
  OS --> MC[MONTE CARLO]
  MC --> R[RISK]
  R --> V[VALIDATION]
  V --> SS[STRATEGY SCORE]
  SS --> RR[RESEARCH RESULT]

  FDISK[(Floppydisk)] -.-> D
  RR -.-> GEX[General.exchange]
```

### 3.2 Master architecture with Floppydisk

```mermaid
flowchart TB
  subgraph Floppydisk["Floppydisk — data + context layer PLANNED"]
    RAW[Raw vendor / exchange feeds]
    CTX[RAG / CAG context corpora]
    PIT[Point-in-time APIs]
    PROV[Provenance + quality + versions]
    RAW --> PIT
    CTX --> PIT
    PROV --> PIT
  end

  subgraph RB["Robber Baron — quant engine PLANNED"]
    ING[Ingestion adapters]
    CAN[Canonical market state]
    FENG[Feature engine]
    FSTO[Feature store]
    MODEL[ML training / inference]
    DIST[Forecast distributions]
    STRAT[Options / strategy builder]
    MC[Monte Carlo engine]
    RISK[Risk layer]
    VAL[Validation harness]
    SCORE[Strategy scoring]
    ART[Research result artifacts]
  end

  subgraph Downstream["Downstream PLANNED"]
    GEX[General.exchange]
    BROKER[Brokerage boundary]
  end

  Floppydisk -->|canonical queries / context| ING
  ING --> CAN --> FENG --> FSTO --> MODEL --> DIST
  DIST --> STRAT --> MC --> RISK --> VAL --> SCORE --> ART
  ART -->|theses, biases, scored strategies| GEX
  GEX -.->|execution intent only via product policy| BROKER

  LLM[LLM assistive layer PLANNED] -.->|explain, draft, critique — not numerical oracle| RB
```

---

## 4. Layer-by-layer exposition

### 4.1 DATA

**L1 — Intuition.**  
Without trustworthy inputs, every downstream number is theater. Data is the substrate: prices, volumes, corporate actions, option chains, futures curves, fixed-income instruments, FX, commodities, crypto, microstructure, and contextual text/knowledge from Floppydisk.

**L2 — Mechanics (PLANNED).**  
Robber Baron does **not** own the long-term market data lake. It **consumes** Floppydisk’s curated, versioned, point-in-time views. Contextual intelligence (RAG/CAG) arrives as structured context bundles, not as free-form “truth.”

**L3 — Implications.**  
- Missing corporate actions destroy equity returns.  
- Unadjusted survivorship invents alpha.  
- Revised economic prints create look-ahead if consumed as “final.”  

> **PLANNED:** Floppydisk remains the system of record for market data and provenance. Robber Baron caches only what research/production needs for latency and reproducibility.

---

### 4.2 INGESTION

**L1.** Bring Floppydisk (and approved external) payloads into Robber Baron’s research/runtime boundary.

**L2 (PLANNED).** Adapters normalize transport (batch files, APIs, streams) into typed envelopes with:

- as-of timestamp  
- available-at timestamp  
- source id / vendor revision  
- schema version  
- checksum / content hash  

**L3.** Ingestion failures must fail loud. Silent gaps become silent false signals.

```mermaid
sequenceDiagram
  participant FD as Floppydisk PLANNED
  participant ING as Ingestion PLANNED
  participant CAN as Canonicalization PLANNED
  FD->>ING: PIT snapshot + provenance
  ING->>ING: validate schema + clocks
  ING->>CAN: typed market envelopes
```

---

### 4.3 CANONICALIZATION

**L1.** Turn messy market reality into a **canonical market state**: one coherent view of “what the market looked like at time \(t\), as knowable then.”

**L2 (PLANNED).** Includes:

- symbol mapping / entity resolution  
- timezone and session calendars  
- corporate-action adjustment policies (explicit, versioned)  
- option contract identifiers and underlyer linkage  
- curve construction hooks for futures / rates / FX  

**L3.** Canonicalization is where subtle leakage is born or prevented. Two researchers must be able to reconstruct the same state from the same Floppydisk version.

> **Invariant:** Canonical state is a function of `(universe, as_of, available_at, policy_version)`.

---

### 4.4 FEATURE ENGINE

**L1.** Features are deterministic functions of canonical state (and approved context). They are the vocabulary of models and strategies.

**L2 (PLANNED).** Families may include:

- returns, volatility estimators, term-structure features  
- relative value / cross-asset spreads  
- options-implied moments and skew summaries  
- microstructure summaries (when tick/order-flow is available)  
- context embeddings or structured RAG features (clearly labeled as soft signals)  

**L3.** Feature code is research-critical software. A one-line off-by-one in rolling windows can fabricate an edge.

> **Anti-pattern:** “Feature = whatever the notebook happened to compute that day” without versioning.

---

### 4.5 FEATURE STORE

**L1.** A library of materialized, queryable, versioned features with point-in-time joins.

**L2 (PLANNED).** Responsibilities:

- materialize offline feature frames for training  
- serve online/nearline feature vectors for inference (future)  
- record feature definition hashes and dependency graphs  
- enforce as-of / available-at join semantics  

**L3.** The feature store is not a dumping ground. It is the contract between research reproducibility and production parity.

---

### 4.6 ML (machine learning)

**L1.** Learn statistical structure: how features relate to future outcomes under uncertainty.

**L2 (PLANNED).** Training and inference pipelines that:

- respect walk-forward and purging  
- emit calibrated probabilistic outputs where possible  
- track data/model/feature versions together  

**L3.** ML is a **forecast engine**, not a trade oracle. A model that says “buy” without a distribution, a horizon, and a validation story is incomplete.

> **Concept:** Core ML (Apple) may be a **local deployment** path for certain models later — see `python-rust-coreml.md`. That is PLANNED and optional, not a requirement for research validity.

---

### 4.7 FORECAST DISTRIBUTIONS

**L1.** The native language of Robber Baron forecasts is **distributional**: densities, quantiles, scenarios, or parametric families over horizons.

**L2 (PLANNED).** Examples of forecast objects:

- predictive return distribution over horizon \(h\)  
- volatility / variance distribution  
- probability of touch / barrier events  
- joint scenarios across underlyers  

**L3.** Point estimates may appear in dashboards, but scoring and Monte Carlo should consume distributions (or explicit scenario sets).

```mermaid
flowchart LR
  ML[ML outputs PLANNED] --> DIST[Forecast distribution object]
  DIST --> Q[Quantiles]
  DIST --> S[Scenarios]
  DIST --> P[Parametric form]
  Q --> STRAT[Strategy / options]
  S --> MC[Monte Carlo]
  P --> MC
```

---

### 4.8 OPTIONS / STRATEGY

**L1.** Map a market view into structures: outright direction, spreads, hedges, defined-risk options packages, relative-value books, etc.

**L2 (PLANNED).** Strategy builder consumes:

- forecast distributions  
- tradable instrument metadata (from Floppydisk/canonical state)  
- constraints (liquidity, capital, Greeks budgets)  

**L3.** Strategy construction is creative but must remain auditable: every structure should cite the views and constraints that justified it.

---

### 4.9 MONTE CARLO

**L1.** Uncertainty engine: push distributions through nonlinear payoffs and path-dependent risks.

**L2 (PLANNED).** Simulate paths / terminal draws consistent with forecast objects; aggregate P&amp;L, Greeks paths, and constraint breaches.

**L3.** Monte Carlo does not create information; it **propagates** it. Garbage distributions in → precise-looking garbage out.

> **Invariant:** Random seeds, path counts, and model assumptions are first-class research metadata.

---

### 4.10 RISK

**L1.** Ask what can go wrong before celebrating expected value.

**L2 (PLANNED).** Risk layer evaluates:

- drawdown and tail loss  
- Greeks and scenario shocks  
- liquidity and capacity sketches  
- concentration and correlation breaks  

**L3.** Risk is not a veto black box; it produces structured risk reports that feed scoring and product policy.

---

### 4.11 VALIDATION

**L1.** Prove (or falsify) that the research process is not fooling itself.

**L2 (PLANNED).** Walk-forward validation, embargo/purging around labels, leakage tests, stability across regimes, and comparison against naive baselines.

**L3.** Validation is part of the product of research, not an afterthought slide.

> **Invariant:** No research result ships to General.exchange without an attached validation summary (even if the summary says “failed”).

---

### 4.12 STRATEGY SCORE

**L1.** Compress multi-dimensional evidence into a comparable score for ranking and review.

**L2 (PLANNED).** Score may blend:

- distributional edge (risk-adjusted)  
- robustness under validation  
- risk budget consumption  
- implementation realism (spreads, borrow, roll)  

**L3.** Scores are **ordinal research aids**, not guarantees. Gaming the score function is a known failure mode — score definitions must be versioned.

---

### 4.13 RESEARCH RESULT

**L1.** The artifact General.exchange (and humans) can consume: thesis, bias, structures, risk, validation, score, provenance.

**L2 (PLANNED).** A research result package includes:

- identity + timestamps + code/data versions  
- narrative thesis (may be LLM-assisted)  
- quantitative bias / forecast summary  
- proposed strategies  
- Monte Carlo + risk summaries  
- validation verdict  
- strategy score  

**L3.** Downstream may filter, transform, or ignore results. Robber Baron’s job ends at **honest, reproducible research artifacts**.

---

## 5. Cross-cutting concerns

### 5.1 Point-in-time discipline

Every layer above Features inherits Floppydisk’s point-in-time contract. See `../02-floppydisk/point-in-time-data.md`.

### 5.2 Provenance

A number without lineage is a rumor. Research results must cite Floppydisk versions, feature hashes, model ids, and MC configs.

### 5.3 Assistive intelligence (LLM)

> **PLANNED:** LLMs may draft theses, explain risk reports, critique strategies, or help researchers navigate docs.  
> **Anti-pattern:** Using an LLM as the numerical engine for prices, Greeks, or Monte Carlo expectations.

### 5.4 Brokerage boundary

Robber Baron produces research. Execution connectivity lives behind General.exchange / brokerage adapters with explicit policy. See `service-boundaries.md`.

---

## 6. Research vs production (preview)

| Concern | Research (PLANNED: Python-first) | Performance path (PLANNED: Rust) | Local deploy (PLANNED: Core ML) |
|---------|----------------------------------|----------------------------------|----------------------------------|
| Goal | Explore, validate, publish artifacts | Fast sim / hot loops | On-device inference where useful |
| Constraint | Correctness, leakage control | Latency / throughput | Conversion fidelity |
| Source of truth | Same Floppydisk PIT contracts | Same | Same features/models after measured conversion |

Details: `research-vs-production.md`, `python-rust-coreml.md`.

---

## 7. What success looks like

Robber Baron succeeds when:

1. Two independent runs with the same versions reproduce \(\mathcal{R}\).  
2. Walk-forward validation can kill bad ideas.  
3. Forecasts remain distributions.  
4. Floppydisk ownership of data is respected.  
5. General.exchange receives auditable research, not mystical signals.  

---

## 8. Related documents

| Document | Role |
|----------|------|
| [system-components.md](01-architecture/system-components) | Component catalog + status badges |
| [data-flow.md](01-architecture/data-flow) | How data moves |
| [computation-flow.md](01-architecture/computation-flow) | How computation proceeds |
| [service-boundaries.md](01-architecture/service-boundaries) | Floppydisk / RB / GEX / brokerage / LLM |
| [research-vs-production.md](01-architecture/research-vs-production) | Dual-track constraints |
| [python-rust-coreml.md](01-architecture/python-rust-coreml) | Division of labor |
| [adr/](01-architecture/adr/README) | Architecture Decision Records |
| [../02-floppydisk/](../02-floppydisk/) | Data layer deep dive |
| [../03-market-data/](../03-market-data/) | Domain knowledge Robber Baron must consume |

---

*Robber Baron — architectural intent. All software layers: **PLANNED**.*
