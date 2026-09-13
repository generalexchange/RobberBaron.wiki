# Control Variates

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** A tighter Monte Carlo error bar is not a tighter market forecast.

---

## Simple View

You want the average of a noisy payoff \(g(X)\). You also know—or can compute cheaply—the mean of a cousin random variable \(Y\). When \(g\) and \(Y\) move together, you can subtract a calibrated multiple of \((Y-\mathbb{E}[Y])\) from \(g\) and cancel shared noise. That is a **control variate**: using a known average to steady an unknown one.

Classic finance picture: price a slightly exotic claim by simulation while using a Black–Scholes vanilla (same underlyings, known closed form) as the cousin. The difference is smaller variance; the closed form anchors the level.

> **IMPORTANT**
> The control’s mean must be **correct under the same measure** you simulate. A wrong “known” mean injects bias dressed as sophistication.

---

## Practical View

### Recipe

1. Choose \(Y\) highly correlated with \(g\) (same paths, shared Brownian draws).  
2. Know \(\mathbb{E}[Y]\) analytically or to machine precision.  
3. Estimate \(\beta^\star=\mathrm{Cov}(g,Y)/\mathrm{Var}(Y)\) from pilot or same-run samples.  
4. Form \(\tilde g=g-\beta(Y-\mathbb{E}[Y])\); average \(\tilde g\).  
5. Validate variance reduction on held-out seeds; document \(\beta\).

| Good controls | Risky controls |
|---------------|----------------|
| BS vanillas vs nearby claims | “Known mean” from a different model |
| \(\mathbb{E}[S_T]\) under GBM | Empirical mean treated as exact |
| Put–call parity residuals | Controls correlated only in-sample |

```mermaid
flowchart LR
  Path[Shared path X] --> G[g(X)]
  Path --> Y[Y(X)]
  Y --> Adj[Subtract β(Y-EY)]
  G --> Adj
  Adj --> Est[Low-variance estimator]
```

> **RESEARCH NOTE**
> Multiple controls form a regression: \(g-\beta^\top(Y-\mathbb{E}[Y])\). Watch collinearity and overfitting of \(\beta\) when \(K\) is small.

> **WARNING**
> Using realized historical average of \(Y\) as if it were \(\mathbb{E}[Y]\) under the risk-neutral or forecast measure is a common silent bias.

---

## Mathematical View

Unbiasedness for fixed \(\beta\):

\[
\mathbb{E}\big[g(X)-\beta\big(Y-\mathbb{E}[Y]\big)\big]=\mathbb{E}[g(X)].
\]

Variance:

\[
\mathrm{Var}(\tilde g)=\mathrm{Var}(g)-2\beta\mathrm{Cov}(g,Y)+\beta^2\mathrm{Var}(Y).
\]

Optimal coefficient:

\[
\beta^\star=\frac{\mathrm{Cov}(g,Y)}{\mathrm{Var}(Y)},\qquad
\mathrm{Var}(\tilde g^\star)=(1-\rho_{gY}^2)\mathrm{Var}(g).
\]

Estimated \(\hat\beta\) from the same sample introduces a small bias of order \(O(1/K)\) under regularity—usually acceptable for large \(K\). Prefer reporting SE of the controlled estimator, not the crude one.

For strategy research under a real-world forecast \(\hat{\mathbb{P}}\), controls must have known means **under \(\hat{\mathbb{P}}\)**, not under an unrelated pricing measure \(\mathbb{Q}\)—unless you deliberately work under \(\mathbb{Q}\) for marks.

---

## Failure Modes

| Failure | Effect |
|---------|--------|
| Wrong \(\mathbb{E}[Y]\) | Systematic bias |
| Weak correlation | Little gain, wasted compute |
| \(\beta\) fit on tiny \(K\) | Unstable SE |
| Measure mismatch \(\mathbb{P}\) vs \(\mathbb{Q}\) | Philosophically wrong anchor |
| Claiming “priced accurately” | Confuses MC error with model error |

---

## How Robber Baron Might Use This (PLANNED)

- Accelerate pricing / marking of path-dependent research claims when a nearby closed form exists.  
- Stabilize Monte Carlo estimates of expected strategy P&amp;L under parametric generators with known moments (e.g. \(\mathbb{E}[S_T]\) under GBM).  
- Always separate **MC SE** from **model risk**; never publish fake Sharpe from controlled means.  
- Cross-check with [antithetic-variates.md](11-monte-carlo/antithetic-variates) and [importance-sampling.md](11-monte-carlo/importance-sampling).

Verification that control variates reduce SE ≠ profitability.

---

## Related

- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [antithetic-variates.md](11-monte-carlo/antithetic-variates)  
- [importance-sampling.md](11-monte-carlo/importance-sampling)  
- [../09-options/black-scholes.md](../09-options/black-scholes.md)  
- [confidence-intervals.md](11-monte-carlo/confidence-intervals)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
