# Python Conventions (PLANNED)

> **Status:** PLANNED engineering conventions  
> **As of:** documentation pass 2026-09  
> **Implementation:** No `pyproject.toml`, packages, or Python packages exist in-repo yet.

---

## Role of Python

Python is the **research home** for Robber Baron (ADR-004): exploration, model training, reference implementations, orchestration, and diagnostic notebooks.

Python is **not** required to remain the sole runtime for every hot path. Profile first; move measured bottlenecks to Rust when justified (ADR-005).

---

## Planned package layout (illustrative)

Paths below are **intent**. They do **not** exist in the repository today.

```text
robber_baron/                 # future top-level package (name TBD)
  features/
  models/
  forecasts/
  options/
  strategies/
  monte_carlo/
  risk/
  validation/
  research/
  io/                         # Floppydisk adapters (EXTERNAL contracts)
```

Identifier prose: **Robber Baron**. Import style (PLANNED): `robber_baron` or `RobberBaron` as decided at first scaffolding—pick one and document it in the first ADR for packaging.

---

## Conceptual dependency stack

Robber Baron research code should sit **above** the scientific stack, not reimplement it:

```text
NumPy → SciPy → pandas / Polars → statsmodels → scikit-learn → Robber Baron
```

| Layer | Role | What not to reinvent |
|-------|------|----------------------|
| NumPy | Arrays, linear algebra primitives | Custom ndarray clones |
| SciPy | Optimization, special functions, stats helpers | Ad-hoc solvers without reason |
| pandas / Polars | Tabular wrangling | One-off DataFrame clones |
| statsmodels | Classical econometrics / TS | Re-deriving OLS/ARIMA from scratch as default |
| scikit-learn | Classical ML estimators & pipelines | Parallel ML framework without need |
| Robber Baron | Finance-specific features, forecasts, MC, strategies, risk, validation | Generic ML toolkit |

See [`../22-open-source/`](../22-open-source/) for licenses and integration notes.

---

## Coding conventions (PLANNED)

| Topic | Convention |
|-------|------------|
| Style | Follow PEP 8; prefer `ruff`/`black`-class tooling once CI exists |
| Types | Gradual typing with `mypy`/`pyright` on public surfaces |
| Time | Timezone-aware UTC internally; explicit exchange calendars at boundaries |
| Randomness | Seeded RNGs; record seed in research artifacts |
| Numerics | Prefer float64 unless a measured reason exists for lower precision |
| I/O | Never hard-code vendor credentials; config + secret store boundaries |
| Leakage | Feature builders must accept as-of timestamps; forbid silent future joins |

---

## Reference implementations

Every non-trivial numerical method that later moves to Rust or Core ML should keep a **Python reference**:

1. Clear mathematical docstring (assumptions, inputs, outputs)  
2. Property tests / golden vectors (when tests exist)  
3. Parity harness comparing accelerated path within documented tolerances  

---

## Notebooks vs libraries

| Artifact | Allowed use |
|----------|-------------|
| Notebook | Exploration, pedagogy, one-off diagnostics |
| Library module | Reusable logic, tested contracts, versioned APIs |

Rule: notebooks may *call* libraries; libraries must not depend on notebooks.

---

## Environment management (PLANNED)

When packaging lands:

- Lock files for reproducible research environments  
- Optional extras: `research`, `ml`, `docs`, `dev`  
- Separate “minimal runtime” extra if a service path appears  

Until then, do not invent fake `pip install robber-baron` instructions as if published.

---

## Related docs

- [`../01-architecture/python-rust-coreml.md`](../01-architecture/python-rust-coreml.md)  
- [rust.md](19-developer/rust), [coreml.md](19-developer/coreml)  
- [`../22-open-source/numpy.md`](../22-open-source/numpy.md) and siblings  

---

*Planned Python conventions for Robber Baron research code.*
