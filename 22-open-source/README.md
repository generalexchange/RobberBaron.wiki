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
| [comparison-matrix.md](comparison-matrix) | Side-by-side roles |
| [gs-quant.md](gs-quant) | GS Quant overview |
| [gs-quant-case-study.md](gs-quant-case-study) | What Robber Baron can learn |
| [gs-quant-and-open-source-tradition.md](gs-quant-and-open-source-tradition) | OSS tradition context |
| [gs-quant-installation-study.md](gs-quant-installation-study) | Analytics vs Marquee; no credentials |
| [quantlib.md](quantlib) | QuantLib |
| [numpy.md](numpy) | NumPy |
| [scipy.md](scipy) | SciPy |
| [pandas.md](pandas) | pandas |
| [polars.md](polars) | Polars |
| [statsmodels.md](statsmodels) | statsmodels |
| [scikit-learn.md](scikit-learn) | scikit-learn |
| [pytorch.md](pytorch) | PyTorch |
| [xgboost.md](xgboost) | XGBoost |
| [lightgbm.md](lightgbm) | LightGBM |
| [jax.md](jax) | JAX |
| [duckdb.md](duckdb) | DuckDB |
| [mlflow.md](mlflow) | MLflow |
| [optuna.md](optuna) | Optuna |
| [ray.md](ray) | Ray |
| [dask.md](dask) | Dask |
| [backtesting-frameworks.md](backtesting-frameworks) | Backtest libraries |
| [license-analysis.md](license-analysis) | License posture |

---

## Per-project template (used in child pages)

Each library page covers: purpose, strength, weakness, license, architecture lessons, Robber Baron integration potential, what NOT to duplicate, relevance.
