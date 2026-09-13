# Volatility Smile

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

The **volatility smile** is the pattern that IV is often **higher for low and high strikes** than for near-ATM strikes (a U-shape), especially in FX and some equities. Equity index markets often show a strong **skew** (downside puts richer) rather than a symmetric smile—see [volatility-skew.md](09-options/volatility-skew).

Black–Scholes assumes flat vol; the smile is empirical evidence that the world is not BS.

---

## Practical View

### What the smile encodes (heuristically)

- Fat tails / jumps → wing IVs lift.  
- Demand for crash protection → put wing / skew.  
- Supply/demand and dealer hedging → persistent shape.  
- Discrete events (earnings) → term bumps.

```mermaid
flowchart LR
  Prices[OTM prices] --> IV[IV by strike]
  IV --> Smile[Smile / skew shape]
  Smile --> Interp[Model choice]
```

### Lab experiments (research, not trading advice)

1. Plot \(k\mapsto\sigma_{\mathrm{imp}}(k,T)\) for fixed \(T\).  
2. Compare across \(T\) (term structure of smile).  
3. Shock wings vs belly in Monte Carlo scenario sets.  
4. Ask whether your dynamics (Heston, SABR, jumps) can **generate** the observed smile after calibration.

> **IMPORTANT**
> Fitting a smile does not mean your forecast of realized moves is correct. Calibration \(\neq\) predictive skill.

---

## Mathematical View

### Smile as map

\[
\sigma_{\mathrm{imp}}(\,\cdot\,,T):\mathcal{K}\to\mathbb{R}_+.
\]

### Model-generated smiles

Under a candidate dynamics for \(S\), European prices \(C^{\mathrm{model}}(K)\) imply

\[
\sigma_{\mathrm{imp}}^{\mathrm{model}}(K) = \mathrm{BS}^{-1}\!\big(C^{\mathrm{model}}(K)\big).
\]

Calibration seeks parameters \(\theta\) minimizing a weighted distance:

\[
\theta^\star \in \arg\min_\theta \sum_i \omega_i\big(\sigma_{\mathrm{imp}}^{\mathrm{model}}(K_i;\theta)-\sigma_{\mathrm{imp}}^{\mathrm{mkt}}(K_i)\big)^2
\]

(or price-space analogues). See [calibration.md](09-options/calibration).

### Wing asymptotics (Gatheral / Lee, sketch)

Lee’s moment formula links wing slopes of IV to the tails of the risk-neutral distribution. Extreme wings are fragile empirically—liquidity and quotes degrade.

> **RESEARCH NOTE**
> Robber Baron should treat wing IV as **high uncertainty inputs**. Strategy scores that depend critically on far-wing marks need explicit sensitivity analysis.

---

## Related

- [volatility-skew.md](09-options/volatility-skew)  
- [fat-tails.md](09-options/fat-tails)  
- [volatility.md](09-options/volatility)  
