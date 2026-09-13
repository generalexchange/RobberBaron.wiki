# Pseudo-Random Numbers

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** “Random” in simulation means deterministic algorithms with statistical pretensions—document seeds or lose the science.

---

## Simple View

Computers rarely draw true entropy for every Gaussian shock. **Pseudo-random number generators (PRNGs)** emit long, deterministic sequences that **imitate** randomness. Monte Carlo’s honesty depends on using generators with known period, equidistribution properties, and **reproducible seeding**.

In Robber Baron, a forgotten seed turns a ResearchResult into folklore.

> **IMPORTANT**
> Cryptographic RNGs and simulation RNGs solve different problems. Prefer simulation-oriented generators with split streams for parallel MC.

---

## Practical View

### Lab requirements (PLANNED)

| Requirement | Why |
|-------------|-----|
| Explicit seed | Replay experiments |
| Stream splitting | Parallel without correlation |
| Transform documented | Box–Muller vs inverse CDF vs Ziggurat |
| No clock seeds in CI | Flaky science |
| Library + version logged | Portability |

### Common transforms

- Uniform \(U\sim(0,1)\) → Gaussian via inverse CDF / Ziggurat.  
- Correlated Gaussians via Cholesky of \(\Sigma\).  
- Bernoulli / Poisson for jumps via standard methods.

```mermaid
flowchart LR
  Seed[Seed] --> PRNG[PRNG stream]
  PRNG --> U[Uniforms]
  U --> Z[Gaussians / other]
  Z --> Path[Path generator]
```

> **RESEARCH NOTE**
> Counter-based PRNGs (Philox, ARS) map `(key, counter) → bits`, ideal for GPUs and path_id indexing.

> **WARNING**
> `rand()` legacy APIs, shared global state, and modulo bias have no place in serious research stacks.

---

## Mathematical View

A PRNG is a map \(x_{n+1}=f(x_n)\) on a finite state space, with output function \(g(x_n)\in[0,1]\). Period \(\le\) state cardinality. Statistical test batteries (BigCrush, etc.) probe defects—but passing tests ≠ proof of suitability for every integrand.

For Monte Carlo CLTs, we treat outputs as i.i.d. samples from the target—an approximation whose quality depends on the generator and dimension.

Quasi-Monte Carlo replaces randomness with low-discrepancy sequences—see [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo)—still often **randomized** for error estimation.

---

## Failure Modes

| Failure | Consequence |
|---------|-------------|
| Unseeded runs | Irreproducible |
| Shared mutable RNG | Race-corrupted streams |
| Short period in huge \(K\) | Artifact correlations |
| Poor high-dimension behavior | Biased QMC/MC hybrids |
| Seeding from outcome | Circular “luck” |

---

## How Robber Baron Might Use This (PLANNED)

- Central RNG service: seed → streams → transforms, logged in experiment registry.  
- Counter-based generators for parallel/GPU.  
- Parity tests across platforms within tolerance.  
- Forbid nondeterministic seeds in verification badges.

Reproducible noise ≠ profitability.

---

## Related

- [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo)  
- [parallel-simulation.md](11-monte-carlo/parallel-simulation)  
- [gpu-simulation.md](11-monte-carlo/gpu-simulation)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [../16-research/deterministic-research.md](../16-research/deterministic-research.md)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
