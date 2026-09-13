# Robustness

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`sensitivity.md`](15-model-validation/sensitivity), [`stress-testing.md`](15-model-validation/stress-testing), [`../14-backtesting/overfitting.md`](../14-backtesting/overfitting.md)

---

## Simple View

**Robustness** means conclusions do not evaporate under small, reasonable changes to data windows, parameters, assumptions, or implementation details.

Fragility is evidence of fit to noise—or to a single regime.

---

## Practical View

### Robustness probes (PLANNED)

- Parameter local perturbations  
- Alternate cost/slippage models  
- Drop-one-era / drop-one-sector  
- Feature ablation  
- Seed variation for stochastic components  
- Alternate universe filters nearby to the primary rule  

### Reporting

Prefer **ranges and worst-reasonable cases** over a single heroic point. Avoid inventing a universal “robustness score” with fake precision; if a composite is introduced later, version it and explain inputs.

> **RESEARCH NOTE**
> Robust ≠ profitable in all worlds. Robust means *not knife-edge* under the probes you pre-declare.

---

## Mathematical View

Let \(\theta\) parameterize protocol/model. Robustness concerns stability of \(\Phi(\theta)\) on a neighborhood \(\mathcal{N}(\theta_0)\):

\[
\sup_{\theta\in\mathcal{N}(\theta_0)} \big|\Phi(\theta)-\Phi(\theta_0)\big|
\quad\text{or}\quad
\inf_{\theta\in\mathcal{N}(\theta_0)} \Phi(\theta).
\]

Neighborhood definition is part of the science.

---

## Robber Baron use case (PLANNED)

**Intent:** Robustness panel attached to research outputs for mid+ tiers.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`sensitivity.md`](15-model-validation/sensitivity)  
- [`model-complexity.md`](15-model-validation/model-complexity)  

---

*If a breeze kills the edge, it was not an edge.*
