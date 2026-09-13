# Implied Volatility

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Implied volatility (IV)** is the volatility number you plug into a pricing formula (often Black/Black–Scholes) so that model price equals **observed market price**.

IV is a **language for quoting prices**, not a promise that the underlying “will realize” that vol.

---

## Practical View

### Inversion workflow

```mermaid
flowchart LR
  Mkt[Market price] --> Inv[Numerical invert BS/Black]
  Param[S,K,r,q,T] --> Inv
  Inv --> IV[sigma_imp]
```

### Lab rules

1. State the **model** used for inversion (Black76 vs BS with yield, etc.).  
2. State **inputs**: forward vs spot, dividends, rates, borrow.  
3. Handle **bid/ask**: IV(bid) vs IV(ask) vs mid—disclose.  
4. Reject or flag prices that violate arb bounds (no real IV).  

> **IMPORTANT**
> Two desks can report different IVs for the same option if rate/dividend/borrow conventions differ. Robber Baron must version those conventions (**PLANNED**).

### Uses in Robber Baron (PLANNED)

| Use | Not a use |
|-----|-----------|
| Compress chain prices into a surface | “IV says the market will crash” |
| Benchmark model prices | Direct buy/sell oracle |
| Stress vol shocks in scenarios | Proof of forecast skill |

---

## Mathematical View

### Definition

Let \(C^{\mathrm{mkt}}\) be the market call price. Define \(\sigma_{\mathrm{imp}}\) by:

\[
C^{\mathrm{BS}}(S,K,r,q,\tau;\sigma_{\mathrm{imp}}) = C^{\mathrm{mkt}}.
\]

Existence/uniqueness holds under standard conditions when \(C^{\mathrm{mkt}}\) lies strictly between arb bounds.

### Vega and Newton inversion

Near the root,

\[
\sigma_{n+1} = \sigma_n - \frac{C^{\mathrm{BS}}(\sigma_n)-C^{\mathrm{mkt}}}{\mathcal{V}(\sigma_n)},
\]

where \(\mathcal{V}=\partial C/\partial\sigma\) is vega. Deep OTM/ITM vegas are tiny → numerically fragile.

### IV is not expected realized vol

In general:

\[
\sigma_{\mathrm{imp}} \neq \mathbb{E}^{\mathbb{P}}[\sigma_{\mathrm{realized}}].
\]

Risk premia, jumps, and discrete hedging effects wedge them apart. Robber Baron’s forecast layer may model realized/forward vol objects separately from IV (**PLANNED**).

> **RESEARCH NOTE**
> Comparing IV to subsequent realized vol is a **research experiment** with many biases (overlapping samples, overnight gaps, index vs single name). It is not automatic validation of a trading rule.

---

## Related

- [volatility-surface.md](09-options/volatility-surface)  
- [volatility-smile.md](09-options/volatility-smile)  
- [black-scholes.md](09-options/black-scholes)  
- [volatility.md](09-options/volatility)  
