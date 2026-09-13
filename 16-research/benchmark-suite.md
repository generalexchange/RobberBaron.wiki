# Benchmark Suite

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`financial-benchmarks.md`](16-research/financial-benchmarks), [`../15-model-validation/baselines.md`](../15-model-validation/baselines.md), [`performance-benchmarking.md`](16-research/performance-benchmarking)

---

## Simple View

The **benchmark suite** is a versioned collection of tasks, datasets (snapshots), metrics, and baselines used to compare models/strategies fairly inside Robber Baron.

---

## Practical View

### Suite contents (intent)

- Task definitions (forecast, ranking, strategy eval)  
- Frozen data snapshot refs  
- Metric specs  
- Baseline implementations  
- Compute budgets per task  
- Changelog of suite versions  

> **WARNING**
> Training on the benchmark’s test folds destroys the benchmark. Use nested discipline.

Separate **scientific benchmarks** (skill) from **engineering benchmarks** (runtime)—see [`performance-benchmarking.md`](16-research/performance-benchmarking).

---

## Mathematical View

Suite \(v\) defines tasks \(\{T_j\}\) with scores \(S_j\). Leaderboards are \(\arg\mathrm{sort}\, S_j\) under protocol—not claims of live profitability.

---

## Related pages

- [`experiment-comparison.md`](16-research/experiment-comparison)  
- [`../15-model-validation/model-comparison.md`](../15-model-validation/model-comparison.md)  

---

*Version the exam—don’t rewrite it after grading.*
