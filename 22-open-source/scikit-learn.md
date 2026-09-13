# scikit-learn

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** BSD-style — **verify before vendoring**  
> **Stack position:** Classical machine learning API  
> `NumPy → SciPy → pandas/Polars → statsmodels → **scikit-learn** → Robber Baron`

---

## Simple View

scikit-learn is the **standard classical ML toolkit** in Python: consistent `fit` / `predict` / `predict_proba` APIs, pipelines, metrics, cross-validation utilities, and a huge library of supervised and unsupervised methods.

For Robber Baron, sklearn is the default home for **non-deep** learners and for **pipeline hygiene**—with the hard caveat that finance needs purged/embargoed CV, not naive K-fold.

> **IMPORTANT**
> ADR-008 stance: ML is a **forecast engine**, not a trade oracle. sklearn outputs become forecast objects → strategies → risk → validation—not instant orders.

---

## Purpose

scikit-learn (Pedregosa et al., 2011, *JMLR*; lineage from INRIA / scikit-learn community) provides:

- Linear models, trees, ensembles, SVMs, neighbors, naive Bayes, etc.
- Preprocessing, pipelines, feature selection helpers
- Model selection and metrics
- A vocabulary shared across industry and academia (Hastie, Tibshirani & Friedman, 2009)

It is the last general-purpose rung before Robber Baron domain logic.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| API consistency | Swappable estimators under one protocol |
| Pipelines | Encode preprocessing as code, not folklore |
| Metrics library | Starting point—then add finance metrics |
| Education | Onboarding and baseline ML literacy |
| Interop | NumPy/pandas in; arrays out |

---

## Weakness

| Weakness | Risk |
|----------|------|
| IID CV defaults | Standard `KFold` leaks in time series |
| Not deep learning | Use PyTorch/JAX for representation-heavy models |
| Not finance-native | No PIT dataset objects; no options payoff layer |
| Metric mismatch | Accuracy/AUC ≠ economic utility |
| Overfit ergonomics | Grid search makes fishing easy |

> **WARNING**
> `cross_val_score` with random folds on overlapping labels is a classic financial ML self-own. Prefer purged CV / walk-forward ideas (López de Prado, 2018; ADR-010).

---

## License (careful)

- **Commonly cited:** BSD-style (permissive).
- **Verify** pinned LICENSE; retain notices.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Train logistic regression / random forest on a small feature set; report out-of-sample metrics with a time-aware split.

### Level 2 — Practical

- Wrap all transforms in `Pipeline` / `ColumnTransformer` equivalents so production prototypes cannot “forget scaling.”
- Replace naive CV with **walk-forward** or purged schemes implemented *around* sklearn estimators.
- Prefer probability outputs + calibration checks when feeding strategy engines ([`../07-financial-machine-learning/calibration.md`](../07-financial-machine-learning/calibration.md)).

### Level 3 — Deep

- Custom scorers tied to utility (cost-adjusted), not vanity metrics.
- Meta-estimators and stacking only under strict nested validation.
- Export model cards: features, training window, seed, data version, rejection criteria.

---

## Architecture lessons

1. **Estimator protocol is a gift**—Robber Baron domain wrappers should accept sklearn-like interfaces where practical.
2. **CV is policy**, not a sklearn default to swallow whole.
3. **Compose upward:** sklearn predicts; Robber Baron interprets distributions, sizes risk, and validates.
4. **Do not fork sklearn**—extend via wrappers.

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Classical ML forecasts | **High / default** |
| Baselines beside boosting | High |
| Feature preprocessing standards | High |
| Final deep models | Low (delegate to PyTorch/JAX) |

**Stack role:** last general ML rung before Robber Baron-owned computation (ADR-002).

---

## What NOT to duplicate

- Internal tree/ensemble implementations already in sklearn (unless moving to XGBoost/LightGBM for scale)
- One-off train/test splitters without time awareness—write *correct* splitters, don’t reinvent estimators
- Parallel metric zoos that disagree with definitions in [`../12-risk/`](../12-risk/)

---

## Relevance

**Very high.** The conceptual stack ends at sklearn precisely so Robber Baron can begin: domain forecasts, Monte Carlo uncertainty, strategy selection, and validation integrity.

Related: [xgboost.md](22-open-source/xgboost), [lightgbm.md](22-open-source/lightgbm), [pytorch.md](22-open-source/pytorch), [`../06-machine-learning/`](../06-machine-learning/), [`../07-financial-machine-learning/`](../07-financial-machine-learning/).

---

## References (pointers)

- Pedregosa, F., et al. (2011). Scikit-learn: Machine Learning in Python. *JMLR*.
- Hastie, T., Tibshirani, R., & Friedman, J. (2009). *The Elements of Statistical Learning*.
- López de Prado, M. (2018). *Advances in Financial Machine Learning*.
- Breiman, L. (2001). Random Forests. *Machine Learning*.
