# Fat Tails

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Fat tails** means extreme moves occur more often than a normal (or lognormal) model predicts. Kurtosis is high; sample maxima dominate risk. Options wings and short-premium P&amp;L live in the tails.

---

## Practical View

### Diagnostics (lab)

- Excess kurtosis of returns.  
- QQ plots vs normal / Student-t.  
- Hill estimator for tail index (careful!).  
- Compare BS wing IVs to historical extremes (different measures!).

```mermaid
flowchart LR
  Returns[Return sample] --> Tail[Tail stats]
  Surface[IV wings] --> RN[Risk-neutral tails]
  Tail --> MC[P-forecast MC]
  RN --> Mark[Marking]
```

> **WARNING**
> Estimating tails from short samples is noisy. Pretending a precise 0.01% quantile from 2 years of daily data is fiction.

### Robber Baron (PLANNED)

Forecast distributions should allow heavy tails (mixture, t, jumps, EVT overlays). Strategy scores must weight tail functionals, not only means.

---

## Mathematical View

For returns \(r\), power-law tail sketch:

\[
\mathbb{P}(|r|>x) \sim L(x)\, x^{-\alpha},\quad x\to\infty.
\]

Finite variance requires \(\alpha>2\); mean requires \(\alpha>1\). Student-t with low df is a common research choice; still parametric.

Normal baselines underestimate \(\mathbb{P}(|r|>k\sigma)\) for large \(k\) in most markets.

---

## Related

- [extreme-value-theory.md](09-options/extreme-value-theory)  
- [volatility-smile.md](09-options/volatility-smile)  
- [../12-risk/cvar.md](../12-risk/cvar.md)  
