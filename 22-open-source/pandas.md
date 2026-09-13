# pandas

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** BSD-style — **verify before vendoring**  
> **Stack position:** Labeled tabular research API  
> `NumPy → SciPy → **pandas / Polars** → statsmodels → scikit-learn → Robber Baron`

---

## Simple View

pandas is the dominant **labeled table and time-series wrangling** library in Python research. Panel joins, resampling, rolling windows, and CSV/Parquet round-trips usually start here.

For Robber Baron, pandas is likely the **default research table API**—with Polars as an optional fast path—until Floppydisk (**EXTERNAL**) supplies canonical market state.

> **IMPORTANT**
> Index discipline is point-in-time discipline. A beautiful merge that peeks into the future is still leakage.

---

## Purpose

pandas (McKinney, 2010 origin; modern maintenance by the pandas development team) provides:

- `DataFrame` / `Series` with labeled axes
- Time indexes, resampling, as-of merges (when used correctly)
- Joins, groupbys, window functions, reshaping
- I/O adapters (CSV, Parquet, etc.)

It is the ergonomic layer between raw arrays and statistical/ML estimators.

---

## Strength

| Strength | Why it matters |
|----------|----------------|
| Ergonomics | Fast iteration for feature hypotheses |
| Time indexes | Natural home for bars and event panels |
| Community knowledge | Examples, books, Q&A density |
| Interop | Feeds statsmodels, scikit-learn, matplotlib ecosystems |
| Expressiveness | Group/window/resample pipelines in few lines |

---

## Weakness

| Weakness | Failure mode |
|----------|--------------|
| Performance cliffs | Large panels become slow or memory-heavy |
| Silent alignment | Index-aligned arithmetic can invent matches you did not intend |
| Mutable APIs | Chained assignment / view-vs-copy surprises |
| Leakage magnet | `shift(-1)`, center-aligned rolling, merge without as-of |
| Not a feature store | No built-in PIT catalog, versioning, or economic metadata |

> **WARNING**
> “It joined cleanly” is not validation. Always ask: *would each row’s features have been knowable at decision time \(t\)?* (López de Prado, 2018, emphasizes label and CV hygiene in financial ML—apply the same paranoia to wrangling.)

---

## License (careful)

- **Commonly cited:** BSD-style (permissive).
- **Verify** pinned release LICENSE; retain notices.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Load bars, set a DatetimeIndex, compute returns with explicit `pct_change` and documented conventions (log vs simple).

### Level 2 — Practical

- Prefer **explicit merge keys** and `merge_asof` with direction constraints over casual `join` on loosely cleaned dates.
- Treat every rolling window as a **causal** window unless research says otherwise—and then label it non-causal.
- Freeze schemas: column names, dtypes, timezone policy (UTC vs exchange local).
- Snapshot inputs to experiment IDs (**PLANNED** tracking).

### Level 3 — Deep

- Know when to drop to NumPy/Polars/DuckDB for hot paths.
- Avoid multi-index gymnastics that only one author understands—future validation will fail.
- Encode corporate actions and surplus/deficit shares as first-class alignment problems, not afterthoughts.

---

## Architecture lessons

1. **Immutable pipeline stages** beat in-place mutation for reproducible research.
2. **as-of timestamps** belong in the join contract, not in tribal notebook knowledge.
3. **Tabular layer ≠ market-state authority.** Floppydisk remains the planned canonical data plane (**EXTERNAL**).
4. **pandas and Polars can coexist**—choose by workload; document the choice per pipeline.

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Feature engineering prototypes | Very high |
| Research report tables | Very high |
| Production feature service | Medium (may move to Polars/DuckDB/Rust later) |
| Direct live trading path | Low (execution is General.exchange — **EXTERNAL**) |

**Stack role:** default labeled table API beside/before Polars.

---

## What NOT to duplicate

- Internal DataFrame implementation
- Yet another CSV parser
- Homegrown time-zone database
- Silent “auto-align on ticker string” frameworks without PIT tests

---

## Relevance

**Very high** for research prototyping and for teaching the stack slogan in human-readable form.

Related: [polars.md](22-open-source/polars), [duckdb.md](22-open-source/duckdb), [`../02-floppydisk/point-in-time-data.md`](../02-floppydisk/point-in-time-data.md), [`../07-financial-machine-learning/leakage.md`](../07-financial-machine-learning/leakage.md).

---

## References (pointers)

- McKinney, W. (2010). Data Structures for Statistical Computing in Python. *Proc. of the 9th Python in Science Conference* (SciPy).
- pandas documentation (OFFICIAL-DOCUMENTATION).
- López de Prado, M. (2018). *Advances in Financial Machine Learning* — leakage / labeling discipline (apply to wrangling).
