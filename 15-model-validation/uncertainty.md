# Uncertainty — Aleatoric vs Epistemic

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`confidence.md`](15-model-validation/confidence), [`calibration.md`](15-model-validation/calibration), [`../11-monte-carlo/monte-carlo-overview.md`](../11-monte-carlo/monte-carlo-overview.md)

---

## Simple View

Not all uncertainty is the same:

- **Aleatoric** — irreducible randomness in outcomes given a model of the world (noise, shock realizations).  
- **Epistemic** — uncertainty about the model, parameters, data quality, or regime—reducible in principle with more knowledge (not always in practice).

Robber Baron must not collapse these into a single fake “confidence %.”

> **IMPORTANT**
> Monte Carlo sampling error is neither the market’s aleatoric risk nor full epistemic doubt—it is approximation uncertainty under a specified measure.

---

## Practical View

| Kind | Research handling |
|------|-------------------|
| Aleatoric | Predictive distributions; MC paths; vol models |
| Epistemic (params) | Ensembles, Bayesian posteriors, sensitivity |
| Epistemic (model) | Model comparison, stress alternate dynamics |
| Epistemic (data) | PIT quality, revision stress |
| Numeric | Path counts, SE diagnostics |

### Communication

Say which uncertainty you quantified. “We’re 90% confident” without a definition is banned rhetoric.

---

## Mathematical View

Aleatoric: \(Y \mid \theta, \mathcal{M} \sim p_{\mathcal{M}}(\cdot\mid\theta)\).  
Epistemic: uncertainty over \((\theta, \mathcal{M})\) via posterior \(\pi(\theta,\mathcal{M}\mid\mathrm{data})\) or set-based / sensitivity analogues.

Total predictive uncertainty integrates both when a Bayesian (or ensemble) formulation exists:

\[
p(y\mid\mathrm{data}) = \int p(y\mid\theta,\mathcal{M})\,d\pi(\theta,\mathcal{M}\mid\mathrm{data}).
\]

---

## Robber Baron use case (PLANNED)

**Intent:** Forecast objects carry explicit uncertainty components; MC documents numeric SE separately.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../04-statistics/bayesian-statistics.md`](../04-statistics/bayesian-statistics.md)  
- [`../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md`](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md)  

---

*Name the uncertainty—or you are hiding it.*
