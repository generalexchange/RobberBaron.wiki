# DuckDB

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** MIT (commonly stated) — **verify before vendoring**  
> **Stack position:** Optional local analytical SQL engine (beside pandas/Polars)

---

## Simple View

DuckDB is an **in-process analytical database**—roughly “SQLite for analytics”—with excellent Parquet/CSV performance and SQL expressiveness for local research.

Robber Baron can use DuckDB as a **query helper** over research lakes without standing up a heavy warehouse.

> **NOTE**
> DuckDB does not replace Floppydisk (**EXTERNAL**) as canonical market-state authority. It is a compute/query tool over data you already trust.

---

## Purpose

DuckDB (Raasveldt & Mühleisen; CWI origin—cite project docs) provides:

- Columnar vectorized SQL execution embedded in-process
- Direct query over Parquet/Arrow
- Joins, window functions, aggregations at serious speed on a laptop
- Bindings for Python/R/etc.

Role: local analytics, feature pre-aggregations, reproducible SQL transforms.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| SQL clarity | Reviewable transforms |
| Parquet-native | Fits modern data layout |
| Zero heavy ops | No cluster required for many studies |
| MIT culture | Permissive (verify) |
| Interop | Export to pandas/Polars/NumPy |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Not a feature store | No PIT catalog semantics built-in |
| Concurrent write patterns | Know embedded DB limits |
| SQL leakage | Windows can still peek at future rows if authored badly |
| Team SQL literacy | Inconsistent dialect skills |
| Not streaming trading DB | Wrong tool for exchange gateways |

> **WARNING**
> `JOIN` without as-of semantics is still the #1 way smart people leak. SQL makes leakage look official.

---

## License (careful)

- **Commonly cited:** MIT.
- Verify pinned LICENSE; retain notices.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

`SELECT` aggregates from Parquet bars for EDA; export small frames to pandas.

### Level 2 — Practical

- Store research extracts as versioned Parquet; SQL views encode feature stages.
- Keep timezone and trading-calendar joins explicit.
- Snapshot the SQL text into experiment metadata.

### Level 3 — Deep

- Compare DuckDB vs Polars lazy for the same plan—choose clarity vs habit.
- Use DuckDB for large as-of join experiments *with tests* against known PIT fixtures.
- Do not invent a second source of truth parallel to Floppydisk contracts.

---

## Architecture lessons

1. **SQL as documentation** can beat opaque dataframe chains—if reviewed.
2. **Embedded analytics** reduces premature distributed complexity (Ray/Dask).
3. **Data version + query text** are co-equal reproducibility inputs.
4. **Separation:** query engine ≠ market-data service.

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Local research analytics | Optional high |
| Parquet lake tooling | Optional high |
| Canonical store | No (Floppydisk EXTERNAL) |

---

## What NOT to duplicate

- Mini SQL engines
- One-off Parquet readers already covered by DuckDB/Arrow
- “RB Warehouse” mythology before data contracts exist

---

## Relevance

**High optional** for research I/O and analytics ergonomics.

Related: [pandas.md](22-open-source/pandas), [polars.md](22-open-source/polars), [`../02-floppydisk/`](../02-floppydisk/).

---

## References (pointers)

- DuckDB documentation (OFFICIAL-DOCUMENTATION).
- Raasveldt, M., & Mühleisen, H. — DuckDB papers / project materials (cite specific paper when quoting claims).
- Apache Parquet / Arrow docs — storage layer companions.
