# Sensitivity Analysis

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Sensitivities describe local model response—not global truth or trade advice.

---

## Simple View

**Sensitivity analysis** measures how outputs move when inputs nudge: parameters, features, vol, rates, correlation, cost assumptions. Greeks are sensitivities of option values; research sensitivities also include “how does ES change if jump intensity doubles?”

If Monte Carlo is the cloud chamber, sensitivity analysis is tapping the glass to see which wires shake.

> **IMPORTANT**
> Local derivatives can mislead for large moves—complement with finite bumps and scenarios.

---

## Practical View

### Layers

| Layer | Examples |
|-------|----------|
| Valuation Greeks | \(\Delta,\Gamma,\nu,\Theta,\rho\) |
| Risk metric sensitivities | \(\partial\mathrm{ES}/\partial\sigma\) |
| Model parameters | Drift, jump \(\lambda\), mean reversion |
| Pipeline knobs | Spread assumptions, roll rules |
| Features | ML input ablation |

```mermaid
flowchart LR
  Input[Input θ] --> Out[Metric m(θ)]
  Input --> Bump[θ+ε]
  Bump --> Out2[m(θ+ε)]
  Out --> Sens[Finite difference]
  Out2 --> Sens
```

### Lab methods (PLANNED)

1. One-at-a-time (OAT) bumps for interpretability.  
2. Screening designs / LHS for high-dimensional knobs ([../11-monte-carlo/latin-hypercube.md](../11-monte-carlo/latin-hypercube.md)).  
3. Sobol’ indices when interactions matter (compute-heavy).  
4. Freeze seeds across bumps for cleaner differences.  
5. Record that sensitivities are under stated models.

> **WARNING**
> Optimizing parameters by walking sensitivities on the reporting sample is still overfitting.

> **RESEARCH NOTE**
> Pathwise and likelihood-ratio Greek estimators in MC need regularity; bumps are the robust default for discontinuous payoffs.

---

## Mathematical View

For smooth \(m(\theta)\),

\[
\frac{\partial m}{\partial\theta_i}\approx\frac{m(\theta+h e_i)-m(\theta-h e_i)}{2h}.
\]

Elasticities \(\partial\log m/\partial\log\theta_i\) aid comparison across scales.

Global sensitivity: variance decomposition \(D_i=\mathrm{Var}(\mathbb{E}[m\mid\theta_i])\) and Sobol’ indices \(S_i=D_i/\mathrm{Var}(m)\).

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Huge \(h\) | Nonlinear contamination |
| Tiny \(h\) | Cancelation / noise |
| Unseeded MC bumps | Differencing noise |
| Ignoring interactions | False OAT stories |
| Greek ≈ scenario | Large-move error |

---

## How Robber Baron Might Use This (PLANNED)

- Automatic bump reports for strategy ES vs vol/jump/cost knobs.  
- Feature ablation for forecast models feeding MC.  
- Tie to [model-risk.md](12-risk/model-risk) and [scenario-analysis.md](12-risk/scenario-analysis).  
- Sensitivities as diagnostics, not knobs for live advice.

Sensitive understanding ≠ profitability.

---

## Related

- [scenario-analysis.md](12-risk/scenario-analysis)  
- [model-risk.md](12-risk/model-risk)  
- [../09-options/greeks.md](../09-options/greeks.md)  
- [../11-monte-carlo/latin-hypercube.md](../11-monte-carlo/latin-hypercube.md)  
- [risk-overview.md](12-risk/risk-overview)  
