# GS Quant — Statistics & Econometrics (Study)

> **Status:** EXTERNAL REFERENCE / RESEARCH  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Robber Baron:** [`../04-statistics/`](04-statistics/), [`../05-time-series/`](05-time-series/) — knowledge **PLANNED** in engine.

---

## Simple View

Quantitative finance rests on probability, estimation, and time-series modeling. GS Quant, like most serious Python quant stacks, **does not replace** NumPy, SciPy, pandas, statsmodels, or scikit-learn—it **composes** them and adds **domain-facing wrappers** where public examples show convenience for finance-specific workflows.

Robber Baron should **keep generic statistics in generic libraries** and wrap only what needs financial semantics (labels, leakage guards, point-in-time joins). Study GS Quant to see where wrappers help vs where they obscure.

---

## Practical View

### Layering: generic vs domain statistics

```mermaid
flowchart TB
  subgraph generic [Generic OSS]
    NP[NumPy SciPy]
    PD[pandas Polars]
    SM[statsmodels]
    SK[scikit-learn]
  end
  subgraph domain [Domain layer study]
    GQ[GS Quant stats helpers EXTERNAL]
    RB[Robber Baron financial ML PLANNED]
  end
  generic --> domain
```

Robber Baron rule: **do not reimplement** `numpy.corrcoef` unless there is a financial contract reason (e.g., PIT alignment).

### Common statistical tasks in quant toolkits

| Task | Typical foundation | RB home |
|------|-------------------|---------|
| Descriptive stats | pandas | [`../04-statistics/descriptive-statistics.md`](04-statistics/descriptive-statistics) |
| Correlation / covariance | NumPy, pandas | [`../04-statistics/correlation.md`](04-statistics/correlation) |
| Regression | statsmodels, sklearn | [`../06-machine-learning/regression.md`](06-machine-learning/regression) |
| ARMA / GARCH-class | statsmodels, arch (external) | [`../05-time-series/arima.md`](05-time-series/arima) |
| Distribution fitting | SciPy | [`../04-statistics/`](04-statistics/) |
| Hypothesis tests | scipy.stats | [`../15-model-validation/statistical-validation.md`](15-model-validation/statistical-validation) |
| PCA / factor analysis | sklearn | [`../12-risk/factor-risk.md`](12-risk/factor-risk) |

GS Quant may expose finance-flavored entry points; verify on your pin rather than assuming parity with statsmodels.

### Time series pitfalls (more important than API shape)

| Pitfall | RB mitigation |
|---------|---------------|
| Lookahead in rolling windows | [`../14-backtesting/lookahead-bias.md`](14-backtesting/lookahead-bias) |
| Non-stationarity ignored | [`../05-time-series/stationarity.md`](05-time-series/stationarity) |
| Correlation on levels vs returns | Document transform |
| Regime change treated as noise | [`../05-time-series/regime-switching.md`](05-time-series/regime-switching) |
| Multiple testing | [`../07-financial-machine-learning/multiple-testing.md`](07-financial-machine-learning/multiple-testing) |

### Distributional modeling for MC

Robber Baron Monte Carlo needs explicit laws:

| Input | Question | Study note |
|-------|----------|------------|
| Marginals | Gaussian vs Student-t vs skewed-t | Fat tails matter |
| Dependence | Linear corr vs copula | [`../11-monte-carlo/correlation.md`](11-monte-carlo/correlation) |
| Time dynamics | IID vs GARCH vs HMM | Path structure |
| Calibration window | How much history? | Walk-forward |

GS Quant simulation examples (if present on your pin) may use different defaults—**do not silently adopt**.

### Machine learning boundary

| Belongs in sklearn / RB ML | Belongs in domain wrapper |
|----------------------------|---------------------------|
| Cross-validation mechanics | Purged k-fold with embargo |
| Feature scaling | PIT feature joins |
| Model selection | Leakage audits |
| Metrics | Finance-specific label defs |

See [`../07-financial-machine-learning/`](07-financial-machine-learning/)—this is **native RB**, not something to import wholesale from GS Quant.

### Visualization and exploratory analysis

Public quant packages often ship chart helpers for:

- Return histograms  
- Rolling vol  
- Correlation heatmaps  

Robber Baron **PLANNED**: research reports with honest uncertainty bands—not deterministic oracle charts.

---

## Deep View

### Estimators and uncertainty quantification

Point estimates without confidence intervals mislead in finance. Robber Baron forecast objects should carry **distribution or interval semantics** (**PLANNED**):

```text
  Bad:  "expected return = 8%"
  Good: "forecast median 6%, 90% interval [−12%, +19%], model v3, data as-of T"
```

GS Quant statistical helpers may produce point estimates; RB must elevate **uncertainty** to first-class.

### Copulas and tail dependence (conceptual)

Gaussian copulas underestimate joint tail events (a lesson from 2008 narratives). Study references:

- Embrechts, McNeil, Straumann — copula methods  
- [`../11-monte-carlo/correlation.md`](11-monte-carlo/correlation)

Robber Baron scenario design should **stress tail dependence**, not only linear correlation.

### Cointegration and pairs (research)

Pairs trading literature uses cointegration tests ([`../05-time-series/cointegration.md`](05-time-series/cointegration)). Institutional toolkits may include pairs analytics; RB should validate **out-of-sample** with walk-forward (ADR-010).

### Bayesian vs frequentist strands

Portfolio research (Black-Litterman) has Bayesian interpretation ([goldman-sachs-quantitative-research-case-study.md](goldman-sachs-quantitative-research-case-study)). GS Quant OSS may implement related optimization—**verify separately** from historical paper attribution.

Robber Baron stance: support **multiple inferential frameworks** in docs; pick per ADR when coding.

### Performance and numerical stability

| Issue | Practice |
|-------|----------|
| Ill-conditioned covariance | Shrinkage estimators |
| Near-singular corr matrix | Factor reduction |
| High-dimensional PCA | Regularization |
| Bad scaling in ML | Pipeline inside CV only |

---

## What to integrate vs document only

| Item | Recommendation |
|------|----------------|
| NumPy/pandas/sklearn | **Integrate** (permissive OSS) |
| statsmodels | **Integrate** for classical TS |
| GS Quant stats wrappers | **Study**; optional adapter later |
| Custom RB leakage splitters | **Implement natively** |

Details: [gs-quant-integration-strategy.md](gs-quant-integration-strategy).

---

## Failure modes

| Failure | Symptom |
|---------|---------|
| Statistics theater | Pretty corr matrix on leaked data |
| IID assumption in MC | Underestimated drawdown risk |
| Reimplementing scipy | Maintenance debt |
| Confusing sample vs population | Wrong confidence |

---

## See also

- [gs-quant-scenarios.md](gs-quant-scenarios)  
- [gs-quant-portfolio-analytics.md](gs-quant-portfolio-analytics)  
- [`../04-statistics/README.md`](04-statistics/README)  
- [`../05-time-series/README.md`](05-time-series/README)  
- [`../22-open-source/statsmodels.md`](22-open-source/statsmodels)  
- [`../22-open-source/scikit-learn.md`](22-open-source/scikit-learn)
