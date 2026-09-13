# LightGBM

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** MIT (commonly stated) — **verify before vendoring**  
> **Stack position:** Optional gradient-boosted trees (fast tabular alternative to XGBoost)

---

## Simple View

LightGBM is a **gradient boosting** framework optimized for speed and memory via histogram-based algorithms and leaf-wise growth. It often competes directly with XGBoost on tabular financial features.

Robber Baron should treat LightGBM as an **optional challenger/peer** to XGBoost—not a second religion.

---

## Purpose

LightGBM (Ke et al., 2017, NeurIPS; Microsoft Research origin) provides:

- Fast gradient-boosted decision trees
- Efficient categorical handling (with care)
- GPU options in some builds
- Sklearn-compatible APIs in common wrappers

Same conceptual role as XGBoost: nonlinear tabular forecasting under RB validation rules.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Training speed | More experiments per compute budget |
| Memory efficiency | Larger feature panels feasible |
| Competitive accuracy | Often neck-and-neck with XGBoost |
| MIT license culture | Permissive (verify) |
| Leaf-wise growth | Can fit complex structure quickly |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Overfit speed | Faster fishing |
| Leaf-wise depth surprises | Need regularization discipline |
| Categorical pitfalls | Encoding leakage if mishandled |
| Parity drift vs XGBoost | Two stacks double maintenance |
| Same finance CV issues | Speed ≠ correct splits |

> **NOTE**
> Prefer one primary boosting library in a given research line unless a controlled bake-off is the point of the study.

---

## License (careful)

- **Commonly cited:** MIT.
- Retain copyright notices; verify pinned LICENSE.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Bake-off vs XGBoost on identical features/splits; report both, pick one for follow-on.

### Level 2 — Practical

- Fix seeds; log `num_leaves`, learning rate, bagging parameters with data version.
- Use early stopping on purged validation.
- Watch categorical feature declarations—silent ordinal encodings can invent order.

### Level 3 — Deep

- Custom objectives aligned to forecast scoring rules.
- Monotonic constraints where economically justified.
- Regime-wise stability checks; document failure slices.

---

## Architecture lessons

1. **Interchangeable learners under one RB protocol** beat tribal library loyalty.
2. **HPO budgets** must be pre-registered to limit selection bias.
3. **Export model + feature list + split definition** as one artifact bundle.
4. **Do not rewrite boosting**—compose.

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Tabular ML forecasts | Optional high |
| Competition with XGBoost | Bake-off tool |
| Mandatory core | No |

---

## What NOT to duplicate

- Another boosted-tree runtime
- Parallel undocumented wrappers that drift from upstream behavior

---

## Relevance

**High optional**, especially when training throughput matters.

Related: [xgboost.md](22-open-source/xgboost), [optuna.md](22-open-source/optuna), [scikit-learn.md](22-open-source/scikit-learn).

---

## References (pointers)

- Ke, G., et al. (2017). LightGBM: A Highly Efficient Gradient Boosting Decision Tree. *NeurIPS*.
- Friedman, J. H. (2001). Gradient boosting foundations.
