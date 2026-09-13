# NumPy

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** BSD-style (NumPy license) — **verify before vendoring** the pinned version  
> **Stack position:** Foundation of the conceptual stack  
> `NumPy → SciPy → pandas/Polars → statsmodels → scikit-learn → Robber Baron`

---

## Simple View

NumPy is the **array substrate** of the scientific Python ecosystem. Almost everything Robber Baron will eventually compute—features, forecast arrays, Monte Carlo path tensors, risk aggregations—will sit on `ndarray` semantics, even when higher libraries wrap them.

Robber Baron does **not** reimplement arrays. It composes them.

> **IMPORTANT**
> No engine code exists yet. This page records architectural intent: NumPy is a planned **mandatory** research dependency, not a shipped binary claim.

---

## Purpose

NumPy (Harris et al., 2020, *Nature*; lineage from Oliphant and the Numeric/numarray era) provides:

- Homogeneous N-dimensional arrays with explicit dtypes
- Vectorized ufuncs and broadcasting
- Linear algebra, FFT, and random-number primitives
- A stable C-API / buffer protocol that other libraries bind to

In Robber Baron terms: NumPy is the **lowest trusted computational contract** in the Python research path.

---

## Strength

| Strength | Why it matters for Robber Baron |
|----------|----------------------------------|
| Ubiquity | Interop with SciPy, pandas, scikit-learn, PyTorch (CPU tensors), statsmodels |
| Performance primitives | Contiguous memory + BLAS/LAPACK-backed ops beat naive Python loops |
| Ecosystem gravity | Docs, Stack Overflow, textbooks assume NumPy literacy |
| Reproducible RNG module | `numpy.random.Generator` supports seeded research protocols |
| Explicit dtypes | Forces honesty about float32 vs float64 vs integer labels |

---

## Weakness

| Weakness | Failure mode if ignored |
|----------|-------------------------|
| Not domain finance | No calendars, corporate actions, option contracts, or PIT guarantees |
| Vectorized soup | Clever broadcasting can hide off-by-one leakage in panel joins |
| Multithreading surprises | BLAS thread pools can oversubscribe under Ray/Dask/Optuna |
| Memory locality | Large path panels (`n_paths × n_steps × n_assets`) can thrash RAM |
| Silent casting | Mixed int/float ops can mask label bugs |

> **WARNING**
> Speed without protocol is not rigor. A fast Monte Carlo on contaminated features is still contaminated (see philosophy: computation does not eliminate uncertainty).

---

## License (careful)

- **Commonly cited:** BSD-style / NumPy license (permissive, with acknowledgment requirements).
- **Robber Baron policy:** treat as **verify-before-vendoring**. Pin a version, read that version’s `LICENSE.txt`, retain notices in any redistribution.
- Do not assume “BSD” without checking the exact text for the release you ship.

See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple (literacy)

Know `ndarray` shape/dtype, slicing, broadcasting, boolean masks, and seeded RNG. Prefer explicit shapes in research notebooks.

### Level 2 — Practical (research pipelines)

- Store Monte Carlo draws as contiguous arrays with documented axis semantics: e.g. `(path, time, asset)`.
- Keep **feature matrices** and **label vectors** as separate typed arrays with provenance IDs.
- Use `Generator` (not legacy `RandomState`) for new work; record seed + algorithm in experiment metadata (**PLANNED** MLflow-style tracking).

### Level 3 — Deep (systems)

- Understand strides, views vs copies, and when pandas/Polars → NumPy conversion copies.
- Control BLAS threads (`OMP_NUM_THREADS`, `MKL_NUM_THREADS`) when nesting parallelism.
- Prefer float64 for risk aggregations unless profiling proves float32 is safe and validated.

---

## Architecture lessons for Robber Baron

1. **Stable array contracts beat clever objects.** Domain types (instruments, forecasts) should *wrap* arrays, not invent competing matrix classes.
2. **Axis documentation is part of the research contract.** Undocumented tensor layouts cause silent strategy bugs.
3. **RNG policy is validation infrastructure.** Unseeded “exploratory” runs must not become reported results.
4. **Dtype honesty** is a cousin of measure honesty (\(P\) vs \(Q\)): say what you computed.

> **NOTE**
> GS Quant (Apache-2.0; architectural reference only—not affiliated with Goldman Sachs) also sits on the NumPy/pandas ecosystem. Lesson: institutional toolkits still compose foundational OSS rather than replacing it.

---

## Robber Baron integration potential

| Area | Potential | Notes |
|------|-----------|-------|
| Feature tensors | **Mandatory** | Core representation |
| Monte Carlo paths | **Mandatory** | Path generation / aggregation |
| Risk reductions | **Mandatory** | VaR/ES-style sample functionals (**PLANNED**) |
| Interop with Rust | High | Buffer exchange / FFI later; do not duplicate ndarray in Rust without need |

**Conceptual stack role:** floor of the research runtime.

---

## What NOT to duplicate

- Custom matrix / tensor base classes “because finance is special”
- Ad-hoc RNGs without seeding, jump-ahead, or stream splitting policy
- One-off BLAS wrappers already provided via NumPy/SciPy
- Homegrown `mean`/`std` utilities that diverge from well-tested ufuncs without tests

---

## Relevance

**Maximum.** If Robber Baron’s Python research path exists at all, NumPy is underneath it.

Related: [scipy.md](22-open-source/scipy), [pandas.md](22-open-source/pandas), [comparison-matrix.md](22-open-source/comparison-matrix), [`../11-monte-carlo/`](../11-monte-carlo/).

---

## References (pointers)

- Harris, C. R., et al. (2020). Array programming with NumPy. *Nature*.
- Oliphant, T. E. — NumPy lineage / early guides (historical).
- Official NumPy documentation (OFFICIAL-DOCUMENTATION) — pin version when citing APIs.
