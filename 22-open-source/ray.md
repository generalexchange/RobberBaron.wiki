# Ray

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** Apache-2.0 (commonly stated) — **verify before vendoring**  
> **Stack position:** Optional distributed Python execution (scale-out)

---

## Simple View

Ray is a framework for **scaling Python workloads**—tasks, actors, tune/RLlib ecosystems, and distributed data patterns. It helps when a single machine cannot host the embarrassingly parallel part of research (many backtests, many MC batches, many HPO trials).

Robber Baron should adopt Ray **only after** single-node correctness exists. Distributed nonsense is still nonsense—just more expensive.

> **WARNING**
> Parallelism multiplies leakage bugs across workers if the dataset contract is wrong.

---

## Purpose

Ray (Moritz et al., 2018, and subsequent system papers; Anyscale-associated OSS) provides:

- Remote functions and actors
- Schedulers for cluster/laptop scaling
- Libraries for tuning and RL (optional; use skepticism in finance RL)
- A way to fan out independent experiments

Role: scale **validated** pipelines, not invent them.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Python-native scale | Keep research code, add distribution |
| Actor model | Stateful workers for heavy resources |
| Apache-2.0 | Generally friendly (verify) |
| Tune ecosystem | Can pair with HPO (still needs nested CV) |
| Flexible deployment | Laptop → cluster path |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Operational complexity | Clusters, networking, observability |
| Failure modes | Partial results, stragglers, seed chaos |
| RLLib temptation | Finance RL literature quality is uneven |
| Overkill | DuckDB/Polars may suffice for a long time |
| Debugging cost | Distributed stack traces |

---

## License (careful)

- **Commonly cited:** Apache-2.0.
- Verify pin + NOTICE; track component licenses.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Do not use Ray until local pipelines pass integrity tests.

### Level 2 — Practical

- Fan out independent walk-forward windows or MC batches with explicit seed streams.
- Centralize logging (MLflow) from workers.
- Cap concurrency to avoid BLAS oversubscription (see NumPy threading notes).

### Level 3 — Deep

- Formalize job graphs: data pull → features → model → MC → metrics.
- Isolate credentialed I/O; workers should not need Marquee-like secrets for RB core.
- Prefer deterministic task boundaries for reproducibility audits.

---

## Architecture lessons

1. **Correctness before scale** (philosophy-aligned).
2. **Seed streams per task** are mandatory for MC (Glasserman, 2003, RNG discipline themes).
3. **Ray vs Dask:** choose based on workload shape ([dask.md](22-open-source/dask)); record ADR.
4. **Domain logic stays in RB**; Ray is plumbing.

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Parallel experiments / MC batches | Optional later |
| Day-one research | Low priority |
| RL trading agents | Discouraged as identity; research-only with extreme skepticism |

---

## What NOT to duplicate

- Custom cluster schedulers
- Ad-hoc multiprocessing soups without observability

---

## Relevance

**Medium optional / later.** Strategic for scale-out; irrelevant to early docs-first phase except as future map.

Related: [dask.md](22-open-source/dask), [optuna.md](22-open-source/optuna), [`../11-monte-carlo/parallel-simulation.md`](../11-monte-carlo/parallel-simulation.md).

---

## References (pointers)

- Moritz, P., et al. (2018). Ray: A Distributed Framework for Emerging AI Applications. *OSDI* (and follow-on Ray papers).
- Ray documentation (OFFICIAL-DOCUMENTATION).
