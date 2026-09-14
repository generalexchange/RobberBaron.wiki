# Reverse Stress Testing

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../12-risk/stress-testing.md`](12-risk/stress-testing), [`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis), [`economic-regime-portfolio-construction.md`](economic-regime-portfolio-construction)

---

## Executive Summary

**Forward stress testing** applies predefined scenarios to a portfolio. **Reverse stress testing** inverts the problem: find scenarios $s$ that produce losses exceeding a threshold — revealing **vulnerabilities** and **plausible failure modes** rather than replaying history alone.

> **CONCEPTUAL**  
> Reverse stress identifies *what could break you*; it does not rank scenarios by probability without a separate model.

---

## Loss Function

Let $w$ be portfolio weights and $r(s)$ the asset return vector under scenario $s$ (possibly nonlinear for options):

$$
L(w, s) = - w^\top r(s) \quad \text{(linear approximation)}
$$

For mark-to-market with nonlinear instruments:

$$
L(w, s) = -\left[ V(w, \text{base}) - V(w, s) \right]
$$

---

## Reverse-Stress Formulation

Given loss threshold $L^* > 0$, find scenario(s):

$$
\min_{s \in \mathcal{S}} \| s - s_0 \| \quad \text{subject to} \quad L(w, s) \geq L^*
$$

or equivalently characterize the **failure set**:

$$
\mathcal{F}(w, L^*) = \{ s \in \mathcal{S} : L(w, s) \geq L^* \}
$$

**Norm choice** on $\mathcal{S}$ matters:

- Mahalanobis distance in factor space (correlation-aware)
- Box constraints on individual shocks (interpretable)
- Historical plausibility constraints (may exclude novel shocks)

```mermaid
flowchart TB
  P[Portfolio w + holdings] --> L[L w s loss function]
  TH[Threshold L star] --> INV[Inverse search over scenarios]
  L --> INV
  INV --> FAIL[Failure set F]
  FAIL --> INT[Interpret: rates credit vol FX liquidity]
  INT --> ACT[Governance actions limits hedges]
```

---

## Multi-Factor Shock Space

Typical scenario coordinates (institutional, not exhaustive):

| Factor | Shock examples |
|--------|----------------|
| Rates | Parallel shift, steepening, key-rate twists |
| Credit | IG/HY spread widening |
| Equity | Beta shock, sector rotation |
| Volatility | VIX level and skew |
| FX | USD strength basket |
| Commodities | Energy spike |
| Liquidity / funding | Bid-ask widening, margin spike |

**Nonlinearities:** barrier options, autocallables, structured notes — linear $r(s)$ fails. Use full revaluation (**PLANNED** Monte Carlo / grid).

---

## Correlation Breakdown

Historical covariance $\Sigma$ may understate joint tail moves. Reverse stress should allow:

$$
\Sigma(s) \neq \Sigma_{\text{historical}}
$$

e.g., equity–bond correlation flipping sign, credit–equity coupling rising.

---

## Limitations

| Limitation | Implication |
|------------|-------------|
| Non-unique solutions | Many $s$ achieve $L^*$; report families |
| Optimization traps | Local minima in nonlinear $V(w,s)$ |
| Historical bounds | Optimizer may find "impossible" scenarios that markets later prove possible |
| Probability absent | Reverse stress is **not** tail probability without a measure on $\mathcal{S}$ |
| Model risk | Wrong greeks → wrong failure scenarios |

---

## Robber Baron Integration (PLANNED)

- L8 Risk: reverse-stress optimizer over factor grid + correlation overrides
- L6 Monte Carlo: sample boundary of $\mathcal{F}(w, L^*)$ for sensitivity
- Artifacts: scenario cards with interpretable factor narratives
- Validation: compare reverse-stress scenarios to historical crisis episodes (qualitative)

---

## Related

- Forward stress: [`../12-risk/stress-testing.md`](12-risk/stress-testing)
- Regime design: [`economic-regime-portfolio-construction.md`](economic-regime-portfolio-construction)
- Model validation: [`model-governance-validation.md`](model-governance-validation)

## References

- Bank of England / PRA reverse stress guidance (**EXTERNAL**, jurisdictional)
- JPMorgan / industry risk reports on reverse stress (public summaries)
- BCBS stress testing principles
