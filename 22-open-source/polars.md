# Polars

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** MIT (commonly stated) — **verify before vendoring**  
> **Stack position:** Optional high-performance sibling to pandas  
> `NumPy → SciPy → **pandas / Polars** → statsmodels → scikit-learn → Robber Baron`

---

## Simple View

Polars is a **fast DataFrame library** with a Rust engine and both eager and lazy APIs. It is a serious alternative (or complement) to pandas when wrangling volume or CPU cost dominates research iteration speed.

Robber Baron treats Polars as an **optional depend**: use when justified, do not force the entire ecosystem to rewrite overnight.

---

## Purpose

Polars (authored by Ritchie Vink; community-maintained) aims to provide:

- Columnar DataFrames with strict schemas
- Lazy query plans with projection/predicate pushdown
- Parallel execution over large tables
- Expressive group-by, window, and join operations
- Interop pathways to Arrow / Parquet and, carefully, to pandas

It addresses the “pandas is elegant until the panel is huge” problem.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Speed | Faster feature builds on large histories |
| Lazy plans | Encourages pushdown thinking (compute less) |
| Schema-first | Reduces silent dtype drift |
| Rust engine | Serious performance ceiling without leaving Python UX |
| Growing ecosystem | Arrow-native habits align with modern data lakes |

---

## Weakness

| Weakness | Risk |
|----------|------|
| API ≠ pandas | Porting cost; team literacy split |
| Ecosystem lag | Some stats/ML examples still pandas-first |
| Interop friction | Conversion copies; edge-case dtypes |
| False safety | Fast wrong PIT joins are still wrong |
| Moving APIs | Pin versions; read changelogs |

> **NOTE**
> Performance is not a substitute for `merge_asof` discipline. Leakage at 10× speed is still leakage.

---

## License (careful)

- **Commonly cited:** MIT (permissive; retain copyright notice).
- **Verify** the LICENSE file for the exact version pinned.
- Generally integration-friendly for a planned permissive core; still not legal advice.

See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Use Polars for large CSV/Parquet loads and group aggregations where pandas feels slow; export small frames to pandas only at the ML boundary if needed.

### Level 2 — Practical

- Prefer **lazy** scans for multi-step feature pipelines; collect once.
- Keep timezone and as-of join semantics explicit in code review checklists.
- Establish a team rule: “features computed in Polars; estimators consume NumPy/pandas as documented.”

### Level 3 — Deep

- Design pipelines as **query plans** with known schemas at each stage.
- Benchmark against DuckDB SQL for the same workload ([duckdb.md](22-open-source/duckdb))—sometimes SQL wins on clarity.
- Avoid dual-writing the same feature logic in pandas *and* Polars without tests proving equivalence.

---

## Architecture lessons

1. **Lazy evaluation teaches good dataflow** even if you later implement in Rust.
2. **Schema-first workflows** are cousins of typed domain objects (a GS Quant architectural theme—reference only; not affiliated with Goldman Sachs).
3. **Choose one wrangler per pipeline** to avoid equivalence bugs.
4. **Arrow/Parquet** as interchange reduces “CSV is the integration test.”

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Large historical feature builds | High (optional) |
| Parquet lake analytics beside DuckDB | High |
| Teaching / notebook default | Medium (pandas still ubiquitous) |
| Mandatory core depend | Not assumed—justify per ADR |

**Stack role:** optional performance path in the pandas/Polars slot.

---

## What NOT to duplicate

- Yet another DataFrame library
- A third competing join engine “for options only”
- Silent auto-conversion layers that hide schema breaks

---

## Relevance

**High as optional sibling** to pandas in the conceptual stack. Not mandatory on day one of research tooling, but strategically important for scale.

Related: [pandas.md](22-open-source/pandas), [duckdb.md](22-open-source/duckdb), [comparison-matrix.md](22-open-source/comparison-matrix).

---

## References (pointers)

- Polars documentation and user guide (OFFICIAL-DOCUMENTATION).
- Vink, R. — Polars project authorship (cite current project docs for versioned claims).
- Apache Arrow documentation — columnar interchange context.
