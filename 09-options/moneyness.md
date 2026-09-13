# Moneyness

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Moneyness** describes where the strike sits relative to the underlying (or forward):

| Label | Call intuition | Put intuition |
|-------|----------------|---------------|
| **ITM** (in-the-money) | \(S > K\) | \(S < K\) |
| **ATM** (at-the-money) | \(S \approx K\) | \(S \approx K\) |
| **OTM** (out-of-the-money) | \(S < K\) | \(S > K\) |

ATM can mean spot ATM, forward ATM, or delta-neutral ATM—state which.

---

## Practical View

### Common moneyness conventions

| Convention | Definition (typical) |
|------------|----------------------|
| Spot moneyness | \(S/K\) or \(K/S\) |
| Forward moneyness | \(F/K\) |
| Log-moneyness | \(k = \ln(K/F)\) |
| Delta moneyness | Strike corresponding to a fixed Black delta |

```mermaid
flowchart LR
  S[Spot / Forward] --> M[Moneyness map]
  K[Strike] --> M
  M --> L[ITM / ATM / OTM labels]
  M --> Surf[Surface coordinates]
```

### Lab pitfalls

- Mixing spot-ATM and forward-ATM when comparing surfaces across rates/dividends.  
- Calling 50-delta “ATM” without specifying sticky-strike vs sticky-delta.  
- Using moneyness labels as liquidity proxies blindly (OTM ≠ always illiquid).

> **WARNING**
> “Cheap OTM puts” narratives often ignore crash premium and liquidity. Robber Baron must not convert moneyness slang into alpha claims.

---

## Mathematical View

### Log-moneyness

\[
k = \ln\!\left(\frac{K}{F_{t,T}}\right).
\]

Black implied total variance \(w(k,T)=\sigma_{\mathrm{imp}}^2(k,T)\,T\) is often studied as a function of \(k\).

### Intrinsic vs time value

\[
V = \underbrace{V_{\mathrm{intr}}}_{\text{exercise value}} + \underbrace{V_{\mathrm{time}}}_{\text{remainder}}.
\]

For European calls, intrinsic is often taken as \((S e^{-q\tau}-K e^{-r\tau})^+\) in forward terms, or \((S-K)^+\) in casual spot terms—**label the convention**.

### Delta as moneyness (Black)

Under Black, call delta \(\Delta = e^{-q\tau}N(d_1)\) can invert to a strike \(K(\Delta)\). Surfaces quoted in delta space are common in FX.

> **IMPLEMENTATION NOTE**
> A future surface module should store the moneyness convention as metadata on every IV quote (**PLANNED**).

---

## Related

- [implied-volatility.md](09-options/implied-volatility)  
- [volatility-surface.md](09-options/volatility-surface)  
- [expiration.md](09-options/expiration)  
