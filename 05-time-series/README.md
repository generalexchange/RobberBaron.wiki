# Time Series Domain Index

> **Status:** RESEARCH / PLANNED. No time-series estimation or forecasting service is implemented in this repository yet.
>
> Brand: **Robber Baron**. Upstream: Floppydisk PIT series. Downstream: forecasts feeding Monte Carlo, strategy, and risk.
>
> Companions: [`../04-statistics/README.md`](../04-statistics/README.md), [`../06-machine-learning/README.md`](../06-machine-learning/README.md), [`../07-financial-machine-learning/walk-forward-validation.md`](../07-financial-machine-learning/walk-forward-validation.md), [`../01-architecture/adr/ADR-010-walk-forward-validation.md`](../01-architecture/adr/ADR-010-walk-forward-validation.md).

---

## Why time series is not “just ML with a date column”

Markets are ordered. Dependence, non-stationarity, volatility clustering, and structural breaks are the environment—not edge cases. A model that shuffles days has left the building.

Robber Baron treats classical time-series structure as **mandatory literacy** before deep models or foundation-model experiments.

> **IMPORTANT**
> Classical ARIMA/GARCH baselines are not obsolete folklore. They are the controls that keep neural enthusiasm honest. Foundation models must lose to them sometimes—and that loss must be publishable inside the research archive.

---

## How to read

Three levels on each page: **Simple / Practical / Mathematical**. Callouts mark process hazards. Every method page ends with a **PLANNED** Robber Baron use case and implementation status.

---

## Dependence & structure

| Document | Focus |
|----------|-------|
| [stationarity.md](05-time-series/stationarity) | Why moments and forecasts need stable laws—or honest local approximations |
| [autocorrelation.md](05-time-series/autocorrelation) | ACF of levels, returns, and squared returns |
| [partial-autocorrelation.md](05-time-series/partial-autocorrelation) | PACF and AR order intuition |
| [arma.md](05-time-series/arma) | ARMA mean dynamics |
| [arima.md](05-time-series/arima) | Integration and differencing |
| [garch.md](05-time-series/garch) | Conditional heteroskedasticity |
| [stochastic-volatility.md](05-time-series/stochastic-volatility) | Latent vol processes |
| [kalman-filter.md](05-time-series/kalman-filter) | Filtering linear Gaussian state space |
| [state-space-models.md](05-time-series/state-space-models) | General state-space thinking |
| [regime-models.md](05-time-series/regime-models) | Hamilton-style and related regimes |
| [cointegration.md](05-time-series/cointegration) | Long-run equilibria among nonstationaries |
| [mean-reversion.md](05-time-series/mean-reversion) | Reversion hypotheses and tests |
| [momentum.md](05-time-series/momentum) | Persistence hypotheses—not magic |
| [forecasting.md](05-time-series/forecasting) | Evaluation protocol for forecasts |

---

## Planned pipeline sketch

```mermaid
flowchart LR
  A[PIT series] --> B[Stationarity / transforms]
  B --> C[ACF/PACF / vol diagnostics]
  C --> D[Classical baselines]
  D --> E[Richer state-space / ML]
  E --> F[Walk-forward scores]
  F --> G[Archive + decide]
```

---

## Cross-links

- Stats foundations: [`../04-statistics/distributions.md`](../04-statistics/distributions.md)  
- ML models for sequences: [`../06-machine-learning/transformers.md`](../06-machine-learning/transformers.md), [`../06-machine-learning/time-series-foundation-models.md`](../06-machine-learning/time-series-foundation-models.md)  
- Finance validation: [`../07-financial-machine-learning/README.md`](../07-financial-machine-learning/README.md)  

---

## Literature compass (name/year)

- Box & Jenkins (classic ARIMA methodology)  
- Engle (1982) ARCH; Bollerslev (1986) GARCH  
- Hamilton (1989) regime switching  
- Engle & Granger (1987); Johansen — cointegration  
- Harvey — structural time series / Kalman in econometrics  
- Cont (2001) — stylized facts  

> **RESEARCH NOTE**
> Cite; do not copy textbook exposition. Original explanations only in this repo.

---

*Respect the clock. Baseline before you dazzle. Score forward in time.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

README is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

Think in obligations:

1. What would falsify today’s claim?
2. What information was legally knowable?
3. What baseline already exists?
4. What did we try and discard (multiplicity)?
5. What happens in the ugly regime?

If you cannot answer those, you are not ready to present a research result—regardless of charts.

---

## Extended Practical Level

### Operator runbook (PLANNED)

When a research result involving **README** is submitted:

1. Schema validation of configs
2. Automatic checks for shuffle-CV forbidden patterns
3. Presence of baseline deltas
4. Presence of purge/embargo parameters when labels overlap
5. Archive write with immutable ids
6. Optional LLM narrative assist bound to archive fields only

### Human review prompts

- Where could leakage still hide?
- Is economic friction modeled or hand-waved?
- Are eras cherry-picked?
- Does the claim language match predictive vs causal reality?

This page (`docs/05-time-series/README.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

### Concrete scenarios

**Scenario A — Calm markets:** Metrics look stable; researchers grow confident; drift monitors seem boring. Keep collecting—boredom is when process decays.

**Scenario B — Break week:** Scores collapse versus naive; the correct response is diagnosis (feature drift, label shift, feed fault), not silent hyperparameter thrash on the same wounded window.

**Scenario C — Narrative pressure:** Stakeholders want a sharper story. Language assists may draft, but numbers must remain injected from quant artifacts. Refuse fabricated precision.

---

## Extended Mathematical / Conceptual Level

Formally, research integrity is a property of a protocol Π producing artifacts A=Π(data, seed, config). Reproducibility requires (data version, config, seed) ↦ A to be recoverable. Validity requires Π to forbid illegal filtrations and undeclared search.

Let M be the set of models inspected. Any reported maximizer m★ = arg max_{m∈M} Ŝ(m) must be interpreted relative to |M|. Ignoring |M| converts noise into narrative.

For retrieval/context systems, replace "model" with "chunk/context pack" and require PIT filters: retrieve(d | asof ≤ t). For similarity search, require embargo gaps so adjacency is not mistaken for analogy.

---

## Cross-links for operators

- Philosophy: `../00-overview/philosophy.md` (resolve relative to this file’s depth)
- Methodology: `../00-overview/research-methodology.md`
- Walk-forward ADR: `../01-architecture/adr/ADR-010-walk-forward-validation.md`
- ML-as-forecast ADR: `../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`
- Floppydisk PIT: `../02-floppydisk/point-in-time-data.md`

---

## Worked micro-example (illustrative, not empirical claims)

Suppose two candidate systems issue daily probabilistic direction forecasts. System A is logistic with ridge; System B is a richer nonlinear model. Over 10 walk-forward blocks, record log loss and Brier for each, plus a naive base-rate forecaster. Only if B beats A *and* naive on the pre-registered primary score—with multiplicity accounting for other candidates tried—does B advance. A prettier equity curve constructed after the fact does not count.

No numeric leaderboard is asserted here; the example defines **shape of proof**, not a fabricated result.

---

## Robber Baron status block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| Fake metrics / fake APIs | Forbidden in this doc set |
| Numeric authority | Quant pipelines + cited primaries—not LLMs |

---

*Write protocols you would trust when money and reputation are both on the line.*
