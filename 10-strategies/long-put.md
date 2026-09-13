# Long Put

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

**Long** put (right to sell at \(K\)).

---

## Payoff / max / breakeven

| Item | Expiry schematic |
|------|------------------|
| Payoff | \((K-S_T)^+ - p\) |
| Max profit | \(K - p\) (if \(S\to 0\)) |
| Max loss | Premium \(p\) |
| Breakeven | \(K - p\) |

---

## Greeks / vol / theta

Negative delta, long gamma, long vega, typically negative theta. Crash convexity vs decay tradeoff.

---

## Typical use (descriptive)

Bearish view or hedge building-block (see [protective-put.md](10-strategies/protective-put)).

---

## Failure modes

- Sideways / rally with decay.  
- Vol crush after buying rich skew.  
- Wrong tenor for the forecast horizon.

---

## Liquidity / assignment / costs

Long put: you choose exercise. OTM puts may be wide. Event IV often elevated—research must mark entry IV regime.

---

## How Robber Baron might evaluate (PLANNED)

Joint scenarios of spot and IV; compare hedge effectiveness vs cost; ES improvement on a stock book vs premium drag. Not a recommendation to buy puts.

---

## Related

- [long-call.md](10-strategies/long-call) · [protective-put.md](10-strategies/protective-put) · [../09-options/volatility-skew.md](../09-options/volatility-skew.md)  
