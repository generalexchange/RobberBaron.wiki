# Antithetic Variates

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Pairing random shocks is a variance trick, not a hedge against being wrong about the market.

---

## Simple View

Flip a coin many times to estimate a mean payoff. Noise cancels slowly. **Antithetic variates** say: for every random draw \(Z\), also evaluate the mirrored draw \(-Z\) (or \(1-U\) for uniforms), average the pair, then average pairs. When the payoff is roughly monotone in the driver, the pair is negatively correlated and the average is quieter.

In geometric Brownian motion, if one path uses Brownian increments \(\Delta W\), its antithetic twin uses \(-\Delta W\). One path drifts “up,” the twin “down”; shared structure cancels in the mean estimate.

> **IMPORTANT**
> Antithetics help when \(g(Z)\) and \(g(-Z)\) are negatively correlated. For strongly non-monotone payoffs, gains can vanish—or rarely hurt.

---

## Practical View

### Implementation sketch

1. Draw \(Z^{(k)}\) (or uniforms \(U^{(k)}\)).  
2. Evaluate \(g(Z^{(k)})\) and \(g(-Z^{(k)})\).  
3. Use pair average \(\bar g^{(k)}=\tfrac12\big(g(Z^{(k)})+g(-Z^{(k)})\big)\).  
4. Estimate \(\mu\) by averaging \(\bar g^{(k)}\) over \(K/2\) independent pairs.  
5. Compute SE from the pair averages (not treating \(K\) as fully independent singles).

| Works well | Often weak |
|------------|------------|
| European calls under GBM | Digitals / barriers near discontinuities |
| Smooth Lipschitz payoffs | Highly oscillatory integrands |
| Symmetric noise around 0 | Biased generators without reflection symmetry |

```mermaid
flowchart LR
  Z[Driver Z] --> G1[g(Z)]
  ZN[Driver -Z] --> G2[g(-Z)]
  G1 --> Avg[Pair average]
  G2 --> Avg
  Avg --> Mu[Estimator]
```

> **RESEARCH NOTE**
> Combining antithetics with [control-variates.md](11-monte-carlo/control-variates) is common. Combining with [importance-sampling.md](11-monte-carlo/importance-sampling) needs care: the antithetic of an importance-changed draw is not automatically optimal.

> **WARNING**
> Reporting \(K\) as “number of paths” when half are antithetic twins without adjusting degrees of freedom overstates independence and understates SE.

---

## Mathematical View

Let \(Y_1=g(Z)\), \(Y_2=g(-Z)\), and \(\bar Y=\tfrac12(Y_1+Y_2)\). Then \(\mathbb{E}[\bar Y]=\mathbb{E}[Y_1]\) if \(Z\stackrel{d}{=}-Z\). Variance:

\[
\mathrm{Var}(\bar Y)=\frac14\big(\mathrm{Var}(Y_1)+\mathrm{Var}(Y_2)+2\mathrm{Cov}(Y_1,Y_2)\big).
\]

If \(\mathrm{Var}(Y_1)=\mathrm{Var}(Y_2)\) and \(\mathrm{Cov}(Y_1,Y_2)<0\), \(\mathrm{Var}(\bar Y)<\tfrac12\mathrm{Var}(Y_1)\), beating two independent draws at equal evaluation cost.

For monotone \(g\) and symmetric \(Z\), theory guarantees non-positive covariance in classic settings (e.g. GBM call on terminal \(S_T(Z)\)).

Pathwise: apply sign flip to the entire increment vector (or Brownian path). For multi-factor models, flip all factors or a designated subset—document the choice.

---

## Failure Modes

| Failure | Symptom |
|---------|---------|
| Non-monotone \(g\) | Little/no variance drop |
| Incorrect SE with paired samples | Overconfident CI |
| Broken symmetry after IS change of measure | Subtle bias / weak pairing |
| Only flipping one of many factors | Incomplete pairing |
| Marketing “2× paths” | Diluted independence |

---

## How Robber Baron Might Use This (PLANNED)

- Default low-cost variance reduction for smooth European-style strategy settlements under Gaussian drivers.  
- Always estimate SE on **pair means**.  
- Disable or flag antithetics for discontinuous barrier-style research claims until validated.  
- Combine judiciously with stratification and controls; document the stack.

Verification that antithetic SE shrank ≠ profitability.

---

## Related

- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [control-variates.md](11-monte-carlo/control-variates)  
- [pseudo-random-numbers.md](11-monte-carlo/pseudo-random-numbers)  
- [geometric-brownian-motion.md](11-monte-carlo/geometric-brownian-motion)  
- [confidence-intervals.md](11-monte-carlo/confidence-intervals)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
