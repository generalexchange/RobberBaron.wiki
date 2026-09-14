# Case Study: Market Regime Clustering

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

Can unsupervised regime clustering on macro and market features produce **stable, actionable** labels for Robber Baron model selection—or do clusters mostly relabel volatility with hindsight fragility?

---

## DATA

- **Panel (synthetic):** 20 features × weekly frequency, 2005–2024  
- **Features:** VIX level & change, credit spread, yield curve slope, momentum, realized vol, USD trend, oil return, equity skew proxy  
- **Standardization:** rolling z-score (52-week) to reduce level nonstationarity  
- **Ground truth (for evaluation only):** NBER recession dates, known crisis windows — **not** used in clustering

---

## HYPOTHESIS

A 3-state Gaussian mixture or HMM on standardized features separates **calm**, **stressed**, and **crisis** weeks with interpretable centroids, but cluster IDs **permute across refits** and strategies keyed to clusters overfit without strict walk-forward discipline.

---

## FEATURES

| Feature | Regime signal (qualitative) |
|---------|------------------------------|
| VIX z-score | Fear / vol regime |
| IG–HY spread change | Credit stress |
| 10Y–2Y slope | Growth / policy |
| 12-1 equity momentum | Trend |
| Realized corr (cross-asset) | Contagion |
| Skew index proxy | Tail pricing |

---

## MODEL

**Primary (illustrative):** Gaussian Mixture Model, \(K=3\), full covariance per component, EM initialization × 10 seeds.

**Alternative:** Hidden Markov Model with Gaussian emissions and transition matrix smoothing.

**Label mapping (post-hoc, stable naming):** sort components by mean VIX centroid → {Calm, Stressed, Crisis}.

---

## BASELINE

1. **VIX threshold rules** — VIX &gt; 25 = stress  
2. **Markov switching on vol only** — univariate  
3. **Random state assignment** — sanity null  
4. **No regime** — single global model

---

## TRAINING

- **Fit window:** rolling 104 weeks, refit every 4 weeks  
- **Component count:** select \(K \in \{2,3,4\}\) via BIC on train only  
- **Synthetic chosen \(K\):** 3 (BIC elbow)  
- **Seed stability:** require &gt;80% week-label agreement across 10 EM inits (illustrative)

---

## VALIDATION

- **Temporal stability:** Adjusted Rand Index vs prior month labels  
- **Economic interpretability:** centroid profiles documented  
- **Predictive utility:** do clusters improve **vol forecast** vs global GARCH? (not strategy Sharpe alone)  
- **Permutation test:** shuffle time → BIC should prefer fewer states

---

## BACKTEST

*Utility backtest: regime-conditional vol forecast, not trading alpha.*

| Approach | QLIKE (vol forecast) | Crisis week recall |
|----------|------------------------|---------------------|
| Global GARCH | 0.412 | 62% |
| VIX rule | 0.398 | 71% |
| GMM \(K=3\) | 0.385 | 78% |
| HMM \(K=3\) | 0.381 | 81% |

GMM/HMM modestly improve vol forecast scores in synthetic run; gains are **small** vs complexity.

---

## OOS

- **OOS:** 2019–2024 with refit schedule frozen from protocol  
- **QLIKE delta:** HMM beats global GARCH by 0.018 OOS (narrowing vs IS 0.031)  
- **Label churn:** 22% of weeks change label vs previous month — operational hazard for strategy switching

---

## MONTE CARLO

- Bootstrap feature paths; refit GMM → distribution of centroid shifts  
- **Illustrative:** crisis component mean VIX centroid 95% CI [28, 34] — wide uncertainty  
- Simulate strategy that switches models by regime → turnover and whipsaw costs dominate (synthetic)

---

## RISK

- **Regime misclassification** at transitions — worst time to be wrong  
- **Feature leakage** if future macro revisions used  
- **Overinterpretation** — clusters are descriptive, not causal  
- **Strategy proliferation** — 3 regimes × 5 models = 15 implicit strategies (multiple testing)

---

## SENSITIVITY

| Change | Effect |
|--------|--------|
| \(K=4\) | Finer splits; BIC ↑; label churn ↑ |
| Weekly → daily | Noise ↑; EM unstable without smoothing |
| Drop skew feature | Crisis recall −6% (illustrative) |
| HMM transition damping | Smoother paths; lagged crisis entry |

---

## RESULT

**Conceptual finding:** Regime clustering helps Robber Baron **organize model diagnostics and conditional forecasts** when labels are stable and mapped to economic stories. It is dangerous as a **direct strategy switch** without OOS utility proof and churn controls.

---

## LIMITATIONS

- Unsupervised labels have no ground truth  
- Centroid shift makes long historical regime series non-comparable  
- Macro features revise; point-in-time database required  
- Clusters correlate with vol level — redundant with simpler vol filters

---

## REPRODUCIBILITY

Store: feature list, scaler windows, \(K\), seed, EM logs, centroid tables, and label mapping rule. Version regime series as `regime_v3` not "the regime."

See [`../05-time-series/regime-switching.md`](05-time-series/regime-switching), [`../20-case-studies/regime-change.md`](regime-change).

---

## CONCLUSION

Market regime clustering is a **research organization tool** in Robber Baron—useful for conditional validation and narrative coherence, not a standalone alpha source. Pair with simple vol baselines and measure label churn.
