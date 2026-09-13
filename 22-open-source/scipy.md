# SciPy

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** BSD-style — **verify before vendoring**  
> **Stack position:** Scientific algorithms above NumPy  
> `NumPy → **SciPy** → pandas/Polars → statsmodels → scikit-learn → Robber Baron`

---

## Simple View

SciPy is the **numerical toolbox** that sits on NumPy: optimization, interpolation, special functions, sparse linear algebra, signal processing helpers, statistical distributions, and integration/ODE utilities.

Robber Baron should call SciPy for **generic numerical problems** and keep **finance semantics** (calendars, contracts, PIT joins, strategy rules) in Robber Baron layers—or in QuantLib when pricing infrastructure is chosen.

> **IMPORTANT**
> SciPy is not a pricing library and not a substitute for QuantLib calendars, day-count conventions, or instrument graphs.

---

## Purpose

SciPy (Virtanen et al., 2020, *Nature Methods*; continuum from early SciPy community work) packages battle-tested algorithms so researchers do not reimplement:

- Nonlinear optimization (`scipy.optimize`)
- Interpolation and smoothing
- Special functions (normals, Bessel, etc.)
- Sparse eigenvalue / linear solvers
- Statistical distribution objects (`scipy.stats`)
- Numerical integration and basic ODE/SDE stepping aids (with care)

For Robber Baron research: calibration objectives, distributional transforms, and numerical building blocks.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Trusted solvers | Documented methods with known failure modes |
| NumPy-native | Same mental model as array stack |
| Broad coverage | One dependency for many research chores |
| Distribution zoo | Quick baselines before custom forecast objects |
| Sparse tools | Factor models / large covariance sketches |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Broad/legacy APIs | Multiple ways to call similar solvers; need project conventions |
| Not finance DSL | Easy to mis-specify day counts or business calendars “by hand” |
| Convergence theater | Optimizer “success” ≠ economically meaningful calibration |
| Not QuantLib | Curves, schedules, American early exercise trees live elsewhere |
| Stats overlap | `scipy.stats` vs statsmodels vs bespoke RB metrics—pick deliberately |

> **WARNING**
> A calibration that minimizes RMSE to mid prices can still be useless under transaction costs, discrete hedging, or wrong measure. SciPy optimizes the objective you wrote—not the objective you meant.

---

## License (careful)

- **Commonly cited:** BSD-style (permissive).
- **Verify** the LICENSE for the pinned release; retain copyright notices.
- Compatible in spirit with the planned permissive core stack; still not legal advice.

See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Use `scipy.stats` for textbook distributions; `optimize.minimize` for small parameter fits; interpolation for smooth curves in notebooks.

### Level 2 — Practical

- Wrap optimizer calls with **explicit bounds**, multiple starts, and logged convergence codes.
- Separate **market calibration** (fit to prices) from **predictive fitting** (fit under \(P\) for forecasts)—do not mix silently.
- Prefer SciPy special functions over hand-rolled normal CDFs in production-bound prototypes.

### Level 3 — Deep

- Choose algorithms by problem structure (least-squares vs general NLP vs global search).
- Pair local SciPy fits with **Optuna** only when hyperparameters are truly outer-loop; avoid nested optimism without validation.
- Profile Jacobian/Hessian costs before celebrating “fast calibration.”

---

## Architecture lessons

1. **Proven solvers + domain wrappers.** Robber Baron should own the objective function’s economic meaning; SciPy owns the steps.
2. **Document convergence criteria** in research artifacts (iteration counts, gradient norms, restart seeds).
3. **Do not hide failures.** A failed optimize is a result; coercing it into a “best effort” parameter set without flags is misconduct.
4. **Boundary with QuantLib:** numerical kernels here; instrument schedules/pricing engines there ([quantlib.md](22-open-source/quantlib)).

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Vol / model calibration objectives | High |
| Numerical utilities for MC post-processing | High |
| ODE/SDE helpers for pedagogy / small sims | Medium (Rust may own heavy path gens later) |
| Sparse factor algebra | Medium |

**Stack role:** immediately above NumPy; below tabular and ML layers.

---

## What NOT to duplicate

- One-off BFGS / L-BFGS / Nelder–Mead clones
- Special functions already in SciPy
- Ad-hoc quadrature when `integrate` suffices
- Yet another normal PDF/CDF without numerical justification

---

## Relevance

**High.** SciPy is the default answer to “do we need a custom numerical method?” until profiling or domain constraints say otherwise.

Related: [numpy.md](22-open-source/numpy), [statsmodels.md](22-open-source/statsmodels), [quantlib.md](22-open-source/quantlib), [`../09-options/calibration.md`](../09-options/calibration.md).

---

## References (pointers)

- Virtanen, P., et al. (2020). SciPy 1.0: Fundamental algorithms for scientific computing in Python. *Nature Methods*.
- Official SciPy documentation (OFFICIAL-DOCUMENTATION).
