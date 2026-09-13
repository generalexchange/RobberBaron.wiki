# Dask

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** BSD-style — **verify before vendoring**  
> **Stack position:** Optional parallel computing for arrays/dataframes

---

## Simple View

Dask provides **parallel collections** (Array, DataFrame, Bag) and schedulers that mimic NumPy/pandas APIs for out-of-core and distributed workloads. It is often the first scale step when pandas hurts but a full Ray cluster feels heavy.

Robber Baron may use Dask for **large tabular/array jobs**; it must not become an excuse to skip PIT tests.

---

## Purpose

Dask (Rocklin / Dask community; cite current docs) provides:

- Lazy graphs over chunked arrays and dataframes
- Local and distributed schedulers
- Familiar APIs for pandas/NumPy users
- Integration points with Parquet and HPC-ish workflows

Role: scale wrangling and numeric reductions; not strategy logic.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Familiar APIs | Lower rewrite cost from pandas |
| Out-of-core | Larger-than-RAM panels |
| Flexible scheduling | Threads/processes/distributed |
| BSD-style culture | Permissive (verify) |
| Graph visibility | Encourages thinking in tasks |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Not identical to pandas | Edge-case semantic drift |
| Graph overhead | Small data becomes slower |
| Shuffle costs | Big joins can dominate |
| Debugging complexity | Lazy errors surface late |
| Leakage still easy | Parallel wrong joins |

> **NOTE**
> Prefer DuckDB/Polars for many analytics tasks before introducing a distributed scheduler.

---

## License (careful)

- **Commonly cited:** BSD-style.
- Verify pinned LICENSE; retain notices.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Use Dask delayed/local scheduled map only when profiling proves need.

### Level 2 — Practical

- Partition by time/ticker with documented boundaries.
- Persist intermediate curated Parquet; avoid recomputing giant graphs blindly.
- Validate equivalence vs pandas on sample fixtures.

### Level 3 — Deep

- Distributed clusters with resource annotations for MC vs wrangling queues.
- Compare vs Ray for tasky workloads; pick one primary scale tool via ADR.
- Watch threadpool contention with NumPy BLAS.

---

## Architecture lessons

1. **Chunking strategy is a research contract** (time partitions ↔ walk-forward windows).
2. **Lazy graphs need tests** at collect boundaries.
3. **Scale tools are interchangeable plumbing** under RB domain APIs.
4. **Don’t distributed-wash weak methodology.**

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Large feature wrangling | Optional |
| Array reductions | Optional |
| Early phase | Low–medium |

---

## What NOT to duplicate

- Custom task graphs for problems Dask/Ray already solve
- Parallel dataframe implementations

---

## Relevance

**Medium optional.** A pragmatic scale rung between single-node Polars/DuckDB and heavier Ray deployments.

Related: [ray.md](22-open-source/ray), [pandas.md](22-open-source/pandas), [polars.md](22-open-source/polars), [duckdb.md](22-open-source/duckdb).

---

## References (pointers)

- Dask documentation (OFFICIAL-DOCUMENTATION).
- Rocklin, M. — Dask project materials / SciPy talks (cite specific artifacts when quoting).
