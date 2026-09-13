# Stratified Sampling

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Variance reduction improves estimator precision under a fixed model—it does not improve the model.

---

## Simple View

Imagine estimating the average height of a city by surveying randomly. If you draw mostly from one neighborhood, your estimate wobbles. **Stratified sampling** divides the city into districts (strata), samples within each, and recombines with known district weights. The estimate of the city mean becomes stabler because each district is forced into the sample.

In Monte Carlo for markets, the “city” is the probability space of driving noise (or terminal factors). The “districts” might be intervals of a standard normal that drives \(S_T\), or bins of a volatility factor. You do not invent more truth—you allocate simulation budget so rare but important regions are not accidentally under-sampled.

Standing inside a crude IID cloud, terminal prices may clump by chance. Stratification is a quiet discipline: *make the cloud cover its map*.

> **IMPORTANT**
> Stratification reduces **Monte Carlo variance**. It does not shrink model error, fat-tail misspecification, or strategy risk that lives outside your strata.

---

## Practical View

### When stratification helps

| Setting | Why it helps |
|---------|--------------|
| Terminal-distribution functionals | Payoffs that depend mainly on \(S_T\) |
| VaR / ES estimation | Force mass into loss bins of interest |
| Event / binary payoffs | Ensure both “hit” and “miss” regions appear |
| Parameter sweeps | Stratify uncertain inputs (model-risk grids) |

### Lab recipe (PLANNED)

1. Choose a low-dimensional stratification variable \(U\) (e.g. \(Z_T\) for terminal Brownian).  
2. Partition into strata \(A_i\) with known probabilities \(p_i=\mathbb{P}(U\in A_i)\).  
3. Allocate \(K_i\) paths to stratum \(i\) (proportional or Neyman).  
4. Within each stratum, sample conditionally (e.g. truncated normals; Brownian bridge for paths).  
5. Form the stratified mean; report SE from within-stratum variances.  
6. Record the partition and allocation in the experiment card.

```mermaid
flowchart TB
  Space[Probability space] --> Strata[Strata A_i]
  Strata --> Sample[Sample within A_i]
  Sample --> Weight[Weight by p_i]
  Weight --> Est[Stratified estimator]
```

### Allocation choices

- **Proportional:** \(K_i \propto p_i\) — simple, robust.  
- **Neyman:** \(K_i \propto p_i\sigma_i\) — optimal if stratum SDs \(\sigma_i\) known; needs pilot runs.  
- **Tail-heavy:** deliberately oversample extreme strata for ES / barrier hits, then reweight carefully.

> **RESEARCH NOTE**
> Stratifying one margin of a high-dimensional path leaves other directions crude. Pair with Brownian-bridge constructions, [latin-hypercube.md](11-monte-carlo/latin-hypercube), or [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo) when dimension grows.

> **WARNING**
> Do not “stratify after the fact” by discarding paths. That changes the measure silently and biases risk metrics.

---

## Mathematical View

Let \(g(X)\) be the payoff functional and \(\mu=\mathbb{E}[g(X)]\). Partition the sample space into disjoint strata \(A_i\) with \(p_i=\mathbb{P}(A_i)>0\). Conditional means and variances:

\[
\mu_i=\mathbb{E}[g\mid A_i],\qquad
\sigma_i^2=\mathrm{Var}(g\mid A_i).
\]

Then \(\mu=\sum_i p_i\mu_i\). With \(K_i\) i.i.d. draws from the conditional law on \(A_i\),

\[
\hat{\mu}=\sum_i p_i\bar{g}_i,\qquad
\mathrm{Var}(\hat{\mu})=\sum_i p_i^2\frac{\sigma_i^2}{K_i}.
\]

Compared with crude MC (\(K=\sum K_i\)),

\[
\mathrm{Var}_{\mathrm{crude}}=\frac{1}{K}\sum_i p_i\big(\sigma_i^2+(\mu_i-\mu)^2\big),
\]

stratification removes the between-stratum mean contribution from the sampling variance when allocation matches design—hence the classic variance reduction when \(\mu_i\) differ.

**Neyman allocation** (fixed \(K\)):

\[
K_i^\star = K\frac{p_i\sigma_i}{\sum_j p_j\sigma_j}.
\]

For geometric Brownian motion driven by a single terminal \(Z\sim\mathcal{N}(0,1)\), strata on \(Z\) induce strata on \(S_T\). Path-dependent payoffs need bridges: sample \(Z_T\) in-stratum, then fill the path conditionally.

---

## Failure Modes

| Failure | Symptom | Mitigation |
|---------|---------|------------|
| Bad strata | No variance drop | Choose \(U\) correlated with \(g\) |
| Estimated \(p_i\) wrong | Bias | Use known analytic strata |
| Overfitting Neyman to pilots | Optimistic SE | Hold out SE on fresh seeds |
| Ignoring path dependence | Terminal strata ≠ path strata | Brownian bridge |
| Confusing precision with truth | Tight CI, wrong model | Stress alternative generators |

---

## How Robber Baron Might Use This (PLANNED)

Robber Baron’s Monte Carlo engine may stratify:

- Terminal driving noise when evaluating European-style strategy settlements under \(\hat{F}\).  
- Loss-region bins when estimating [expected shortfall](../12-risk/expected-shortfall.md) of strategy \(\Pi\).  
- Model-parameter strata in [model-risk](../12-risk/model-risk.md) sweeps (distinct from path MC).

Always report: stratum definition, \(K_i\), estimated within-stratum variances, and that metrics are **under the stated generator**—not market promises. Verification that stratified MC runs ≠ profitability.

---

## Related

- [latin-hypercube.md](11-monte-carlo/latin-hypercube)  
- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [importance-sampling.md](11-monte-carlo/importance-sampling)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [confidence-intervals.md](11-monte-carlo/confidence-intervals)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
