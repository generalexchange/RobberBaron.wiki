# Forecasting

> **Status:** RESEARCH / PLANNED forecast evaluation protocol. Implementation status: **PLANNED**. Central to Robber Baron’s claim discipline.
>
> Brand: **Robber Baron**. Companions: [`arma.md`](05-time-series/arma), [`garch.md`](05-time-series/garch), [`../06-machine-learning/time-series-foundation-models.md`](../06-machine-learning/time-series-foundation-models.md), [`../07-financial-machine-learning/walk-forward-validation.md`](../07-financial-machine-learning/walk-forward-validation.md), [`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md), [`../01-architecture/adr/ADR-010-walk-forward-validation.md`](../01-architecture/adr/ADR-010-walk-forward-validation.md).

---

## Simple View

Forecasting is the act of issuing a **predictive distribution** (or a functional of it: mean, quantile, interval) for a future observable given \(\mathcal{I}_t\). Evaluation asks whether those forecasts were any good—under a pre-registered score—on data the model was not allowed to dress itself with.

> **IMPORTANT**
> A forecast can be statistically skillful and still economically useless after costs. Robber Baron separates **forecast skill** from **strategy value** in methodology ([`../00-overview/research-methodology.md`](../00-overview/research-methodology.md)).

---

## Practical View

### Minimum protocol

1. Freeze target \(Y_{t+h}\), clock, universe  
2. Freeze information set rules  
3. Choose baselines (naive, ARIMA, GARCH, historical quantile, …)  
4. Choose proper scoring rules / point metrics  
5. Walk-forward with purge/embargo if labels overlap  
6. Archive forecasts + actuals + configs  
7. Decide: accept / reject / park  

### Metrics menu

| Forecast type | Scores |
|---------------|--------|
| Point mean | MAE, RMSE, MASE vs naive |
| Probabilistic | Log score, CRPS, interval coverage + width |
| Quantile | Pinball loss  
| Classification-style | Brier, log loss—with calibration ([`../07-financial-machine-learning/calibration.md`](../07-financial-machine-learning/calibration.md)) |
| Vol | QLIKE, MSE on RV proxies |

### Diebold–Mariano and friends

Compare models on loss differentials with dependence-robust inference. Still secondary to pre-registration and multiple-testing control when many models were tried.

### Non-stationarity

Skill can be episodic. Report metrics by regime strata and by era—not one eternal Sharpe of forecast errors.

---

## Mathematical View

### Proper scoring rules

A scoring rule \(S(P,y)\) is proper if the expected score is optimized by issuing the true distribution. Log score \(S(P,y)=-\log p(y)\) and CRPS are standard. Improper scores encourage hedged dishonest forecasts.

### Decomposition intuition

Skill = improvement vs baseline. Reliability vs resolution decompositions (Murphy for probabilistic forecasts) help diagnose calibration vs sharpness tradeoffs.

### Multi-horizon

Joint multi-horizon forecasts need coherent paths (or honest independence assumptions). Sampling full paths is often better for strategy MC than stitching marginal quantiles.

---

## Financial applications

- Return / vol / volume predictive distributions  
- Baseline gates for ML and foundation models  
- Inputs to Monte Carlo and risk  

---

## Failure modes

1. Shuffled CV  
2. Tuning on the test era  
3. Reporting only the horizon that worked  
4. Claiming foundation-model supremacy without classical baselines  
5. Confusing forecast skill with fillable alpha  

---

## Robber Baron use case (PLANNED)

**Intent:** Forecast evaluation service: registered metrics, baseline requirements, era-stratified reports, archive bundles. ML may not bypass this layer (ADR-008 / ADR-010 intent).

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../06-machine-learning/model-selection.md`](../06-machine-learning/model-selection.md)  
- [`../07-financial-machine-learning/probability-forecasting.md`](../07-financial-machine-learning/probability-forecasting.md)  
- [`../07-financial-machine-learning/walk-forward-validation.md`](../07-financial-machine-learning/walk-forward-validation.md)  

---

*Issue a law for tomorrow. Score it when tomorrow becomes yesterday.*
