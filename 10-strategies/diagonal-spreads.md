# Diagonal Spreads

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

Different **strikes** and **expiries** (diagonal). Common pattern: long LEAP / far option + short nearer option at different strike (poor-man’s covered call style variants exist descriptively).

---

## Payoff / max / breakeven

Path-dependent management problem; no single universal breakeven. Treat as a two-factor (spot + surface) residual claim.

---

## Greeks / vol / theta

Mixture of vertical + calendar exposures. Net delta often intentional; vega usually longer-dated dominant; theta mixed.

---

## Typical use (descriptive)

Directional + term-structure hybrid overlays.

---

## Failure modes

- Spot trend against delta.  
- IV term twist.  
- Repeated short-leg assignment / roll friction.  
- LEAP liquidity.

---

## Liquidity / assignment / costs

Higher operational complexity; costs compound with rolls.

---

## How Robber Baron might evaluate (PLANNED)

State roll policy as part of \(\pi\); MC with surface dynamics; compare to covered call and vertical baselines. Research only.

---

## Related

- [calendar-spreads.md](10-strategies/calendar-spreads) · [covered-call.md](10-strategies/covered-call) · [vertical-spreads.md](10-strategies/vertical-spreads)  
