# Importance Sampling

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Sampling from a tilted world estimates rare-event probabilities under your model—it does not make rare events more or less real.

---

## Simple View

Crude Monte Carlo is terrible at estimating something that almost never happens—barrier hits, deep OTM exercise, crash ES—because almost every path contributes zero. **Importance sampling (IS)** changes the story you simulate: you sample from a world where the rare event is common, then reweight each path by a likelihood ratio so the average remains unbiased for the **original** measure.

You temporarily live in a tilted universe, then mathematically walk back home.

> **IMPORTANT**
> IS reduces variance for a chosen functional under a fixed model. A bad proposal distribution can explode weights and **increase** variance—or hide bias if ratios are wrong.

---

## Practical View

### Finance patterns

| Target | Typical tilt |
|--------|----------------|
| Deep OTM call | Increase drift / mean of terminal \(S_T\) |
| Down-barrier hit | Decrease drift |
| Crash ES | Fat-tail or jump-intensity tilt |
| Joint extremes | Multivariate exponential tilt |

### Lab discipline (PLANNED)

1. State original measure \(\mathbb{P}\) and proposal \(\mathbb{Q}\ll\mathbb{P}\) (or vice versa with care).  
2. Derive likelihood ratio \(L=d\mathbb{P}/d\mathbb{Q}\) on the simulated σ-algebra.  
3. Estimate \(\mathbb{E}_\mathbb{P}[g]=\mathbb{E}_\mathbb{Q}[g L]\).  
4. Monitor weight entropy, ESS (effective sample size), max weight.  
5. Fail the run if ESS collapses.  
6. Never interpret tilted paths as “forecast scenarios” without reweighting.

```mermaid
flowchart LR
  P[Original P] --> Goal[E_P g]
  Q[Proposal Q] --> Sample[Sample paths]
  Sample --> W[Weight L=dP/dQ]
  W --> Est[Weighted estimator]
```

> **RESEARCH NOTE**
> For ES and VaR, IS often targets the tail region defining the risk measure. The optimal exponential tilt is a research choice—validate on pilots.

> **WARNING**
> Plotting unweighted paths from the proposal and calling them “stress scenarios” confuses IS machinery with [scenario-analysis.md](../12-risk/scenario-analysis.md).

---

## Mathematical View

If \(\mathbb{P}\sim\mathbb{Q}\) on the relevant σ-algebra and \(L=d\mathbb{P}/d\mathbb{Q}\),

\[
\mathbb{E}_\mathbb{P}[g(X)]=\mathbb{E}_\mathbb{Q}[g(X)L(X)].
\]

Estimator:

\[
\hat\mu_K=\frac1K\sum_{k=1}^K g(X^{(k)})L(X^{(k)}),\qquad X^{(k)}\sim\mathbb{Q}.
\]

For Gaussian \(Z\sim\mathcal{N}(0,I)\) under \(\mathbb{P}\) and \(Z\sim\mathcal{N}(\mu,I)\) under \(\mathbb{Q}\),

\[
L(z)=\exp\big(-\mu^\top z+\tfrac12\|\mu\|^2\big)
\]

(when sampling \(z\) from \(\mathbb{Q}\)—sign conventions must match your derivation; **derive once, test on a known integral**).

**Effective sample size** (one common form):

\[
\mathrm{ESS}=\frac{\big(\sum_k w_k\big)^2}{\sum_k w_k^2},\qquad w_k=L(X^{(k)}).
\]

Cross-entropy / adaptive IS schemes tune \(\mu\) to minimize estimator variance—powerful, easy to overfit to a single payoff.

---

## Failure Modes

| Failure | Symptom |
|---------|---------|
| Bad proposal | Weight degeneracy, ESS → 1 |
| Wrong likelihood ratio | Silent bias |
| Adaptive IS tuned on test payoff | Overoptimistic SE |
| Interpreting tilted paths as forecasts | Narrative confusion |
| Combining naively with antithetics | Broken pairing |

---

## How Robber Baron Might Use This (PLANNED)

- Estimate rare breach probabilities and tail risk of strategies under \(\hat{F}\) when crude MC starves the tail.  
- Couple with [tail-risk.md](../12-risk/tail-risk.md) and [expected-shortfall.md](../12-risk/expected-shortfall.md).  
- Require ESS diagnostics in ResearchResult objects.  
- Keep IS **off** by default for mean P&amp;L when events are not rare—complexity tax.

Verification that IS ESS looks healthy ≠ profitability.

---

## Related

- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [stratified-sampling.md](11-monte-carlo/stratified-sampling)  
- [../12-risk/tail-risk.md](../12-risk/tail-risk.md)  
- [../12-risk/expected-shortfall.md](../12-risk/expected-shortfall.md)  
- [confidence-intervals.md](11-monte-carlo/confidence-intervals)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
