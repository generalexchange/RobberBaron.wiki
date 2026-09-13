# Strangle

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

**OTM call + OTM put**, same expiry. Long or short.

---

## Payoff / max / breakeven

Cheaper than ATM straddle typically; needs larger move for long strangle to pay. Short strangle: credit with theoretically unlimited upside risk and large downside risk unless winged (→ condor).

---

## Greeks / vol / theta

Similar qualitative signs to straddle but smaller premium and different strike risk buckets; short strangle short wings of the distribution.

---

## Typical use (descriptive)

Long: cheaper convexity on big moves. Short: wider “range” than short straddle—still dangerous.

---

## Failure modes

Same family as straddles/condors; gaps through either strike; IV expansion against shorts.

---

## Liquidity / assignment / costs

OTM strikes may be wider; short assignment when tested.

---

## How Robber Baron might evaluate (PLANNED)

Place strikes on \(\hat{F}\) quantiles; compare short strangle vs iron condor (cost of wings); stress both tails asymmetrically using skew scenarios.

---

## Related

- [straddle.md](10-strategies/straddle) · [iron-condor.md](10-strategies/iron-condor)  
