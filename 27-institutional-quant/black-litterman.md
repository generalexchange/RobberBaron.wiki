# Black-Litterman Model

> **Attribution:** Academic models (Black & Litterman; He & Litterman exposition)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../13-portfolio/portfolio-construction.md`](13-portfolio/portfolio-construction), [`../13-portfolio/factor-models.md`](13-portfolio/factor-models), [`optimization-quant-finance.md`](optimization-quant-finance)

---

## Executive Summary

The **Black-Litterman (BL)** model combines a **market-implied equilibrium** prior on expected returns with **investor views**, producing a **posterior** expected return vector suitable for mean-variance optimization. It addresses the instability of sample mean estimates and the opacity of ad-hoc expected return inputs.

> **CONCEPTUAL**  
> Robber Baron does **not** implement Black-Litterman today. This page documents the mathematics and planned integration path.

---

## Why It Matters

Mean-variance optimization is hypersensitive to expected returns. Small changes in \(\mu\) can produce extreme weights. Black-Litterman:

1. Anchors returns to a **reverse-optimized equilibrium** consistent with market cap weights.
2. Blends **subjective or model-based views** with explicit confidence.
3. Yields **more stable portfolios** than raw historical means in many institutional workflows.

For Robber Baron, BL is a **PLANNED** bridge between macro/context views (from Floppydisk) and portfolio construction ([`../13-portfolio/`](13-portfolio/)).

---

## Historical Context

| Year | Milestone |
|------|-----------|
| 1990 | Fischer Black, internal GS note (equilibrium returns) |
| 1991–1992 | Black & Litterman published BL framework |
| 1999 | He & Litterman, *Journal of Fixed Income* — accessible derivation |
| 2000s+ | Industry adoption for strategic/tactical asset allocation |

> **RESEARCH NOTE**  
> Multiple BL “variants” exist (tau scaling, view formats, idiosyncratic vs factor views). Robber Baron must pin a **single convention** per research artifact.

---

## Mathematical Foundation

### Mean-variance setup

Let:

- \(w\) = portfolio weights (\(n\) assets)
- \(\Sigma\) = covariance matrix (\(n \times n\))
- \(\mu\) = expected return vector
- \(\delta\) = risk aversion coefficient

Mean-variance utility (sketch):

$$
U(w) = w^\top \mu - \frac{\delta}{2} w^\top \Sigma w
$$

Optimal unconstrained weights (no constraints):

$$
w^* = \frac{1}{\delta} \Sigma^{-1} \mu
$$

### Equilibrium implied returns (reverse optimization)

Given **market capitalization weights** \(w_{\mathrm{mkt}}\) and \(\Sigma\), **implied equilibrium returns** \(\Pi\) satisfy:

$$
\Pi = \delta \Sigma w_{\mathrm{mkt}}
$$

This is the **prior** mean return vector: “if markets are efficient and \(w_{\mathrm{mkt}}\) is optimal for representative investor risk aversion \(\delta\), these are the returns that justify \(w_{\mathrm{mkt}}\).”

### Investor views

Express \(k\) views as:

$$
P \mu = Q + \varepsilon, \quad \varepsilon \sim \mathcal{N}(0, \Omega)
$$

| Symbol | Meaning |
|--------|---------|
| \(P\) | \(k \times n\) pick matrix (which assets/combinations) |
| \(Q\) | \(k \times 1\) view returns |
| \(\Omega\) | \(k \times k\) view uncertainty (often diagonal) |

**Absolute view example:** Asset \(i\) will return 5% → one row of \(P\) is unit vector \(e_i^\top\), entry in \(Q\) is 0.05.

**Relative view example:** Asset A outperforms B by 2% → row has +1 at A, −1 at B, \(Q_1 = 0.02\).

### Prior on returns (BL prior)

BL treats the equilibrium as uncertain around \(\Pi\):

$$
\mu \sim \mathcal{N}(\Pi, \tau \Sigma)
$$

| Symbol | Meaning |
|--------|---------|
| \(\tau\) | Scalar scaling prior uncertainty (typical: 0.01–0.05) |
| \(\tau \Sigma\) | Prior covariance (proportional to asset covariance) |

> **WARNING**  
> \(\tau\) is **not** identifiable from data alone. Sensitivity analysis is mandatory ([`../15-model-validation/sensitivity.md`](15-model-validation/sensitivity)).

### Posterior expected returns

Under standard BL assumptions (normal returns, linear views), the **posterior mean** is:

$$
E[\mu \mid \Pi, P, Q, \Omega] = \left[ (\tau \Sigma)^{-1} + P^\top \Omega^{-1} P \right]^{-1} \left[ (\tau \Sigma)^{-1} \Pi + P^\top \Omega^{-1} Q \right]
$$

Equivalent form (He & Litterman):

$$
\mu_{\mathrm{BL}} = \Pi + \tau \Sigma P^\top \left( P \tau \Sigma P^\top + \Omega \right)^{-1} (Q - P \Pi)
$$

Interpretation: start at equilibrium \(\Pi\), then adjust toward views \(Q\), weighted by view confidence \(\Omega^{-1}\) and asset covariances.

### Posterior covariance (optional)

$$
\Sigma_{\mu \mid \mathrm{views}} = \Sigma + \left[ (\tau \Sigma)^{-1} + P^\top \Omega^{-1} P \right]^{-1}
$$

Used for **uncertainty-aware** optimization; often ignored in basic implementations.

---

## Formula Summary

| Name | Formula |
|------|---------|
| Equilibrium returns | \(\Pi = \delta \Sigma w_{\mathrm{mkt}}\) |
| Prior | \(\mu \sim \mathcal{N}(\Pi, \tau \Sigma)\) |
| Views | \(P\mu = Q + \varepsilon\), \(\varepsilon \sim \mathcal{N}(0,\Omega)\) |
| Posterior mean | \(\mu_{\mathrm{BL}} = \left[ (\tau \Sigma)^{-1} + P^\top \Omega^{-1} P \right]^{-1} \left[ (\tau \Sigma)^{-1} \Pi + P^\top \Omega^{-1} Q \right]\) |

See [`formula-index.md`](formula-index#black-litterman).

---

## Variable Definitions

| Variable | Type | Description |
|----------|------|-------------|
| \(\delta\) | scalar | Risk aversion; sometimes calibrated so unconstrained optimal ≈ \(w_{\mathrm{mkt}}\) |
| \(\Sigma\) | \(n \times n\) | Covariance of returns (often shrinkage or factor model) |
| \(w_{\mathrm{mkt}}\) | \(n \times 1\) | Market cap weights (or benchmark weights) |
| \(\Pi\) | \(n \times 1\) | Implied equilibrium returns |
| \(\tau\) | scalar | Prior scaling (typically ≪ 1) |
| \(P, Q, \Omega\) | matrices | View structure, targets, uncertainties |
| \(\mu_{\mathrm{BL}}\) | \(n \times 1\) | Posterior expected returns for optimizer |

---

## Assumptions

1. Returns (or views on returns) are **multivariate normal** (or treated as such).
2. Equilibrium weights \(w_{\mathrm{mkt}}\) are **observable and meaningful** for the investable universe.
3. \(\Sigma\) is **known** or well-estimated (often more critical than views).
4. Views are **independent** of each other when \(\Omega\) is diagonal.
5. **No transaction costs** in basic BL; extensions add constraints separately.

---

## Intuition

```mermaid
flowchart LR
  MKT[Market weights w_mkt] --> PI[Equilibrium Pi = delta Sigma w_mkt]
  VIEWS[Investor views P,Q,Omega] --> POST[Posterior mu_BL]
  PI --> POST
  SIGMA[Covariance Sigma] --> PI
  SIGMA --> POST
  POST --> OPT[Mean-variance optimizer]
  OPT --> W[Portfolio weights]
```

- Without views (\(\Omega \to \infty\)), \(\mu_{\mathrm{BL}} \to \Pi\) and optimal weights → \(w_{\mathrm{mkt}}\) (under unconstrained MV).
- Very confident views (small \(\Omega\)) pull \(\mu_{\mathrm{BL}}\) strongly toward \(Q\).
- \(\tau\) controls how much the prior \(\Pi\) can move per unit of view evidence.

---

## Numerical Implementation

> **PLANNED** — Robber Baron has no engine code. Sketch for future implementation:

1. **Estimate \(\Sigma\)** — sample cov with shrinkage ([`../13-portfolio/factor-models.md`](13-portfolio/factor-models)) or factor model.
2. **Choose \(\delta\)** — calibrate so \(\frac{1}{\delta}\Sigma^{-1}\Pi = w_{\mathrm{mkt}}\) holds by construction.
3. **Build \(P, Q, \Omega\)** — from research views or forecast engine outputs.
4. **Compute \(\mu_{\mathrm{BL}}\)** — prefer stable linear algebra (Cholesky, avoid explicit \(\Sigma^{-1}\) when possible).
5. **Optimize** — QP with constraints ([`optimization-quant-finance.md`](optimization-quant-finance)).
6. **Validate** — sensitivity to \(\tau\), \(\Omega\), and \(\Sigma\) ([`../15-model-validation/`](15-model-validation/)).

### View uncertainty parameterization

Common heuristic (Idzorek-style):

$$
\Omega_{ii} = \frac{1}{c_i} \left( P (\tau \Sigma) P^\top \right)_{ii}
$$

where \(c_i \in (0,1]\) is view confidence. **Not universal truth** — document chosen rule per artifact.

---

## Calibration

| Parameter | Typical approach |
|-----------|------------------|
| \(\delta\) | Reverse optimization identity; or implied from historical risk premium |
| \(\tau\) | 0.025 common starting point; sweep 0.01–0.10 |
| \(\Sigma\) | 60–252 day window, shrinkage, or factor cov |
| \(\Omega\) | Proportional to \(P(\tau\Sigma)P^\top\), scaled by confidence |

---

## Data Requirements

| Input | Source (PLANNED) |
|-------|------------------|
| Returns history | Floppydisk (**EXTERNAL**) |
| Market cap / float | Floppydisk equity fundamentals |
| Benchmark weights | User or index provider |
| Views | Robber Baron forecast engine, analyst inputs, or scenario library |
| Risk-free rate | Curve / money market (for excess returns conventions) |

Point-in-time requirements: [`temporal-correctness.md`](temporal-correctness), [`../02-floppydisk/point-in-time-data.md`](02-floppydisk/point-in-time-data).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Universe:** 3 assets (A, B, C). **Synthetic** numbers only.

| Parameter | Value |
|-----------|-------|
| \(w_{\mathrm{mkt}}\) | [0.50, 0.30, 0.20] |
| \(\delta\) | 2.5 |
| \(\tau\) | 0.025 |

**Covariance \(\Sigma\) (annualized, synthetic):**

$$
\Sigma = \begin{pmatrix} 0.04 & 0.01 & 0.005 \\ 0.01 & 0.09 & 0.02 \\ 0.005 & 0.02 & 0.0625 \end{pmatrix}
$$

**Equilibrium:**

$$
\Pi = \delta \Sigma w_{\mathrm{mkt}} = 2.5 \times \begin{pmatrix} 0.0235 \\ 0.038 \\ 0.02125 \end{pmatrix} \approx \begin{pmatrix} 0.0588 \\ 0.095 \\ 0.0531 \end{pmatrix}
$$

**View:** Asset A will outperform B by 3% (annualized).

$$
P = \begin{pmatrix} 1 & -1 & 0 \end{pmatrix}, \quad Q = 0.03
$$

With \(\Omega = 0.001\) (high confidence, synthetic), posterior shifts \(\mu_{\mathrm{BL}}\) toward the view while remaining anchored to \(\Pi\).

> **IMPORTANT**  
> This example is **not** a backtest, recommendation, or performance claim.

---

## Applications

- Strategic asset allocation with **tilts** toward macro views
- Tactical overlays on index benchmarks
- Combining **factor model forecasts** with equilibrium ([`../13-portfolio/factor-exposure.md`](13-portfolio/factor-exposure))
- Research scenarios: “What weights if we believe X?”

---

## Robber Baron Integration (PLANNED)

```mermaid
flowchart TB
  FD[Floppydisk returns + caps EXTERNAL]
  FEAT[Feature / factor engine PLANNED]
  FC[Forecast views PLANNED]
  BL[Black-Litterman posterior PLANNED]
  PC[Portfolio constructor PLANNED]
  MC[Monte Carlo paths PLANNED]
  VAL[Validation PLANNED]

  FD --> FEAT --> FC --> BL
  FD --> BL
  BL --> PC --> MC --> VAL
```

| Stage | Role |
|-------|------|
| Floppydisk | PIT returns, cap weights, corporate actions |
| Forecast engine | Generates \(Q\), optional \(P\) structure |
| BL module | Computes \(\Pi\), \(\mu_{\mathrm{BL}}\) |
| Optimizer | Constraints, turnover, ESG, etc. |
| Monte Carlo | Propagate uncertainty on weights/returns |
| Validation | Sensitivity, OOS stability ([`../14-backtesting/`](14-backtesting/)) |

---

## Floppydisk Inputs

| Dataset | Usage |
|---------|-------|
| Adjusted price returns | \(\Sigma\), optional direct \(\mu\) checks |
| Shares outstanding / float | \(w_{\mathrm{mkt}}\) |
| Index constituents PIT | Benchmark-relative BL |
| FX / corporate actions | Consistent return definitions |

---

## Validation

- **Sensitivity:** \(\tau\), \(\Omega\), estimation window for \(\Sigma\)
- **Stability:** weight changes vs raw MV
- **View consistency:** \(P\Pi\) vs \(Q\) — large gaps imply strong posterior moves
- **OOS:** posterior-implied returns vs realized (research only; no fake Sharpe)

See [`../15-model-validation/economic-validation.md`](15-model-validation/economic-validation).

---

## Failure Modes

| Failure | Symptom |
|---------|---------|
| Bad \(\Sigma\) | Nonsense \(\Pi\) and weights |
| \(\tau\) too large | Views dominate unrealistically |
| \(\tau\) too small | Views ignored |
| Ill-conditioned \(\Sigma\) | Explosive weights |
| Non-PIT caps | Lookahead in \(w_{\mathrm{mkt}}\) |
| Inconsistent return frequency | Annual vs daily mismatch |

---

## Model Risk

- **Normal tail risk** — BL does not fix fat tails ([`../12-risk/`](12-risk/)).
- **Equilibrium misspecification** — \(w_{\mathrm{mkt}}\) may not be “optimal” for all investors.
- **View double-counting** — views correlated with data already in \(\Sigma\).
- **Constraint interaction** — BL posterior + constraints ≠ closed-form BL weights.

---

## Implementation Status

| Component | Status |
|-----------|--------|
| This documentation | **IMPLEMENTED** |
| BL posterior computation | **PLANNED** |
| View DSL from forecasts | **PLANNED** |
| GS Quant interop study | **EXTERNAL REFERENCE** ([`../22-open-source/gs-quant.md`](22-open-source/gs-quant)) |

---

## Related Models

| Model | Link |
|-------|------|
| Mean-variance optimization | [`optimization-quant-finance.md`](optimization-quant-finance) |
| Factor models | [`../13-portfolio/factor-models.md`](13-portfolio/factor-models) |
| Bayesian shrinkage | [`../04-statistics/bayesian-statistics.md`](04-statistics/bayesian-statistics) |
| Risk parity | [`../13-portfolio/portfolio-construction.md`](13-portfolio/portfolio-construction) |

---

## References

- Black, F., & Litterman, R. (1992). Global portfolio optimization. *Financial Analysts Journal*.
- He, G., & Litterman, R. (1999). The intuition behind Black-Litterman model portfolios. *Journal of Fixed Income*.
- Idzorek, T. (2005). A step-by-step guide to the Black-Litterman model.
- Robber Baron: [`attribution-policy.md`](attribution-policy)
