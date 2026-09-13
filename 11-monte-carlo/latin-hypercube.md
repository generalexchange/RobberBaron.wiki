# Latin Hypercube Sampling

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Better space-filling designs improve exploration of a model—not the model’s correctness.

---

## Simple View

Picture a \(d\)-dimensional cube of uncertain inputs—volatilities, drifts, jump intensities, correlation knobs. Crude random dots leave empty regions and accidental clumps. **Latin hypercube sampling (LHS)** cuts each axis into \(n\) equal-probability bins and places points so that **every bin on every axis is hit exactly once**. Coverage of each margin is forced; joint coverage is much better than IID for moderate \(n\) and \(d\).

In Robber Baron language: LHS is a map-drawing tool for **uncertainty quantification**. It is especially natural when the “inputs” are model parameters rather than high-dimensional Brownian increments.

> **IMPORTANT**
> LHS of parameters explores **model uncertainty**. Pathwise Monte Carlo under a fixed parameter explores **aleatory** noise. They are complementary, not substitutes.

---

## Practical View

### Two distinct use cases

| Use | What is sampled | Role |
|-----|-----------------|------|
| Parameter UQ | \((\mu,\sigma,\lambda,\ldots)\) | Model-risk / sensitivity grids |
| Noise design | Uniform → Gaussian factors | Mild variance reduction vs IID |

For path finance with \(d=\) (factors × time steps) large, plain LHS often loses to well-designed [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo) with Brownian bridging. Prefer LHS for **parameter** hypercubes and low-\(d\) scenario designs.

```mermaid
flowchart LR
  Params[Parameter hypercube] --> LHS[LHS design]
  LHS --> Runs[Inner MC per design point]
  Runs --> Surface[Response surface of risk metrics]
```

### Lab checklist (PLANNED)

1. Declare which variables are LHS dimensions (parameters vs noise).  
2. Choose \(n\) (design size) and optional maximin / correlation-control optimization.  
3. Transform uniforms through inverse CDFs of intended marginals.  
4. For each design point, run inner path MC with recorded seeds.  
5. Summarize metric surfaces (ES, drawdown, breach rates)—no fabricated Sharpe.  
6. Store the design matrix with the experiment registry.

> **RESEARCH NOTE**
> Optimized LHS (maximin distance, centered, orthogonal arrays) can reduce pairwise correlations among columns. Still not a magic shield against curse of dimensionality.

> **WARNING**
> Plotting a pretty LHS grid and picking the “best” parameter by in-sample P&amp;L is optimization on noise. Treat the surface as **diagnostic**, not as a trading dial.

---

## Mathematical View

Let \(U^{(1)},\ldots,U^{(n)}\in[0,1]^d\). An LHS design satisfies: for each coordinate \(j=1,\ldots,d\), the set

\[
\big\{\lceil n U^{(i)}_j\rceil:i=1,\ldots,n\big\}
\]

is a permutation of \(\{1,\ldots,n\}\) (up to centering conventions). A common construction:

\[
U^{(i)}_j=\frac{\pi_j(i)-V_{ij}}{n},
\]

where \(\pi_j\) is a random permutation and \(V_{ij}\sim\mathrm{Unif}(0,1)\) independent (or centered at \(1/2\)).

Map to target margins: \(X^{(i)}_j=F_j^{-1}(U^{(i)}_j)\). For expectation estimation of \(g(X)\) under product measures, LHS can reduce variance versus IID when \(g\) is additive across coordinates; theory is subtler for strong interactions.

**Space-filling metrics** (maximin, discrepancy) score designs but do not certify financial conclusions.

---

## Failure Modes

| Failure | Why it hurts |
|---------|--------------|
| Treating LHS optima as live parameters | Overfit to design noise |
| Huge \(d\), tiny \(n\) | Margins covered, joints empty |
| Ignoring dependence | Independent margins ≠ realistic copulas |
| Confusing design SE with market risk | False precision |
| No inner \(K\) documentation | Irreproducible nested MC |

---

## How Robber Baron Might Use This (PLANNED)

- Build model-risk hypercubes around forecast generators (vol, jump, drift knobs) feeding strategy evaluation.  
- Couple with [sensitivity-analysis.md](../12-risk/sensitivity-analysis.md) and [scenario-analysis.md](../12-risk/scenario-analysis.md).  
- Prefer QMC + bridging for high-dimensional path integrals; prefer LHS for parameter UQ.  
- Report designs and nested \(K\); never claim LHS “proves” an edge.

Verification of the UQ pipeline ≠ profitability.

---

## Related

- [stratified-sampling.md](11-monte-carlo/stratified-sampling)  
- [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo)  
- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [../12-risk/model-risk.md](../12-risk/model-risk.md)  
- [../12-risk/sensitivity-analysis.md](../12-risk/sensitivity-analysis.md)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
