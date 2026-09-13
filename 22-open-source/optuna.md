# Optuna

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** MIT (commonly stated) — **verify before vendoring**  
> **Stack position:** Optional hyperparameter optimization (HPO) layer

---

## Simple View

Optuna is a modern **hyperparameter optimization** framework with define-by-run APIs, pruning, and study storage. It makes search easy—which is both its gift and its danger.

Robber Baron may use Optuna to explore model knobs **inside nested validation**, never as a license to torture a single test set.

> **WARNING**
> Unconstrained HPO is automated data snooping (White, 2000; related multiple-testing literature). Pre-register search spaces and evaluation protocols.

---

## Purpose

Optuna (Akiba et al., 2019, KDD) provides:

- Trial suggestion APIs for continuous/categorical params
- Pruners for early-stopping bad trials
- Samplers (TPE and others)
- Dashboard/storage options for study tracking

Role: outer-loop search over learner hyperparameters, feature subset flags, or simulation settings—under RB integrity rules.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Ergonomics | Fast experiment setup |
| Pruning | Saves compute |
| Storage | Parallel workers possible |
| MIT culture | Permissive (verify) |
| Ecosystem | Works with sklearn/boosting/PyTorch hooks |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Selection bias | Best trial ≠ honest OOS expectation |
| Compute temptation | More trials → more false discoveries |
| Metric myopia | Optimizing AUC while trading costs ignored |
| Leakage via CV | Bad splitter + Optuna = confident fiction |
| Study sprawl | Undocumented searches become folklore |

---

## License (careful)

- **Commonly cited:** MIT.
- Verify pinned LICENSE; retain notices.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Small search over 2–4 hyperparameters with a single walk-forward holdout used once for final report (not for repeated selection).

### Level 2 — Practical

- Nested scheme: inner Optuna on purged folds; outer holdout frozen.
- Cap `n_trials`; log entire study.
- Separate **exploration studies** from **reporting studies**.

### Level 3 — Deep

- Multi-objective search (return proxy vs risk proxy)—interpret Pareto carefully.
- Account for multiple testing when many studies share data (Bailey et al. / López de Prado discussions on backtest overfitting).
- Prefer fewer degrees of freedom when data are short.

---

## Architecture lessons

1. **HPO is part of the model** for selection-bias accounting.
2. **Budgets are scientific parameters**, not “until it looks good.”
3. **MLflow + Optuna** pairing can track trials—still need human protocol ([mlflow.md](22-open-source/mlflow)).
4. **Do not optimize execution knobs and forecast knobs in one soup** without naming the hierarchy.

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| ML hyperparameter search | Optional high |
| MC path-count / seed studies | Optional (careful) |
| Mandatory | No |

---

## What NOT to duplicate

- Homegrown Bayesian optimization stacks without reason
- Grid-search sprawl undocumented in YAML/SQL tables

---

## Relevance

**Medium–high optional.** Valuable when disciplined; harmful when used as a Sharpe maximizer.

Related: [xgboost.md](22-open-source/xgboost), [mlflow.md](22-open-source/mlflow), [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md), [`../14-backtesting/data-snooping.md`](../14-backtesting/data-snooping.md).

---

## References (pointers)

- Akiba, T., et al. (2019). Optuna: A Next-generation Hyperparameter Optimization Framework. *KDD*.
- White, H. (2000). A Reality Check for Data Snooping. *Econometrica*.
- López de Prado, M. (2018). *AFML* — backtest overfitting themes.
