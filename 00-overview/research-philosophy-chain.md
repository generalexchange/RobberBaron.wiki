# Research Philosophy Chain

> **Status:** RESEARCH — binding epistemic intent  
> **Implementation status:** **PLANNED** (engine stages below are not built)  
> **Brand:** Robber Baron  
> **Source:** GOD prompt §69 research philosophy chain  
> **Companions:** [`philosophy.md`](philosophy), [`research-methodology.md`](research-methodology), [`system-map.md`](system-map)

---

## Executive Summary

Robber Baron research is organized as a **directed chain** from raw observations to monitored models—not a bag of disconnected techniques. Each link **transforms** information under explicit assumptions; each link can **fail** independently. This page expands the canonical chain quoted in [`quantitative-finance-index.md`](quantitative-finance-index) into an operational textbook map.

> **IMPORTANT**  
> The chain describes **intellectual dependency**, not a shipping pipeline. Most links are **PLANNED** software.

---

## The Chain (Canonical)

```text
Data creates observations.
Observations create features.
Features create states.
States feed models.
Models generate hypotheses.
Hypotheses become strategies.
Strategies are simulated.
Simulations are stress-tested.
Results are validated.
Validated models are monitored.
New information continuously challenges previous assumptions.
```

Read it **forwards** as construction, **backwards** as audit: if validation fails, which upstream link broke?

---

## Chain Diagram

```mermaid
flowchart TD
  D[Data] --> O[Observations]
  O --> F[Features]
  F --> S[States]
  S --> M[Models]
  M --> H[Hypotheses]
  H --> ST[Strategies]
  ST --> SIM[Simulations]
  SIM --> STRESS[Stress tests]
  STRESS --> VAL[Validation]
  VAL --> MON[Monitoring]
  MON --> CHALLENGE[New information challenges assumptions]
  CHALLENGE --> D
```

**External boundaries:** Data enters via **Floppydisk** (**EXTERNAL**). Consumption surfaces via **General.exchange** (**EXTERNAL**). Computation belongs to **Robber Baron** (**PLANNED**).

---

## Link-by-Link Textbook

### 1. Data creates observations

**Meaning:** Vendor bytes are not yet research objects. Ingestion assigns **timestamps**, **identifiers**, **units**, and **provenance**.

| Aspect | Detail |
|--------|--------|
| Owner | Floppydisk (**EXTERNAL**) |
| Robber Baron role | Consumer only |
| Failure modes | Revision bias, symbol drift, session errors |
| Docs | [`../02-floppydisk/data-layer.md`](02-floppydisk/data-layer), [`../02-floppydisk/point-in-time-data.md`](02-floppydisk/point-in-time-data) |

> **Status:** Ingestion **PLANNED** for Robber Baron; PIT doctrine is **RESEARCH** binding.

---

### 2. Observations create features

**Meaning:** Deterministic (or declared stochastic) maps from observations to **model inputs**—returns, volatility estimates, microstructure summaries, text embeddings.

| Aspect | Detail |
|--------|--------|
| Key constraint | Features at time \(t\) may use only \(\mathcal{I}_t\) |
| Failure modes | Lookahead, overlapping labels, survivorship |
| Docs | [`../07-financial-machine-learning/leakage.md`](07-financial-machine-learning/leakage) |

**Formula sketch:** \(X_t = g(\mathcal{O}_{\le t})\) where \(\mathcal{O}\) is observation history and \(g\) is feature functional.

---

### 3. Features create states

**Meaning:** Features compress into **market states**—regime labels, factor exposures, canonical snapshots for simulation entry.

| Aspect | Detail |
|--------|--------|
| Purpose | Coherent decision context |
| Failure modes | State defined with future features; stale state served as fresh |
| Docs | [`../02-floppydisk/canonical-market-state.md`](02-floppydisk/canonical-market-state) |

---

### 4. States feed models

**Meaning:** Statistical, ML, or structural models map states to **predictive distributions** or structural parameters—not to trade commands by default ([`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle)).

| Aspect | Detail |
|--------|--------|
| Output | \(\hat{P}(Y_{t+h} \mid \mathcal{I}_t)\) or equivalent |
| Failure modes | Overfit complexity; training-serving skew |
| Docs | [`../06-machine-learning/`](06-machine-learning/), [`../05-time-series/`](05-time-series/) |

---

### 5. Models generate hypotheses

**Meaning:** A forecast implies **testable claims**—conditional means, tail probabilities, relative rankings. Hypotheses must be **pre-specifiable**.

| Aspect | Detail |
|--------|--------|
| Language | "Model M implies … under \(\mathcal{I}_t\)" |
| Forbidden | "Model proves market will …" |
| Docs | [`philosophy.md`](philosophy), [`terminology.md`](terminology) |

---

### 6. Hypotheses become strategies

**Meaning:** **Decision rules** translate forecasts + constraints into intended positions. Strategies carry **assumptions** about costs, capacity, and horizon.

| Aspect | Detail |
|--------|--------|
| Distinction | Strategy ≠ model |
| Failure modes | Implicit leverage; ignoring liquidity |
| Docs | [`../10-strategies/`](10-strategies/) |

---

### 7. Strategies are simulated

**Meaning:** **Backtests** and **Monte Carlo** evaluate strategies under explicit protocols—not prophetic guarantees.

| Aspect | Detail |
|--------|--------|
| Identity | Protocol × Data × Assumptions × Rule |
| Failure modes | Lookahead fills; zero-cost fantasy |
| Docs | [`../14-backtesting/`](14-backtesting/), [`../11-monte-carlo/`](11-monte-carlo/) |

---

### 8. Simulations are stress-tested

**Meaning:** Adversarial scenarios, tail paths, parameter perturbation—does the strategy **die gracefully**?

| Aspect | Detail |
|--------|--------|
| Tools | Stress grids, jump models, liquidity shocks |
| Failure modes | Stress only calm eras |
| Docs | [`../12-risk/stress-testing.md`](12-risk/stress-testing), [`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing) |

---

### 9. Results are validated

**Meaning:** Statistical, economic, and integrity validation—including **multiplicity control** ([`../14-backtesting/backtest-overfitting-overview.md`](14-backtesting/backtest-overfitting-overview)).

| Aspect | Detail |
|--------|--------|
| Tiers | Verification ≠ profit ([`../15-model-validation/verification.md`](15-model-validation/verification)) |
| Failure modes | Validation on same sample that selected hyperparameters |

---

### 10. Validated models are monitored

**Meaning:** Live or paper deployment triggers **drift detection**, recalibration policy, and **model health** dashboards.

| Aspect | Detail |
|--------|--------|
| Loop closure | Monitoring feeds back to features & models |
| Docs | [`../15-model-validation/model-health.md`](15-model-validation/model-health), [`../07-financial-machine-learning/model-drift.md`](07-financial-machine-learning/model-drift) |

---

### 11. New information continuously challenges previous assumptions

**Meaning:** Regimes change; corporates restructure; microstructure evolves. **Certainty decays.** The chain is a **cycle**, not a finish line.

> **RESEARCH NOTE**  
> This line is the anti-hubris hinge. Monitoring without willingness to demote models is theater.

---

## Backward Audit Protocol (PLANNED)

When a research result fails, walk **upstream**:

| Symptom downstream | Ask upstream |
|--------------------|------------|
| OOS P&amp;L collapse | Strategy mapping wrong? |
| Strategy looked great IS | Simulation costs / lookahead? |
| Forecast seemed strong | Model overfit? Features leaked? |
| Features unstable | State definition wrong? |
| State inconsistent | Observations mis-timestamped? |
| Observations wrong | Data / PIT failure? |

Document the broken link in the research archive—do not "fix" only the last stage.

---

## Reproducibility Equation (Conceptual)

Research artifact \(A\) should be recoverable:

$$
A = \Pi(\text{data version},\; \text{config},\; \text{seed})
$$

If any chain link mutates silently (feature code, fold boundaries, cost model), \(A\) is not reproducible—regardless of narrative quality. See [`research-methodology.md`](research-methodology).

---

## Robber Baron Integration (PLANNED)

| Chain link | Planned module family |
|------------|----------------------|
| Observations | Floppydisk adapter ([`../02-floppydisk/robber-baron-data-contract.md`](02-floppydisk/robber-baron-data-contract)) |
| Features / states | Feature & state engine |
| Models | Forecast registry |
| Strategies | Strategy DSL / compiler |
| Simulations | Backtest + MC runners |
| Validation | Integrity bundle §49 + validation tiers |
| Monitoring | Model health service |
| Product surfacing | General.exchange (**EXTERNAL**) |

**Implementation status:** **PLANNED** — encyclopedia documents intent; [`current-state.md`](current-state) lists no engine code.

---

## Failure Modes of the Chain as Process

| Anti-pattern | Description |
|--------------|-------------|
| **Skip links** | Strategy from chart pattern with no forecast model |
| **Collapse links** | Treating backtest as validation |
| **Frozen chain** | No monitoring after "validation" |
| **Reverse causality** | Choosing data to fit strategy |
| **Narrative chain** | LLM story without archived \(\Pi\) |

---

## Related Pages

- [`philosophy.md`](philosophy)  
- [`research-methodology.md`](research-methodology)  
- [`system-map.md`](system-map)  
- [`what-is-robber-baron.md`](what-is-robber-baron)  
- [`quantitative-finance-index.md`](quantitative-finance-index)  
- [`../01-architecture/data-flow.md`](01-architecture/data-flow)  

---

## References

- Internal: GOD prompt §69; Robber Baron overview corpus.  
- Epistemic: Popperian falsification spirit (conceptual—not a claim of Popperian software).  
- Financial ML discipline: López de Prado (2018) *Advances in Financial Machine Learning* (TEXTBOOK — workflow parallels, cite conceptually).

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| Chain completeness | Conceptual map |

---

*The chain is only as strong as the weakest link—and the weakest link is usually the clock you forgot to honor.*
