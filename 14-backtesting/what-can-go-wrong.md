# What Can Go Wrong

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`failure-modes.md`](14-backtesting/failure-modes), [`../15-model-validation/quantitative-research-checklist.md`](../15-model-validation/quantitative-research-checklist.md)

---

## Simple View

This is the **operator-facing short list**: what goes wrong most often when humans (or future automation) run historical simulations in the Robber Baron research loop.

For the full encyclopedia, see [`failure-modes.md`](14-backtesting/failure-modes).

> **WARNING**
> If you only remember one thing: **beautiful ≠ true**.

---

## Practical View — Top traps

1. **Same-bar leakage** — signal and return share a timestamp illegally.  
2. **Costs ignored** — gross curves presented as tradeable.  
3. **Survivorship** — dead names missing.  
4. **Unlogged search** — fifty tries, one reported.  
5. **Non-nested walk-forward** — test used for tuning.  
6. **Holdout contamination** — “just one peek.”  
7. **Liquidity fiction** — size that the tape couldn’t absorb.  
8. **Options mid fills** — multi-leg fantasy.  
9. **Metric shopping** — objective chosen after results.  
10. **Claim inflation** — verification language sold as profit.

### Two-minute preflight

- [ ] Decision clock ≠ illegal lookahead  
- [ ] Cost model named and stressed  
- [ ] Universe is PIT  
- [ ] Trial count recorded  
- [ ] Baseline present  
- [ ] Claim matches tier  

> **IMPORTANT**
> Passing preflight is hygiene. It is not a profitability certificate.

---

## Mathematical View

Operator errors map to bias in \(\hat\Phi\) or understated uncertainty \(\widehat{\mathrm{Var}}(\hat\Phi)\). The research goal is not \(\hat\Phi\) large; it is \(\hat\Phi\) **honest** under a declared protocol.

---

## Robber Baron use case (PLANNED)

**Intent:** Surface this checklist in research notebooks and CI for experiment submission.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`backtesting-overview.md`](14-backtesting/backtesting-overview)  
- [`../16-research/research-disclaimer.md`](../16-research/research-disclaimer.md)  
- [`../26-policies/what-robber-baron-should-not-become.md`](../26-policies/what-robber-baron-should-not-become.md)  

---

*Assume it can go wrong—then prove the protocol still holds.*
