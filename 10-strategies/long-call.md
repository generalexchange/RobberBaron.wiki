# Long Call

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

**Long** call option (right to buy at \(K\)).

---

## Payoff / max / breakeven

| Item | Formula (expiry, premium \(c\)) |
|------|----------------------------------|
| Payoff | \((S_T-K)^+ - c\) (undiscounted schematic) |
| Max profit | Unlimited in theory |
| Max loss | Premium \(c\) |
| Breakeven | \(K + c\) |

```mermaid
flowchart LR
  OT[S_T < K] --> Loss[Lose premium]
  IT[S_T > K+c] --> Gain[Intrinsic - premium]
```

---

## Greeks / vol / theta

Long delta (call), long gamma, long vega, typically negative theta. Needs move **or** IV expansion enough to overcome decay—under research measures, not hope.

---

## Typical use (descriptive)

Bullish convexity with defined cash risk (premium).

---

## Failure modes

- Slow grind up with IV crush.  
- Wrong strike/expiry.  
- Illiquid wide markets.  
- Overpaying for event premium.

---

## Liquidity / assignment / costs

Long calls are rarely assigned against you (you hold the right). Costs: debit spread + fees. Exercise decisions near expiry matter for American calls.

---

## How Robber Baron might evaluate (PLANNED)

Sample \(\hat{F}\) over horizon matching expiry; include IV scenarios for MTM paths if exit before expiry; compare to delta-matched stock; score pathwise loss of 100% premium probability vs upside. No edge claims.

---

## Related

- [long-put.md](10-strategies/long-put) · [vertical-spreads.md](10-strategies/vertical-spreads) · [straddle.md](10-strategies/straddle)  
