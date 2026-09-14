# Optimization in Quantitative Finance

> **Attribution:** Academic models; Used by institutions; Institutional methodologies  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`black-litterman.md`](black-litterman), [`../13-portfolio/portfolio-construction.md`](13-portfolio/portfolio-construction), [`almgren-chriss.md`](almgren-chriss)

---

## Executive Summary

Portfolio construction, hedging, and execution in quant finance reduce to **constrained optimization**: mean-variance, **quadratic programming (QP)**, **conic** formulations (SOC/SDP), **robust** and **stochastic** programs. Robber Baron **PLANNED** portfolio and execution modules must declare **objectives, constraints, and solver choices** explicitly.

---

## Why It Matters

Optimization is where **elegant theory meets messy constraints**:

1. **Long-only, leverage, turnover** limits.
2. **Transaction costs** and **market impact** ([`almgren-chriss.md`](almgren-chriss)).
3. **Robust uncertainty** in \(\mu\) and \(\Sigma\).
4. **Numerical failure** (infeasible, ill-conditioned).

---

## Historical Context

| Era | Milestone |
|-----|-----------|
| 1952 | Markowitz mean-variance |
| 1990s | BL + constraints at scale |
| 2000s | Robust optimization (Goldfarb–Iyengar, etc.) |
| Today | Conic finance, multi-period, ML-informed constraints |

---

## Mathematical Foundation

### Mean-variance (baseline)

$$
\min_w \; \frac{\delta}{2} w^\top \Sigma w - w^\top \mu
$$

Subject to:

$$
\mathbf{1}^\top w = 1, \quad w \ge 0 \text{ (optional)}, \quad A w \le b
$$

### With transaction costs (sketch)

$$
\min_w \; \frac{\delta}{2} w^\top \Sigma w - w^\top \mu + c^\top |w - w_0|
$$

Often linearized or converted to QP with auxiliary variables.

### Robust mean (ellipsoidal uncertainty)

$$
\max_{\mu \in \mathcal{U}} \min_w \; \text{risk}(w, \mu)
$$

where \(\mathcal{U} = \{\mu : (\mu - \hat{\mu})^\top \kappa^{-1} (\mu - \hat{\mu}) \le 1\}\).

### Second-order cone (tracking error)

$$
\| \Sigma^{1/2} (w - w_b) \|_2 \le \tau_{\mathrm{TE}}
$$

SOC constraints for **tracking error** and **risk parity** variants.

### Almgren–Chriss as variational problem

Minimize expected cost + \(\lambda\) × variance of implementation shortfall — calculus of variations → optimal trajectory ([`almgren-chriss.md`](almgren-chriss)).

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(w\) | Portfolio weights |
| \(\mu, \Sigma\) | Expected returns, covariance |
| \(\delta\) | Risk aversion |
| \(w_0\) | Current weights |
| \(c\) | Transaction cost vector |
| \(A, b\) | Linear constraint matrix/bounds |

---

## Assumptions

1. **Convex** problems (QCQP, SOCP) → global optimum.
2. **Known \(\Sigma\)** ( estimation error ignored unless robust).
3. **Frictionless** except modeled costs.
4. **Static** single-period unless multi-period extension.

---

## Intuition

```mermaid
flowchart TB
  OBJ[Objective return - risk - costs] --> QP[QP / SOCP / SDP]
  CON[Constraints long-only leverage sector] --> QP
  BL[Black-Litterman mu PLANNED] --> OBJ
  SIGMA[Covariance Sigma] --> OBJ
  QP --> W[Optimal weights]
  W --> VAL[Sensitivity + validation]
```

**Constraints dominate** real portfolios — unconstrained optima are teaching tools.

---

## Numerical Implementation

> **PLANNED**

| Problem class | Solver family |
|---------------|---------------|
| QP | OSQP, ECOS, commercial MOSEK/Gurobi (**EXTERNAL REFERENCE**) |
| SOCP | ECOS, MOSEK |
| SDP | Rare; factor covariance rank constraints |
| MIQP | Integer constraints (cardinality) — hard |

See [`numerical-methods.md`](numerical-methods).

**Best practices:**

- Scale variables (returns in decimal, not percent).
- Regularize \(\Sigma\) (ridge, shrinkage).
- Warm-start from previous day.

---

## Calibration

- \(\delta\) from risk budget or BL reverse opt
- Cost vector \(c\) from TCA ([`../14-backtesting/execution-assumptions.md`](14-backtesting/execution-assumptions))
- Robust \(\kappa\) from estimation error models

---

## Data Requirements

- \(\mu\) from BL or forecasts ([`black-litterman.md`](black-litterman))
- \(\Sigma\) from factor model or sample
- Constraint definitions (index, ESG, leverage)

---

## Example (ILLUSTRATIVE / SYNTHETIC)

3-asset long-only MV with \(\mu = [0.08, 0.10, 0.06]\), diagonal \(\Sigma\), \(\delta=3\).

QP solution favors asset 2 until bound hits — illustrate **corner solutions**.

**Synthetic** — not allocation advice.

---

## Applications

- Portfolio construction ([`../13-portfolio/`](13-portfolio/))
- Index tracking with TE constraint
- Hedge ratio optimization
- Execution schedule (AC)

---

## Robber Baron Integration (PLANNED)

| Module | Optimization role |
|--------|-------------------|
| Portfolio engine | Daily rebalance QP |
| Risk | TE, factor exposure constraints |
| Execution | AC / multi-period (**PLANNED**) |
| Validation | Constraint feasibility logs |

```mermaid
flowchart LR
  MU[mu_BL PLANNED] --> OPT[Optimizer PLANNED]
  SIG[Sigma PLANNED] --> OPT
  CONS[Constraints PLANNED] --> OPT
  OPT --> POS[Positions PLANNED]
```

---

## Floppydisk Inputs

- Universe membership PIT
- Borrow/short availability flags
- Corporate actions affecting investability

---

## Validation

- KKT residual checks
- Small perturbation of \(\mu\) → weight sensitivity
- Infeasibility diagnostics (which constraint binds)
- OOS turnover and cost realism

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Concentrated weights | \(\mu\) noise + ill-conditioned \(\Sigma\) |
| Infeasible | Conflicting constraints |
| Unstable day-over-day | Unregularized \(\Sigma\) |
| Hidden leverage | Derivatives not in constraint system |

---

## Model Risk

- **Garbage \(\mu\)** dominates — optimize noise ([`black-litterman.md`](black-litterman)).
- **Static optimization** ignores path-dependent costs.
- **Cardinality** approximations mislead.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Portfolio optimizer | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Black-Litterman | [`black-litterman.md`](black-litterman) |
| Almgren–Chriss | [`almgren-chriss.md`](almgren-chriss) |
| Portfolio construction | [`../13-portfolio/portfolio-construction.md`](13-portfolio/portfolio-construction) |

---

## References

- Markowitz, H. (1952). Portfolio selection.
- Boyd & Vandenberghe — *Convex Optimization*.
- Cornuejols & Tütüncü — *Optimization Methods in Finance*.
