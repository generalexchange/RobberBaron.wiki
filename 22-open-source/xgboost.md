# XGBoost

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** Apache-2.0 (commonly stated; **verify before vendoring**)  
> **Stack position:** Optional gradient-boosted trees (tabular ML workhorse)

---

## Simple View

XGBoost is a scalable **gradient boosting** system that remains a default strong learner on many tabular problems. In financial research it often sits between linear baselines and deep nets.

Robber Baron may use it for **nonlinear tabular forecasts**—with purged validation and skepticism toward feature importance theater.

---

## Purpose

XGBoost (Chen & Guestrin, 2016, KDD) provides:

- Regularized gradient-boosted trees
- Efficient training on large tabular datasets
- Rank/objective flexibility; early stopping
- Feature importance and interaction tooling (interpret with care)

It operationalizes the boosting lineage popularized by Friedman (2001).

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Tabular performance | Strong baseline/challenger vs linear models |
| Regularization knobs | Shrinkage, column/row subsampling |
| Speed / scale | Practical on sizable feature panels |
| Ecosystem maturity | Widely documented; sklearn-like wrappers |
| Apache-2.0 culture | Generally integration-friendly (still verify) |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Easy to overfit | Deep trees + fishing via Optuna |
| Importance ≠ causality | Gain/cover plots seduce storytelling |
| Non-smooth outputs | Stepwise predictions; careful for some hedges |
| Stationarity blind | Boosting will fit regimes you didn’t name |
| Leakage amplifier | Bad features become confident nonsense |

> **WARNING**
> Hyperparameter search on the same test fold used for reporting is still overfitting—even if the model is XGBoost and the chart is pretty.

---

## License (careful)

- **Commonly cited:** Apache-2.0.
- Keep NOTICE/attribution; verify pinned release.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Compare XGBoost classifier/regressor to logistic/Elastic Net under one walk-forward split.

### Level 2 — Practical

- Early stopping on a **purged** validation fold.
- Cap search spaces; pre-register primary metric (e.g., cost-adjusted utility, not raw AUC alone).
- Export leaf/feature diagnostics as secondary artifacts only.

### Level 3 — Deep

- Monotone constraints when domain knowledge justifies them.
- Quantile regression objectives for distributional forecasts.
- Stress across regimes; do not trust a single bull-market fit.

---

## Architecture lessons

1. **Boosting is a learner, not a strategy.**
2. **Pair with Optuna carefully**—outer-loop HPO needs nested validation ([optuna.md](22-open-source/optuna)).
3. **LightGBM vs XGBoost:** evaluate empirically; don’t dual-maintain forever without reason ([lightgbm.md](22-open-source/lightgbm)).
4. **RB owns labels, costs, and validation**; XGBoost owns trees.

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Tabular direction / vol / return forecasts | Optional high |
| Meta-labeling style stages | Optional (conceptual; validate hard) |
| Mandatory depend | No |

---

## What NOT to duplicate

- Homegrown boosted-tree engines
- Custom histogram builders “for finance” without benchmarks against XGBoost/LightGBM

---

## Relevance

**High optional** for classical financial ML feature sets.

Related: [lightgbm.md](22-open-source/lightgbm), [scikit-learn.md](22-open-source/scikit-learn), [optuna.md](22-open-source/optuna), [`../07-financial-machine-learning/`](../07-financial-machine-learning/).

---

## References (pointers)

- Chen, T., & Guestrin, C. (2016). XGBoost: A Scalable Tree Boosting System. *KDD*.
- Friedman, J. H. (2001). Greedy Function Approximation: A Gradient Boosting Machine. *Annals of Statistics*.
