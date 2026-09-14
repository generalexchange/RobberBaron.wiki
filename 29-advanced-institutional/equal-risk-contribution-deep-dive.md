# Equal Risk Contribution — Deep Dive

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../13-portfolio/risk-parity.md`](13-portfolio/risk-parity) (overview stub), [`robust-covariance-shrinkage.md`](robust-covariance-shrinkage), [`economic-regime-portfolio-construction.md`](economic-regime-portfolio-construction)

---

## Executive Summary

**Equal Risk Contribution (ERC)** portfolios allocate so each asset contributes equally to total portfolio volatility (or to a risk budget). This page develops the **marginal** and **component** risk contribution formulas, the ERC optimization objective, and **volatility targeting** via leverage — expanding the stub in [`../13-portfolio/risk-parity.md`](13-portfolio/risk-parity) without duplicating its high-level narrative.

> **CONCEPTUAL**  
> ERC is not "all weather," not risk-free, and not universally diversified. Estimation error, leverage, and correlation spikes dominate practical outcomes.

---

## Notation

- $w \in \mathbb{R}^n$ — portfolio weights (may sum to 1 or define notional exposure)
- $\Sigma$ — $n \times n$ covariance matrix (positive semi-definite)
- Portfolio volatility: $\sigma_p(w) = \sqrt{w^\top \Sigma w}$

---

## Marginal Contribution to Risk (MRC)

For differentiable homogeneous risk measures based on volatility, the **marginal contribution** of asset $i$:

$$
\text{MRC}_i(w) = \frac{\partial \sigma_p(w)}{\partial w_i} = \frac{(\Sigma w)_i}{\sigma_p(w)}
$$

Interpretation: a small increase in $w_i$ changes portfolio vol by approximately $\text{MRC}_i \cdot \Delta w_i$.

---

## Component (Euler) Risk Contribution (RC)

Total volatility decomposes via Euler's theorem (homogeneity of degree 1):

$$
\sigma_p(w) = \sum_{i=1}^{n} w_i \cdot \text{MRC}_i(w) = \sum_{i=1}^{n} \text{RC}_i(w)
$$

**Component risk contribution:**

$$
\text{RC}_i(w) = w_i \cdot \text{MRC}_i(w) = \frac{w_i (\Sigma w)_i}{\sqrt{w^\top \Sigma w}}
$$

**Risk budget variant:** target $\text{RC}_i / \sigma_p = b_i$ where $\sum_i b_i = 1$.

```mermaid
flowchart LR
  S[Sigma covariance] --> MRC[MRC_i = Sigma w / sigma_p]
  MRC --> RC[RC_i = w_i MRC_i]
  RC --> ERC[Equalize RC_i or match budgets b_i]
  ERC --> W[Optimal weights w]
```

---

## ERC Optimization Objective

**Equal risk contribution** seeks:

$$
\text{RC}_i(w) = \text{RC}_j(w) \quad \forall i,j \in \mathcal{I}
$$

Common numerical formulations:

1. **Sum of squared deviations:**

$$
\min_w \sum_{i<j} \left( \text{RC}_i(w) - \text{RC}_j(w) \right)^2
$$

subject to $w_i \geq 0$, $\mathbf{1}^\top w = 1$ (long-only example).

2. **Log-barrier / iterative:** cyclical coordinate descent on risk budgets (Spinu-style methods).

3. **Inverse-volatility** is ERC only when $\Sigma$ is diagonal — **not** equivalent in general.

---

## Volatility Targeting and Leverage

Institutional implementations often scale exposure to hit a volatility target $\sigma^*$:

$$
\lambda_t = \frac{\sigma^*}{\hat{\sigma}_{p,t}}
$$

$$
w^{\text{scaled}}_t = \lambda_t \, w^{\text{ERC}}_t
$$

where $\hat{\sigma}_{p,t}$ is an ex ante vol estimate (EWMA, GARCH, rolling sample).

**Leverage dynamics:**

- Procyclical scaling: vol falls → leverage rises → crash sensitivity increases
- **Funding and margin** constraints bind in stress
- Estimation window choice materially changes $\lambda_t$

---

## Comparison to Related Approaches

| Approach | Rule | ERC? |
|----------|------|------|
| Equal weight | $w_i = 1/n$ | No |
| Inverse volatility | $w_i \propto 1/\sigma_i$ | Only if uncorrelated |
| Minimum variance | min $w^\top \Sigma w$ | No — concentrates in low-vol assets |
| ERC | equalize $\text{RC}_i$ | Yes (by definition) |
| Hierarchical RP | cluster + recursive bisection | Approximate; see literature |

For hierarchical risk parity, see portfolio literature; Robber Baron may add a dedicated page if gap persists (see [`docs-audit/coverage-matrix.md`](docs-audit/coverage-matrix)).

---

## Failure Modes

| Risk | Mechanism |
|------|-----------|
| **Estimation error** | $\Sigma$ misspecified → wrong "equal" contributions |
| **Correlation spike** | Diversification illusion; ERC weights from calm periods fail |
| **Bond-equity reversal** | Historical $\Sigma$ understates tail dependence |
| **Leverage / deleveraging** | Vol targeting amplifies drawdowns when vol rises |
| **Transaction costs** | Rebalancing ERC weights can be costly |
| **Short-sale constraints** | Long-only ERC concentrates in available assets |

---

## Robber Baron Integration (PLANNED)

- **Input:** PIT covariance from Floppydisk features + [`robust-covariance-shrinkage.md`](robust-covariance-shrinkage)
- **Output:** weight vector + RC decomposition for research artifacts
- **Validation:** compare ERC vs inverse-vol vs min-var on rolling OOS windows; report turnover and max RC deviation

---

## Related

- Overview stub: [`../13-portfolio/risk-parity.md`](13-portfolio/risk-parity)
- Regime context: [`economic-regime-portfolio-construction.md`](economic-regime-portfolio-construction)
- Optimization: [`../27-institutional-quant/optimization-quant-finance.md`](27-institutional-quant/optimization-quant-finance)

## References

- Maillard, Roncalli & Teïletche (2010) — ERC properties
- Qian (2005) — risk parity and budgeting
- Spinu (2013) — iterative ERC algorithm
