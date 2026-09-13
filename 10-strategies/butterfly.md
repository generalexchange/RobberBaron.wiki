# Butterfly

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

Same expiry, three strikes (typically): long wing, short 2× body, long wing (call fly or put fly). Can be debit (long fly) or reverse.

**Long call butterfly:** \(+1\,K_1\), \(-2\,K_2\), \(+1\,K_3\) with \(K_1<K_2<K_3\) equally spaced often.

---

## Payoff / max / breakeven

Long fly: max profit near body strike; max loss = net debit; breakevens between wings. Defined risk.

---

## Greeks / vol / theta

Long fly: typically long gamma near body as expiry approaches if near \(K_2\), short vega in many regimes—context dependent. Precise signs need a model snapshot.

---

## Typical use (descriptive)

Low-cost bet on pinning / low movement around a strike (long fly).

---

## Failure modes

- Spot far from body.  
- Timing wrong (theta/gamma evolution).  
- Body liquidity / narrow markets.

---

## Liquidity / assignment / costs

Three+ strikes; skip-strike flies exist. Short body legs can be assigned (American).

---

## How Robber Baron might evaluate (PLANNED)

Score under concentrated \(\hat{F}\) vs diffuse \(\hat{F}\); include discrete settlement; compare to iron butterfly. No edge claims.

---

## Related

- [iron-butterfly.md](10-strategies/iron-butterfly) · [vertical-spreads.md](10-strategies/vertical-spreads)  
