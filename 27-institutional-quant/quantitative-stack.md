# Quantitative Stack (Nine Levels)

> **Attribution:** Robber Baron research implementations; Used by institutions  
> **Status:** PLANNED architecture  
> **Brand:** Robber Baron  
> **Cross-links:** [`../01-architecture/architecture.md`](01-architecture/architecture), [`../README.md`](README), [`data-lineage.md`](data-lineage)

---

## Executive Summary

Robber Baron’s **nine-level quantitative stack** maps the end-to-end flow from **raw market reality** to **validated research outputs**. Each level has explicit **inputs, outputs, failure modes, and status labels**. No level is optional for honest institutional-style research—even if early implementations are minimal.

> **PLANNED**  
> The stack describes **intended architecture**. No executable engine implements all levels today.

---

## Why It Matters

Without a layered stack:

- **Leakage** hides in ambiguous “features.”
- **Models** consume unversioned data.
- **Risk** runs on point forecasts without uncertainty.
- **Validation** becomes narrative fitting.

The nine levels enforce **separation of concerns** aligned with ADRs in [`../01-architecture/`](01-architecture/).

---

## The Nine Levels

```mermaid
flowchart TB
  L1[L1 Data Ingestion]
  L2[L2 Temporal Correctness]
  L3[L3 Features]
  L4[L4 Models]
  L5[L5 Forecasts]
  L6[L6 Monte Carlo]
  L7[L7 Strategies]
  L8[L8 Risk]
  L9[L9 Validation and Research Output]

  L1 --> L2 --> L3 --> L4 --> L5
  L5 --> L6
  L5 --> L7
  L6 --> L8
  L7 --> L8
  L8 --> L9
```

### Level 1 — Data Ingestion

**Role:** Acquire normalized market and context data from Floppydisk (**EXTERNAL**).

| Output | Provenance ID, raw schema version |
| Status | **PLANNED** |

Docs: [`../02-floppydisk/data-layer.md`](02-floppydisk/data-layer)

---

### Level 2 — Temporal Correctness

**Role:** Enforce **event time**, **ingestion time**, **availability time**, **revision time** semantics.

| Output | PIT-queryable datasets |
| Status | **PLANNED** |

Docs: [`temporal-correctness.md`](temporal-correctness)

---

### Level 3 — Features

**Role:** Transform PIT data into model-ready features without lookahead.

| Output | Feature matrix + definition registry |
| Status | **PLANNED** |

Docs: [`../07-financial-machine-learning/features.md`](07-financial-machine-learning/features)

---

### Level 4 — Models

**Role:** Fit institutional and ML models (Section 27 catalog).

| Output | Parameters, diagnostics, model cards |
| Status | **PLANNED** |

Docs: [`README.md`](README), [`institutional-model-map.md`](institutional-model-map)

---

### Level 5 — Forecasts

**Role:** Emit **distributions**, not only point estimates (ADR-008).

| Output | Predictive distributions, views for BL, etc. |
| Status | **PLANNED** |

Docs: [`black-litterman.md`](black-litterman), [`../05-time-series/forecasting.md`](05-time-series/forecasting)

---

### Level 6 — Monte Carlo

**Role:** Propagate uncertainty through paths and scenarios.

| Output | Simulated paths, payoffs, confidence bands |
| Status | **PLANNED** |

Docs: [`../11-monte-carlo/`](11-monte-carlo/)

---

### Level 7 — Strategies

**Role:** Map forecasts to **hypothesis strategies** (structures, rules, constraints).

| Output | Strategy specs, signals (non-oracle) |
| Status | **PLANNED** |

Docs: [`../10-strategies/`](10-strategies/), [`statistical-arbitrage.md`](statistical-arbitrage)

---

### Level 8 — Risk

**Role:** VaR/ES, greeks, stress, liquidity, implementation shortfall.

| Output | Risk reports tied to simulated paths |
| Status | **PLANNED** |

Docs: [`../12-risk/`](12-risk/), [`riskmetrics-ewma.md`](riskmetrics-ewma)

---

### Level 9 — Validation & Research Output

**Role:** OOS tests, sensitivity, reproducibility, research artifacts to General.exchange (**EXTERNAL**).

| Output | Versioned research results with disclaimers |
| Status | **PLANNED** |

Docs: [`../14-backtesting/`](14-backtesting/), [`../15-model-validation/`](15-model-validation/), [`../16-research/`](16-research/)

---

## Cross-Cutting: Data Lineage

[`data-lineage.md`](data-lineage) spans **all levels** — every artifact records upstream IDs.

---

## Open-Source Composition Layer

Below L1 (external to Robber Baron engine):

```text
NumPy → SciPy → pandas/Polars → statsmodels → scikit-learn → Robber Baron (L3–L9)
```

See [`../22-open-source/comparison-matrix.md`](22-open-source/comparison-matrix).

Institutional models (Section 27) **compose** open-source numerics — not reimplement QuantLib blindly.

---

## Ecosystem Placement

```mermaid
flowchart LR
  FD[Floppydisk L1-L2 EXTERNAL]
  RB[Robber Baron L3-L9 PLANNED]
  GE[General.exchange EXTERNAL]
  FD --> RB --> GE
```

---

## Failure Modes by Level

| Level | Typical failure |
|-------|-----------------|
| L1 | Vendor revision without version bump |
| L2 | Using `asof` query with future availability |
| L3 | Label leakage |
| L4 | Unregularized overfit |
| L5 | Point forecast worship |
| L6 | Biased discretization |
| L7 | Ignored costs |
| L8 | Gaussian VaR in crises |
| L9 | In-sample-only metrics published |

---

## Implementation Status

| Level | Status |
|-------|--------|
| L1–L2 | **PLANNED** (Floppydisk contract) |
| L3–L9 | **PLANNED** |
| Section 27 docs | **IMPLEMENTED** (documentation) |

---

## Related Documents

| Doc | Role |
|-----|------|
| [`../01-architecture/computation-flow.md`](01-architecture/computation-flow) | ADR-aligned flow |
| [`quantitative-stack.md`](quantitative-stack) | This page |
| [`../25-roadmap/`](25-roadmap/) | Build sequencing |

---

## References

- Robber Baron: [`../00-overview/what-is-robber-baron.md`](00-overview/what-is-robber-baron)
- Robber Baron: [`../01-architecture/adr/ADR-002-robber-baron-owns-quant-computation.md`](01-architecture/adr/ADR-002-robber-baron-owns-quant-computation)
