# statsmodels

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** BSD-style — **verify before vendoring**  
> **Stack position:** Econometrics / classical time-series baselines  
> `NumPy → SciPy → pandas/Polars → **statsmodels** → scikit-learn → Robber Baron`

---

## Simple View

statsmodels is the Python home for **classical statistics and econometrics**: OLS/GLS, GLMs, robust methods, time-series models (ARIMA/SARIMAX, VAR), and a culture of **formula APIs + statistical summaries**.

Robber Baron should treat statsmodels as the source of **honest baselines** before celebrating ML lifts.

> **IMPORTANT**
> If a gradient-boosted model cannot beat a carefully specified ARIMA/GARCH or factor residual baseline under the same PIT protocol, the ML story is incomplete.

---

## Purpose

statsmodels (Seabold & Perktold, 2010; ongoing community maintenance) provides:

- Regression families with inference tables
- Time-series estimators widely taught in econometrics
- Diagnostic tests (residuals, specification checks)
- Integration with pandas for formula-style specifications

It answers: “What would a classical statistician estimate on this panel?”

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Baselines | Essential foil for ML claims |
| Inference culture | Standard errors, p-values (with all caveats) |
| TS toolkit | ARIMA/SARIMAX, VAR, some state-space |
| Pedagogical clarity | Matches textbooks (Hamilton, 1994; Hayashi, 2000) |
| Formula API | Transparent covariate specs |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Not modern deep learning | Wrong tool for transformers / large nets |
| Performance | Large panels / heavy CV can be slow |
| API breadth | Multiple interfaces; need project conventions |
| Easy misuse of p-values | Multiple testing & non-stationarity (see financial ML docs) |
| Limited “finance products” | No options surfaces or portfolio engine |

> **WARNING**
> Publishing a table of stars is not Robber Baron validation. Walk-forward, embargo, and economic significance still rule (López de Prado, 2018; ADR-010).

---

## License (careful)

- **Commonly cited:** BSD-style (permissive).
- **Verify** before vendoring; retain notices.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

OLS of forward returns on a few predictors; inspect residuals; refuse to overclaim.

### Level 2 — Practical

- Maintain a **baseline zoo**: ARIMA/GARCH-style vol, simple factor regressions, naive seasonal models.
- Fit baselines under the **same information set** as ML models.
- Log AIC/BIC only as secondary diagnostics—not as trading licenses.

### Level 3 — Deep

- Use state-space formulations carefully when regimes matter; do not confuse filtering with foresight.
- Separate **in-sample coefficient theater** from **out-of-sample forecast distributions**.
- When classical models are wrong but useful, document *which* misspecification you accept.

---

## Architecture lessons

1. **Baselines are part of the product**, not a homework step you skip.
2. **Statistical summaries ≠ strategy evaluation.** Sharpe on a backtest is a different object from a regression \(t\)-stat.
3. **Compose with scikit-learn** for ML; do not force everything into one estimator API.
4. **Domain layer owns labels and costs**; statsmodels owns classical estimators.

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Research baselines | **Mandatory cultural depend** |
| Vol / mean models as foils | High |
| Final production forecaster | Maybe / selective |
| Options pricing | Low (use QuantLib / RB MC) |

**Stack role:** econometric rung before/beside classical ML.

---

## What NOT to duplicate

- Homegrown OLS with incorrect standard errors “for simplicity”
- One-off ADF test copies without tests
- Parallel undocumented ARIMA wrappers that drift from statsmodels results

---

## Relevance

**High** for scientific honesty. Robber Baron’s ML story is only as strong as the baselines it beats.

Related: [scikit-learn.md](22-open-source/scikit-learn), [`../05-time-series/`](../05-time-series/), [`../04-statistics/`](../04-statistics/), [comparison-matrix.md](22-open-source/comparison-matrix).

---

## References (pointers)

- Seabold, S., & Perktold, J. (2010). Statsmodels: Econometric and Statistical Modeling with Python. *Proc. of the 9th Python in Science Conference*.
- Hamilton, J. D. (1994). *Time Series Analysis*.
- Hayashi, F. (2000). *Econometrics*.
- Engle, R. F. (1982); Bollerslev, T. (1986) — ARCH/GARCH lineage for vol baselines.
