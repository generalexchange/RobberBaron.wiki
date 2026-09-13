# Forecast Distributions

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

A **forecast distribution** is a probabilistic object over future observables (returns, levels, vols, joint moves) at defined horizons. Point predictions are degenerate special cases—usually insufficient for options and risk.

---

## Practical View

### Examples of forecast objects

| Object | Use |
|--------|-----|
| Density over \(S_{t+h}\) | European-like payoffs |
| Path measure / scenario set | Path-dependent structures |
| Joint distribution \((S,\sigma)\) | Vol-sensitive books |
| Quantile grid / particles | MC-ready ensembles |

```mermaid
flowchart LR
  ML[Model] --> F[F-hat]
  F --> Param[Parametric family]
  F --> Particles[Particle / scenario set]
  F --> Quantiles[Quantile grid]
  Param --> MC[MC engine]
  Particles --> MC
  Quantiles --> MC
```

> **WARNING**
> Calibrated probabilities on a validation set can still fail under regime shift. Forecast quality is ongoing research, not a solved badge.

### Binding to strategies (PLANNED)

The strategy engine records which forecast object fed which candidate set—for reproducibility.

---

## Mathematical View

\[
\hat{F}_{t,h} = \widehat{\mathcal{L}}(X_{t+h}\mid\mathcal{I}_t).
\]

May be represented as CDF \(F\), density \(f\), characteristic function, or weighted scenarios \(\{(w_k,x_k)\}\). Monte Carlo samples \(\omega\sim\hat{F}\) (or transforms latent noise through a generator consistent with \(\hat{F}\)).

---

## Related

- [ml-to-strategy-selection.md](10-strategies/ml-to-strategy-selection)  
- [../09-options/risk-neutral-vs-real-world.md](../09-options/risk-neutral-vs-real-world.md)  
- [../11-monte-carlo/ml-monte-carlo.md](../11-monte-carlo/ml-monte-carlo.md)  
