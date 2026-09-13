# Open-Source Survey Index

**Section:** `docs/22-open-source/`  
**Product:** Robber Baron  
**As of:** documentation pass 2026-09  
**Status:** RESEARCH / architecture study

---

## Critical disclaimers

- Robber Baron studies **GS Quant** as an **architectural and packaging reference**. It is **not affiliated with or endorsed by Goldman Sachs**.  
- Never copy proprietary GS material. Never say “Goldman Sachs-grade.”  
- License notes below reflect commonly known facts as of this documentation pass; **verify before vendoring**.  
- Verified for this pass: **GS Quant = Apache-2.0** ([github.com/goldmansachs/gs-quant](https://github.com/goldmansachs/gs-quant)); **QuantLib = modified BSD / BSD-3-Clause** ([quantlib.org](https://www.quantlib.org)).

---

## Conceptual stack

```text
NumPy → SciPy → pandas / Polars → statsmodels → scikit-learn → Robber Baron
```

Robber Baron should compose these layers, not reimplement them.

---

## Document map

| Document | Topic |
|----------|-------|
| [comparison-matrix.md](22-open-source/comparison-matrix) | Side-by-side roles |
| [gs-quant.md](22-open-source/gs-quant) | GS Quant overview |
| [gs-quant-case-study.md](22-open-source/gs-quant-case-study) | What Robber Baron can learn |
| [gs-quant-and-open-source-tradition.md](22-open-source/gs-quant-and-open-source-tradition) | OSS tradition context |
| [gs-quant-installation-study.md](22-open-source/gs-quant-installation-study) | Analytics vs Marquee; no credentials |
| [quantlib.md](22-open-source/quantlib) | QuantLib |
| [numpy.md](22-open-source/numpy) | NumPy |
| [scipy.md](22-open-source/scipy) | SciPy |
| [pandas.md](22-open-source/pandas) | pandas |
| [polars.md](22-open-source/polars) | Polars |
| [statsmodels.md](22-open-source/statsmodels) | statsmodels |
| [scikit-learn.md](22-open-source/scikit-learn) | scikit-learn |
| [pytorch.md](22-open-source/pytorch) | PyTorch |
| [xgboost.md](22-open-source/xgboost) | XGBoost |
| [lightgbm.md](22-open-source/lightgbm) | LightGBM |
| [jax.md](22-open-source/jax) | JAX |
| [duckdb.md](22-open-source/duckdb) | DuckDB |
| [mlflow.md](22-open-source/mlflow) | MLflow |
| [optuna.md](22-open-source/optuna) | Optuna |
| [ray.md](22-open-source/ray) | Ray |
| [dask.md](22-open-source/dask) | Dask |
| [backtesting-frameworks.md](22-open-source/backtesting-frameworks) | Backtest libraries |
| [license-analysis.md](22-open-source/license-analysis) | License posture |

---

## Per-project template (used in child pages)

Each library page covers: purpose, strength, weakness, license, architecture lessons, Robber Baron integration potential, what NOT to duplicate, relevance.
