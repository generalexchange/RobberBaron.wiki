# Jump Risk

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Jump risk** is the hazard of discontinuous moves in the underlying (earnings gaps, crashes, gaps over weekends). Diffusion Greeks and continuous-hedging stories fail at jumps. Short-gamma / short-put structures are especially exposed.

---

## Practical View

| Source | Example |
|--------|---------|
| Idiosyncratic | Earnings, FDA, fraud |
| Systematic | Crash, geo shock |
| Microstructure | Trading halts, reopen prints |

```mermaid
flowchart LR
  Jump[Jump in S] --> Gap[Gap P&L]
  Gap --> ShortG[Short gamma hurt]
  Gap --> Barrier[Barrier knock]
```

### Lab requirements (PLANNED)

- Include jump scenarios in stress sets.  
- Separate overnight vs intraday dynamics when forecasting.  
- Do not rely on BS continuous paths for short-premium evaluation.

> **IMPORTANT**
> A strategy that “never lost in a GBM backtest” can still be ruined by one jump. Verification on diffusion paths ≠ robustness.

---

## Mathematical View

Merton jump-diffusion (sketch):

\[
\frac{dS_t}{S_{t-}} = (r-q-\lambda\mathbb{E}[e^{J}-1])dt + \sigma dW_t + (e^{J}-1)\,dN_t,
\]

where \(N\) is Poisson with intensity \(\lambda\) and \(J\) is the jump size distribution. Lévy models generalize to infinite-activity jumps.

---

## Related

- [fat-tails.md](09-options/fat-tails)  
- [../11-monte-carlo/stochastic-processes.md](../11-monte-carlo/stochastic-processes.md)  
- [../12-risk/tail-risk.md](../12-risk/tail-risk.md)  
