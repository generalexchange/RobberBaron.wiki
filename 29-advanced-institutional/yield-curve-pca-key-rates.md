# Yield Curve PCA and Key-Rate Hedging

> **Attribution:** Academic (Litterman–Scheinkman 1991); institutional practice  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`fixed-income-building-blocks.md`](fixed-income-building-blocks), [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models), [`../12-risk/factor-risk.md`](12-risk/factor-risk), [`../13-portfolio/hedging.md`](13-portfolio/hedging)

---

## Executive Summary

Historical yield curve moves decompose into **level**, **slope**, and **curvature** factors via **principal component analysis (PCA)**. Portfolio risk and hedging can be expressed in **PC factor space** or **key-rate space**. The fundamental approximation links yield changes to factor loadings: \(\Delta \mathbf{y} \approx \mathbf{B} \boldsymbol{\beta}\) where \(\mathbf{B}\) holds eigenvectors and \(\boldsymbol{\beta}\) are factor shocks.

> **CONCEPTUAL**  
> PCA factors are **empirical**, regime-dependent, and not arbitrage-free shocks.

---

## Why It Matters

1. **Dimension reduction:** 30+ pillars → 3–5 factors explain most variance.
2. **Hedging:** immunize against level while retaining slope exposure (or vice versa).
3. **Scenario design:** coherent shocks vs ad hoc parallel/butterfly.
4. **Communication:** risk committees speak "duration" and "curve shape."

---

## Historical Context

| Year | Work |
|------|------|
| 1987 | Nelson–Siegel parametric factors (related intuition) |
| 1991 | Litterman & Scheinkman — PCA of yield changes |
| 1990s+ | Key-rate duration for localized hedging (Ho) |
| 2000s+ | Intraday PCA for trading desks; regime shifts post-QE |

---

## Mathematical Foundation

### Yield curve vector

Discretize curve at maturities \(m_1, \ldots, m_K\):

$$
\mathbf{y}_t = (y_t(m_1), \ldots, y_t(m_K))^\top
$$

Daily (or weekly) changes:

$$
\Delta \mathbf{y}_t = \mathbf{y}_t - \mathbf{y}_{t-1}
$$

### PCA decomposition

Sample covariance \(\mathbf{\Sigma} = \mathrm{Cov}(\Delta \mathbf{y})\). Eigen-decomposition:

$$
\mathbf{\Sigma} = \mathbf{B} \mathbf{\Lambda} \mathbf{B}^\top
$$

where \(\mathbf{B} = [\mathbf{b}_1, \ldots, \mathbf{b}_K]\) with orthonormal columns, \(\mathbf{\Lambda} = \mathrm{diag}(\lambda_1 \geq \cdots)\).

**Factor shocks** \(\boldsymbol{\beta}_t\):

$$
\Delta \mathbf{y}_t \approx \mathbf{B} \boldsymbol{\beta}_t, \quad \boldsymbol{\beta}_t = \mathbf{B}^\top \Delta \mathbf{y}_t
$$

**Explained variance** of PC \(k\): \(\lambda_k / \sum_j \lambda_j\).

### Typical factor interpretation

| PC | Shape | Typical loadings |
|----|-------|------------------|
| PC1 | **Level** | Same sign across maturities |
| PC2 | **Slope** | Short vs long opposite signs |
| PC3 | **Curvature** | Belly vs wings |

```mermaid
flowchart TB
  DY[Delta y vector K pillars] --> PCA[PCA / eigendecomposition]
  PCA --> B[Loading matrix B]
  PCA --> LAM[Eigenvalues lambda]
  B --> BETA[Factor shocks beta]
  BETA --> APPROX[Delta y approx B beta]
```

### Portfolio sensitivity in factor space

Let \(D_k\) be sensitivity of portfolio PV to PC \(k\) (via bump-and-reprice or KRD composition):

$$
\Delta PV \approx \sum_{k=1}^{K} D_k \,\beta_k
$$

Or in matrix form with key-rate durations \(\mathbf{KRD}\):

$$
\Delta PV \approx -\mathbf{KRD}^\top \Delta \mathbf{y}
$$

Substitute \(\Delta \mathbf{y} \approx \mathbf{B}\boldsymbol{\beta}\):

$$
\Delta PV \approx -(\mathbf{B}^\top \mathbf{KRD})^\top \boldsymbol{\beta} = -\mathbf{D}_{\mathrm{PC}}^\top \boldsymbol{\beta}
$$

### Key-rate hedging

**Goal:** hedge portfolio \(\mathcal{P}\) with instruments \(\{H_j\}\) so key-rate exposures net to target vector \(\mathbf{t}\).

Let \(\mathrm{KRD}_k(H_j)\) be key-rate \(k\) of hedge \(j\). Solve:

$$
\sum_j w_j \, \mathrm{KRD}_k(H_j) = \mathrm{KRD}_k(\mathcal{P}) - t_k \quad \forall k
$$

Linear system in weights \(w_j\). **Over/under-determined** systems use least squares or prioritize liquid pillars.

### Butterfly and parallel as special cases

- **Parallel:** \(\Delta y_k = \delta\) for all \(k\) — approximates PC1 in stable regimes.
- **Butterfly:** short/long up, belly down — related to PC3.

PCA provides **data-driven** weights vs fixed Nelson–Siegel betas.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(\mathbf{y}\) | Yield vector at pillars |
| \(\Delta \mathbf{y}\) | Yield changes |
| \(\mathbf{B}\) | PCA loading matrix (eigenvectors) |
| \(\boldsymbol{\beta}\) | PC factor shocks |
| \(\lambda_k\) | Eigenvalue (variance) of PC \(k\) |
| \(\mathrm{KRD}_k\) | Key-rate duration at pillar \(k\) |
| \(D_k\) | Portfolio PC sensitivity |

---

## Assumptions

1. **Linear PV-yield relationship** (duration approximation; convexity for large shocks).
2. **Stationary covariance** over estimation window — often false in crises.
3. **Fixed pillar grid** — interpolation errors at unstated maturities.
4. **Same curve type** for PCA and hedging (OIS zeros vs par swaps).

---

## Intuition

- **PC1 (level):** Fed policy, inflation expectations — parallel shift narrative.
- **PC2 (slope):** business cycle, term premium — steepening/flattening.
- **PC3 (curvature):** supply/demand at belly, QE targeting — hump changes.
- **Key-rate hedge:** use 2y, 5y, 10y swaps to pin exposures at liquid points.
- **PCA hedge:** fewer factors, but factors rotate over time.

---

## Estimation Workflow (PLANNED)

| Step | Action |
|------|--------|
| 1 | Choose curve (OIS zeros), pillars, frequency |
| 2 | Compute \(\Delta \mathbf{y}\) over window (e.g., 2y history) |
| 3 | Demean; optional EWMA covariance ([`../27-institutional-quant/riskmetrics-ewma.md`](27-institutional-quant/riskmetrics-ewma)) |
| 4 | Eigendecompose; retain top 3–5 PCs |
| 5 | Map portfolio KRD → PC sensitivities |
| 6 | Stress: \(\beta_k = \pm \sqrt{\lambda_k}\) scenarios |

---

## Numerical Implementation

> **PLANNED**

| Task | Method |
|------|--------|
| PCA | SVD on demeaned \(\Delta Y\) matrix |
| KRD | Pillar bumps on curve ([`fixed-income-building-blocks.md`](fixed-income-building-blocks)) |
| Hedge weights | Linear least squares with constraints |
| Rolling PCA | Monitor factor stability |

---

## Data Requirements

- Historical zero or par curve time series
- Consistent interpolation method
- PIT curve archives (Floppydisk **EXTERNAL**)

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Hypothetical explained variance:

| PC | Explained variance (%) | Interpretation |
|----|------------------------|----------------|
| PC1 | 85 | Level |
| PC2 | 12 | Slope |
| PC3 | 2 | Curvature |

One-day shock: \(\beta_1 = +10\)bp equivalent level move → apply \(\Delta \mathbf{y} = \beta_1 \mathbf{b}_1\).

Portfolio with \(\mathrm{KRD}_{5y}\) dominant hedges with 5y swap; residual slope exposure hedged with 2y/10y barbell.

**Synthetic illustration only.**

---

## Applications

- Risk reporting: factor DV01
- Scenario library for [`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis)
- Relative value: cheap/rich vs PC decomposition
- Link to Nelson–Siegel in [`fixed-income-models.md`](27-institutional-quant/fixed-income-models)

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Curve history | PIT yield panels |
| PCA engine | Rolling factors + stability metrics |
| Hedge optimizer | KRD / PC target matching |

---

## Floppydisk Inputs

- Daily curve snapshots
- Pillar definitions and interpolation metadata

---

## Validation

- Reconstructed \(\Delta \mathbf{y}\) vs actual: RMSE by horizon
- Out-of-sample: factor stability across regimes
- Hedge P&amp;L attribution on historical shocks

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Factor rotation | Regime change (QE, crisis) |
| False hedge | Linearization error; convexity |
| Stale PCA | Window includes old regime only |
| Pillar mismatch | KRD pillars ≠ PCA pillars |
| Illiquid hedges | Slippage breaks neutrality |

---

## Model Risk

- **PCA is descriptive**, not structural — no no-arbitrage.
- **Low PC3 variance** does not mean curvature risk is negligible in tails.
- **Combined with [`../12-risk/tail-risk.md`](12-risk/tail-risk)** for non-linear products.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| PCA / hedge module | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Building blocks (KRD) | [`fixed-income-building-blocks.md`](fixed-income-building-blocks) |
| Nelson–Siegel | [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models) |
| Factor risk | [`../12-risk/factor-risk.md`](12-risk/factor-risk) |
| Portfolio hedging | [`../13-portfolio/hedging.md`](13-portfolio/hedging) |

---

## References

- Litterman, R., & Scheinkman, J. (1991). Common factors affecting bond returns. *Journal of Fixed Income*.
- Ho, T. (1992). Key rate durations. *Financial Analysts Journal*.
- Nelson, C., & Siegel, A. (1987). Parsimonious modeling of yield curves.
