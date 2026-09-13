# Quasi-Monte Carlo

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Low discrepancy is a geometric property of point sets—not a guarantee of calibrated forecasts.

---

## Simple View

Ordinary Monte Carlo sprinkles points at random in the unit cube. **Quasi-Monte Carlo (QMC)** places points more evenly using low-discrepancy sequences (Sobol’, Halton, lattice rules). For smooth integrands in moderate dimension, errors can fall faster than the canonical \(1/\sqrt{K}\) Monte Carlo rate.

Finance catch: path simulation makes dimension = factors × time steps—often huge. Effective dimension reduction (Brownian bridge, PCA constructions) makes QMC practical.

> **IMPORTANT**
> Raw QMC is deterministic. For confidence intervals, use **randomized QMC (RQMC)** or other error estimators—don’t paste IID SE formulas onto Sobol’ points.

---

## Practical View

### When QMC shines

| Setting | Notes |
|---------|-------|
| Smooth European payoffs | Classic win |
| Moderate effective dimension | Bridge/PCA help |
| Parameter integration | UQ integrals |

### When to be cautious

| Setting | Notes |
|---------|-------|
| Hard discontinuities | Digitals, barriers—may need smoothing |
| Untamed high dimension | Advantage fades |
| Tail IS hybrids | Design carefully |

```mermaid
flowchart LR
  Cube[Unit cube points] --> Map[Inverse CDF / bridge]
  Map --> Path[Paths]
  Path --> G[Smooth g]
  G --> Est[QMC estimate]
```

> **RESEARCH NOTE**
> Sobol’ with Owen scrambling or digital shifts yields RQMC with usable variance estimates while retaining much equidistribution benefit.

> **WARNING**
> Skipping the first points of a sequence “because warmup” without theory can worsen discrepancy. Follow library guidance; document skip/scramble.

---

## Mathematical View

Estimate \(I=\int_{[0,1]^d} f(u)\,du\) by \(\hat I_K=\frac1K\sum_{k=1}^K f(u^{(k)})\). Koksma–Hlawka inequality bounds error by variation of \(f\) times discrepancy of \(\{u^{(k)}\}\)—powerful when both are controlled.

For Gaussian path integrals, map \(u\mapsto Z=\Phi^{-1}(u)\) coordinatewise, then to Brownian via bridge or PCA to concentrate variance in leading coordinates (reduce **effective dimension**).

RQMC: randomize so \(\mathbb{E}[\hat I_K]=I\) while retaining low discrepancy pathwise; estimate \(\mathrm{Var}\) across randomizations.

---

## Failure Modes

| Failure | Result |
|---------|--------|
| IID SE on deterministic QMC | Fake CI |
| High-\(d\) without bridge | Weak gains |
| Discontinuous \(f\) untreated | Erratic error |
| Undocumented scramble | Irreproducible |
| Claiming super-root-\(K\) always | Overpromise |

---

## How Robber Baron Might Use This (PLANNED)

- Optional QMC/RQMC backend for smooth pricing and strategy expectations.  
- Brownian bridge path construction as default companion.  
- RQMC variance across scramblings for ResearchResult uncertainty.  
- Fall back to MC+IS for rare-event tails when QMC struggles.

Even spacing in the cube ≠ profitability.

---

## Related

- [pseudo-random-numbers.md](11-monte-carlo/pseudo-random-numbers)  
- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [stratified-sampling.md](11-monte-carlo/stratified-sampling)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [convergence.md](11-monte-carlo/convergence)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
