# System Components Catalog

> **Document status:** Architectural intent  
> **Implementation status:** All software components below are **PLANNED** unless marked as pure concepts.  
> **Brand:** Robber Baron

---

## How to use this catalog

This is the component map for Robber Baron and its neighboring systems. Status badges are deliberate: they prevent documentation from sounding like a shipping product when the repository is still documentation-first.

### Badge legend

| Badge | Meaning |
|-------|---------|
| `CONCEPT` | Domain idea; no code claimed |
| `PLANNED` | Intended software component / service / library |
| `RESEARCH` | Domain knowledge under active study for future ingestion |
| `EXTERNAL` | Owned outside this repo (Floppydisk, General.exchange, brokers) |
| `ASSISTIVE` | Helps humans; not a numerical source of truth |

### Three levels

- **L1 Intuition** — one-sentence purpose  
- **L2 Mechanics** — responsibilities and interfaces (planned)  
- **L3 Implications** — what breaks if this component is weak  

---

## 1. Neighbor systems

### 1.1 Floppydisk

| Field | Value |
|-------|-------|
| Status | `EXTERNAL` · `PLANNED` integration |
| Owner | Floppydisk (data + context platform) |
| L1 | System of record for market data, provenance, point-in-time access, and contextual corpora |
| L2 | Exposes PIT queries, quality signals, versioned datasets, RAG/CAG context bundles |
| L3 | If Floppydisk is wrong, Robber Baron amplifies the wrongness with elegant math |

> **Callout — Boundary:** Robber Baron **consumes** Floppydisk; it does not replace it.

### 1.2 General.exchange

| Field | Value |
|-------|-------|
| Status | `EXTERNAL` · `PLANNED` consumer |
| Owner | General.exchange (product surface) |
| L1 | Downstream product that presents theses, biases, and trade-oriented UX |
| L2 | Ingests research result artifacts; applies product policy before any execution path |
| L3 | Must never be forced to treat research scores as mandatory orders |

### 1.3 Brokerage connectivity

| Field | Value |
|-------|-------|
| Status | `EXTERNAL` · `PLANNED` |
| Owner | Broker / custody adapters behind product policy |
| L1 | Places and manages real orders |
| L2 | Outside Robber Baron’s core quant loop; mediated by General.exchange |
| L3 | Mixing research notebooks with live order APIs is an organizational hazard |

---

## 2. Robber Baron core pipeline components

```mermaid
flowchart TB
  subgraph Catalog["Robber Baron component catalog PLANNED"]
    ING[Ingestion Adapters]
    CAN[Canonicalizer]
    FE[Feature Engine]
    FS[Feature Store]
    ML[ML Runtime]
    FD[Forecast Distribution Service]
    SB[Strategy / Options Builder]
    MC[Monte Carlo Engine]
    RK[Risk Engine]
    VAL[Validation Harness]
    SC[Strategy Scorer]
    RR[Research Result Publisher]
  end
  ING --> CAN --> FE --> FS --> ML --> FD --> SB --> MC --> RK --> VAL --> SC --> RR
```

### 2.1 Ingestion Adapters

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Pull typed envelopes from Floppydisk into Robber Baron |
| L2 | Schema validation, clock checks, retry/backoff, dead-letter for poison payloads |
| L3 | Clock skew between `as_of` and `available_at` is a first-class bug class |

### 2.2 Canonicalizer

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Build canonical market state for `(universe, as_of, available_at, policy)` |
| L2 | Entity resolution, calendars, corporate-action policy application, contract linkage |
| L3 | Ambiguous symbol maps silently reassign history to the wrong entity |

### 2.3 Feature Engine

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Deterministic feature computation from canonical state (+ labeled context) |
| L2 | Feature definitions as versioned code; dependency DAG; window semantics |
| L3 | Non-deterministic features destroy reproducibility of research results |

### 2.4 Feature Store

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Materialize and serve point-in-time features |
| L2 | Offline frames, online vectors (future), lineage, retention policies |
| L3 | Training/serving skew is a silent alpha killer |

### 2.5 ML Runtime

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Train and run models that map features → predictive structure |
| L2 | Experiment tracking, model registry hooks, calibration utilities |
| L3 | Overfit models pass unit tests and fail markets |

> **Concept:** “Model” here means any learned mapping — classical, tree-based, neural, or hybrid — not a specific framework commitment.

### 2.6 Forecast Distribution Service

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Package model outputs as distributional forecast objects |
| L2 | Quantiles, parametric families, scenario sets, horizon metadata |
| L3 | Point forecasts without uncertainty invite overconfident strategies |

### 2.7 Strategy / Options Builder

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Map views into candidate structures and books |
| L2 | Instrument eligibility, payoff templates, constraint checks |
| L3 | Beautiful structures on untradeable strikes are fiction |

### 2.8 Monte Carlo Engine

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Propagate forecast uncertainty through payoffs and paths |
| L2 | Path generation, Greeks along paths (as needed), aggregation, seeds |
| L3 | Under-sampling tails creates false comfort |

### 2.9 Risk Engine

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Evaluate losses, constraints, and scenario stress |
| L2 | Tail metrics, shock grids, liquidity sketches, limit reports |
| L3 | Risk that only reports expected P&amp;L is not risk |

### 2.10 Validation Harness

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Walk-forward and leakage-aware evaluation of the whole recipe |
| L2 | Purging/embargo, baseline comparisons, stability reports |
| L3 | Validating only the model while ignoring feature leakage is theater |

### 2.11 Strategy Scorer

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Compress evidence into a versioned comparable score |
| L2 | Multi-objective blend with explicit weights and audit trail |
| L3 | Score hacking becomes the new overfitting |

### 2.12 Research Result Publisher

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Emit auditable research artifacts for General.exchange and humans |
| L2 | Packaging, schema, provenance block, narrative hooks |
| L3 | Artifacts without versions cannot be disputed or reproduced |

---

## 3. Supporting components

### 3.1 Experiment / run metadata store

| Status | `PLANNED` |
| L1 | Record every research run’s inputs, code hashes, seeds, and outputs |
| L3 | Without this, “the backtest looked good” is folklore |

### 3.2 Policy & configuration service

| Status | `PLANNED` |
| L1 | Versioned configs for universes, calendars, score weights, risk limits |
| L3 | Config drift between research and production recreates training/serving skew |

### 3.3 Observability (logs, metrics, traces)

| Status | `PLANNED` |
| L1 | Make pipeline health and data gaps visible |
| L3 | Silent missing bars look like calm markets |

### 3.4 LLM assistive layer

| Field | Value |
|-------|-------|
| Status | `PLANNED` · `ASSISTIVE` |
| L1 | Explain, draft, critique, navigate |
| L2 | Prompted over research artifacts; never replaces MC/risk math |
| L3 | Fluent nonsense is still nonsense — keep numbers in numerical engines |

### 3.5 Core ML export path

| Field | Value |
|-------|-------|
| Status | `PLANNED` · optional |
| L1 | Local/on-device deployment of selected models |
| L2 | Conversion, validation against reference outputs, size/latency budgets |
| L3 | Conversion error ≠ new alpha |

### 3.6 Rust performance simulation modules

| Field | Value |
|-------|-------|
| Status | `PLANNED` |
| L1 | Hot-path Monte Carlo / pricing loops when Python is the bottleneck |
| L2 | Same math contracts as research reference implementations |
| L3 | Dual implementations require parity tests, not faith |

---

## 4. Domain modules (knowledge → future ingestion)

These are not separate microservices on day one; they are **domain surfaces** Robber Baron must eventually understand via Floppydisk.

| Domain module | Status | Notes |
|---------------|--------|-------|
| Equities | `RESEARCH` / `PLANNED` | Corporate actions critical |
| Options | `RESEARCH` / `PLANNED` | Chains, greeks, corporate adjustments |
| Futures | `RESEARCH` / `PLANNED` | Rolls, term structure |
| Fixed income | `RESEARCH` / `PLANNED` | Curves, benchmarks |
| FX | `RESEARCH` / `PLANNED` | Sessions, crosses |
| Commodities | `RESEARCH` / `PLANNED` | Seasonality, storage narratives |
| Crypto | `RESEARCH` / `PLANNED` | Venue fragmentation |
| Microstructure | `RESEARCH` / `PLANNED` | L2/L3 when available |
| Order flow | `RESEARCH` / `PLANNED` | Interpretation hazards |
| Tick / bars | `RESEARCH` / `PLANNED` | Aggregation semantics |
| Corporate actions | `RESEARCH` / `PLANNED` | Adjustments & event risk |

See `../03-market-data/` for textbook treatments.

---

## 5. Component status matrix (summary)

| Component | Badge |
|-----------|-------|
| Floppydisk integration | `EXTERNAL` `PLANNED` |
| Ingestion adapters | `PLANNED` |
| Canonicalizer | `PLANNED` |
| Feature engine | `PLANNED` |
| Feature store | `PLANNED` |
| ML runtime | `PLANNED` |
| Forecast distributions | `PLANNED` |
| Strategy / options builder | `PLANNED` |
| Monte Carlo engine | `PLANNED` |
| Risk engine | `PLANNED` |
| Validation harness | `PLANNED` |
| Strategy scorer | `PLANNED` |
| Research result publisher | `PLANNED` |
| LLM assistive layer | `PLANNED` `ASSISTIVE` |
| Rust sim modules | `PLANNED` |
| Core ML path | `PLANNED` |
| General.exchange consumer | `EXTERNAL` `PLANNED` |
| Brokerage boundary | `EXTERNAL` `PLANNED` |

---

## 6. Related documents

- [architecture.md](01-architecture/architecture) — master paper  
- [data-flow.md](01-architecture/data-flow) — data movement  
- [computation-flow.md](01-architecture/computation-flow) — compute movement  
- [service-boundaries.md](01-architecture/service-boundaries) — ownership lines  

---

*Catalog of intent. No component above is claimed as implemented in this repository.*
