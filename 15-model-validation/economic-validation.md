# Economic Validation

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../14-backtesting/transaction-costs.md`](../14-backtesting/transaction-costs.md), [`../14-backtesting/liquidity.md`](../14-backtesting/liquidity.md), [`strategy-score.md`](15-model-validation/strategy-score)

---

## Simple View

**Economic validation** asks whether a result remains decision-relevant after frictions, constraints, and realistic implementation—not merely whether a statistical score improved.

> **IMPORTANT**
> Beating a baseline on paper with fantasy fills is not economic validation.

---

## Practical View

### Checklist

| Check | Question |
|-------|----------|
| Costs | Net of versioned cost model + stress? |
| Capacity | Sensible at declared size? |
| Turnover | Compatible with stated horizon? |
| Constraints | Margin, locates, mandates respected? |
| Tail | Ruin paths acceptable under policy? |
| Actionability | Signal latency fits execution tier? |
| Opportunity | Better than doing the simple thing? |

### Stress envelope (concept)

Report metrics under \(\{C_-, C_0, C_+\}\) cost settings and liquidity haircuts. Collapse to a single “net Sharpe” only with explicit primary setting declared *before* search.

> **WARNING**
> Do not pick the cost setting that salvages the narrative.

---

## Mathematical View

Utility or score \(\Phi\) applied to net wealth law:

\[
\Phi\big(\mathrm{Law}(W^{\mathrm{net}}(\pi; C, L))\big)
\overset{?}{\ge}
\Phi\big(\mathrm{Law}(W^{\mathrm{net}}(\pi_b; C, L))\big) + \delta
\]

for pre-registered margin \(\delta\) (policy-specific when implemented—not a fake global constant here).

---

## Robber Baron use case (PLANNED)

**Intent:** Strategy cards cannot reach high tiers without economic battery artifacts.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`robustness.md`](15-model-validation/robustness)  
- [`../12-risk/`](../12-risk/)  
- [`../14-backtesting/failure-modes.md`](../14-backtesting/failure-modes.md)  

---

*If it only works before the bill, it doesn’t work.*
