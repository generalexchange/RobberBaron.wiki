# Open-Source Comparison Matrix

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH survey  
> Licenses: **verify before vendoring** unless noted as checked this pass.  
> No fake benchmarks. No “Goldman Sachs-grade” rhetoric. GS Quant is an architectural reference only—**not affiliated with Goldman Sachs**.

---

## Simple View

Robber Baron should **compose** mature libraries and reserve original engineering for domain claims: forecast distributions, Monte Carlo uncertainty, strategy selection, and validation integrity.

```text
NumPy → SciPy → pandas / Polars → statsmodels → scikit-learn → Robber Baron
```

Optional rungs (boosting, DL, SQL, HPO, scale, pricing, study references) attach beside this spine—not instead of it.

---

## Master matrix

| Project | Layer | Typical role | License (common / noted) | Robber Baron posture | Duplicate? |
|---------|-------|--------------|--------------------------|----------------------|------------|
| NumPy | Array | Foundation arrays | BSD-style — verify | **Depend** | Never arrays |
| SciPy | Scientific | Optim / stats / special | BSD-style — verify | **Depend** | Never solvers casually |
| pandas | Tabular | Research wrangling | BSD-style — verify | **Depend** (or Polars) | Never DataFrame core |
| Polars | Tabular | Fast DataFrames | MIT — verify | Optional depend | Never DataFrame core |
| statsmodels | Stats | Econometrics / TS baselines | BSD-style — verify | Depend for baselines | Never OLS-for-sport |
| scikit-learn | ML | Classical ML API | BSD-style — verify | **Depend** | Never estimator zoo |
| PyTorch | DL | Deep nets / autograd | BSD-style — verify | Optional depend | Never tensor runtime |
| XGBoost | ML | Boosted trees | Apache-2.0 — verify | Optional depend | Never boosting engine |
| LightGBM | ML | Boosted trees | MIT — verify | Optional depend | Never boosting engine |
| JAX | AD / accel | Functional transforms | Apache-2.0 — verify | Experimental option | Never XLA frontend |
| DuckDB | Query | Local analytics SQL | MIT — verify | Optional I/O helper | Never SQL engine |
| MLflow | Ops | Experiment tracking | Apache-2.0 — verify | Optional research ops | Avoid homebrew run DB |
| Optuna | HPO | Hyperparameter search | MIT — verify | Optional | Avoid undocumented grids |
| Ray | Distributed | Scale Python workloads | Apache-2.0 — verify | Optional later | Avoid custom clusters |
| Dask | Parallel | Parallel pandas/arrays | BSD-style — verify | Optional | Avoid third dataframe |
| QuantLib | Quant | Pricing / curves / calendars | **BSD-3-Clause / modified BSD** (quantlib.org) | Integrate **selectively** | Never day-count DIY |
| GS Quant | Quant | Instruments, risk, data interfaces | **Apache-2.0** (checked this pass) | **Study** architecture; optional interop later | Never clone+rebrand |
| Backtesting toolkits | Backtest | Event-driven sims | varies — verify | Study patterns; don’t outsource integrity | Don’t wrap as identity |

---

## Practical View — Choosing among siblings

### Tabular: pandas vs Polars vs DuckDB

| Need | Lean toward |
|------|-------------|
| Ecosystem / teaching / sklearn glue | pandas |
| Large eager/lazy wrangling in Python | Polars |
| SQL-shaped analytics on Parquet | DuckDB |
| Canonical market state | Floppydisk (**EXTERNAL**), not these |

### Learners: sklearn vs boosting vs PyTorch/JAX

| Need | Lean toward |
|------|-------------|
| Default classical ML + pipelines | scikit-learn |
| Strong tabular nonlinear baselines | XGBoost or LightGBM (pick one primary) |
| Representation / sequence deep models | PyTorch (default DL candidate) |
| Functional AD experiments | JAX (experimental) |

### Scale: none vs Dask vs Ray

| Need | Lean toward |
|------|-------------|
| Fits in laptop with Polars/DuckDB | **None** |
| Chunked dataframe/array graphs | Dask |
| Task/actor fan-out of experiments | Ray |

### Quant domain: QuantLib vs GS Quant vs Robber Baron

| Need | Lean toward |
|------|-------------|
| Calendars, day counts, many vanilla engines | QuantLib |
| Packaging / domain-object study | GS Quant (study) |
| Forecast → MC → strategy → validation claims | **Robber Baron** (PLANNED native) |

---

## Deep View — Decision heuristics

1. **If a foundational library exists, compose it.** Reimplementation requires an ADR and a failing benchmark against the incumbent.  
2. **Baselines before capacity.** statsmodels/sklearn before deep nets.  
3. **Correctness before clusters.** Ray/Dask after PIT tests pass.  
4. **License verify on pin.** “Commonly MIT/Apache” is not a substitute for reading `LICENSE`.  
5. **No vanity deps.** Every optional library needs a use-case owner.  
6. **Brand firewall.** Studying GS Quant does not change Robber Baron’s name, claims, or affiliation status.

---

## Stack slogan

Compose upward toward Robber Baron domain logic; duplicate downward only with strong reason.

---

## See also

Per-library pages in this folder; [license-analysis.md](22-open-source/license-analysis); [gs-quant-case-study.md](22-open-source/gs-quant-case-study).

---

## References (pointers)

- Project documentation for each row (OFFICIAL-DOCUMENTATION).  
- Harris et al. (2020) NumPy; Virtanen et al. (2020) SciPy; Pedregosa et al. (2011) sklearn; Chen & Guestrin (2016) XGBoost; QuantLib / GS Quant project license statements.
