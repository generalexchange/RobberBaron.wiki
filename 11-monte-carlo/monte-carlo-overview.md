# Monte Carlo Overview

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Monte Carlo makes uncertainty visible under a model. Visibility is not validation, and validation is not profitability.

---

## Simple View

Imagine not one future price path, but a **cloud** of paths—thousands of plausible trajectories—each a roll of a structured die. Monte Carlo is the discipline of:

1. Specifying the die (the probabilistic model / forecast).  
2. Rolling it many times.  
3. Measuring a functional on each roll (payoff, drawdown, breach).  
4. Summarizing the cloud without pretending the cloud is reality.

```mermaid
flowchart TB
  subgraph cloud [Path cloud]
    p1[path 1]
    p2[path 2]
    p3[path 3]
    pk[path K]
  end
  cloud --> Pay[Payoff Π on each]
  Pay --> Dist[Empirical distribution]
  Dist --> Risk[Risk / score]
```

Standing inside the cloud, you see **uncertainty made visible**. That visibility is the point—not a sharper illusion of certainty.

Immersive lab moment: you propose an iron condor. The forecast object \(\hat{F}\) widens its tails after a vol spike in the features. Ten thousand futures settle the condor’s P&amp;L under conservative fills. The mean looks calm; the expected shortfall does not. You have learned something about **the strategy under the forecast**—not that the market owes you premium.

> **IMPORTANT**
> More paths reduce *Monte Carlo error* under a fixed model. They do not reduce *model error*. A dense cloud around the wrong dynamics is still wrong.

> **WARNING**
> Dirac “Monte Carlo” from a point forecast reintroduces false certainty. See ADR-008 and [ml-monte-carlo.md](11-monte-carlo/ml-monte-carlo).

---

## Practical View

### What Robber Baron plans to use MC for

| Use | Notes |
|-----|-------|
| Strategy P&amp;L ensembles | Nonlinear options payoffs |
| Risk metrics | VaR/ES/drawdown on simulated \(\Pi\) |
| Scenario probes | Stressed parameters inside the generator |
| Pricing (optional) | Under \(\mathbb{Q}\) for marks / exotics |
| Model-risk grids | Nested parameter × path designs |

### End-to-end spine

```text
ML / forecast → generator → paths → strategy Π → risk Φ → ResearchResult
```

### Lab checklist

1. Seed + generator version recorded.  
2. \(K\) and discretization documented.  
3. Standard error / CI reported with means.  
4. Measure declared (\(\hat{\mathbb{P}}\) vs \(\mathbb{Q}\)).  
5. Tail metrics diagnosed separately from means.  
6. No fake Sharpe / accuracy tables invented for docs.  
7. Costs / assignment assumptions stated when \(\Pi\) is economic.

### Method map

| Need | Start here |
|------|------------|
| Build paths | [path-generation.md](11-monte-carlo/path-generation) |
| Noise theory | [brownian-motion.md](11-monte-carlo/brownian-motion), [geometric-brownian-motion.md](11-monte-carlo/geometric-brownian-motion) |
| Shrink SE | [variance-reduction.md](11-monte-carlo/variance-reduction) |
| Rare events | [importance-sampling.md](11-monte-carlo/importance-sampling) |
| Speed | [parallel-simulation.md](11-monte-carlo/parallel-simulation), [gpu-simulation.md](11-monte-carlo/gpu-simulation) |
| Uncertainty of estimates | [confidence-intervals.md](11-monte-carlo/confidence-intervals), [convergence.md](11-monte-carlo/convergence) |

> **RESEARCH NOTE**
> MC is the uncertainty engine (ADR-007). It consumes forecast distributions; it does not mint trade instructions.

---

## Mathematical View

Estimate \(\mu = \mathbb{E}[g(X)]\) by

\[
\hat{\mu}_K = \frac{1}{K}\sum_{k=1}^{K} g(X^{(k)}),\qquad X^{(k)}\stackrel{\text{iid}}{\sim}\mu_X.
\]

If \(\mathrm{Var}(g(X))=\sigma_g^2<\infty\),

\[
\sqrt{K}(\hat{\mu}_K-\mu)\Rightarrow \mathcal{N}(0,\sigma_g^2).
\]

For path-dependent \(g(S_{[0,T]})\), \(X\) is the path (or driving noise).

Strategy research often estimates a risk functional \(\Phi\) of the law of \(\Pi\):

\[
\hat\Phi_K=\Phi\big(\tfrac1K\sum_{k=1}^K\delta_{\Pi^{(k)}}\big),
\]

e.g. empirical ES. Consistency of \(\hat\Phi_K\) requires conditions beyond finite variance of \(\Pi\).

Nested uncertainty: parameters \(\theta\sim \nu\), then paths \(X\mid\theta\). Report which integral you approximate.

---

## Failure Modes

| Failure | Why it matters |
|---------|----------------|
| Undersampled tails | Optimistic short-premium research |
| Undocumented measure | \(\mathbb{P}/\mathbb{Q}\) confusion |
| Lookahead inside simulator | Fake adaptedness |
| Pretty paths as proof | Anecdote bias |
| Conflating MC SE with edge | Epistemic category error |
| Fantasy fills | Costless \(\Pi\) fiction |

---

## How Robber Baron Might Use This (PLANNED)

- Core engine for propagating \(\hat{F}\) through strategy payoffs into risk scores.  
- Shared infrastructure for pricing experiments and research evaluation.  
- Strict provenance: seeds, \(K\), generator, measure, VR stack.  
- Educational default: GBM baselines beside richer forecast generators.

Verification that the cloud runs ≠ profitability.

---

## Related

- [path-generation.md](11-monte-carlo/path-generation)  
- [ml-monte-carlo.md](11-monte-carlo/ml-monte-carlo)  
- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [convergence.md](11-monte-carlo/convergence)  
- [../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md)  
- [../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md)  
- [../12-risk/risk-overview.md](../12-risk/risk-overview.md)  
