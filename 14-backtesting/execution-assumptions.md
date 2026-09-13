# Execution Assumptions

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`execution-model.md`](14-backtesting/execution-model), [`event-driven-backtesting.md`](14-backtesting/event-driven-backtesting), [`slippage.md`](14-backtesting/slippage)

---

## Simple View

**Execution assumptions** are the explicit fiction you adopt about how intentions become fills: timing, price, partials, rejects, and interaction with auctions or corporate actions.

Every backtest has them. Honest research **writes them down**.

> **IMPORTANT**
> Unstated assumptions default to optimism. Robber Baron’s planned artifacts will refuse silent defaults for promotion-grade claims.

---

## Practical View

### Assumption checklist (minimum)

| Assumption | Declare |
|------------|---------|
| Decision clock | Bar close? Next open? Intraday timestamp? |
| Fill clock | Same bar? Next bar? +N ms latency? |
| Price convention | Mid, next open, VWAP, worst-of-spread? |
| Order types | Market only? Limits? Pegs? |
| Partials | Allowed? How modeled? |
| Rejects | Venue filters, short locate fails? |
| Multi-leg | Simultaneous or sequential? |
| Corporate actions | Adjustment policy |
| Borrow availability | Always / probabilistic / locate required |

### Common optimistic bundles (avoid as silent defaults)

- Mid fill, zero latency, infinite size  
- Same-bar close decision and close fill with signal using that close  
- Options legs fill independently at mid with no skew move  

### Research practice

Pre-register an **assumption set id**. Sensitivity analysis varies one assumption at a time. See [`../15-model-validation/sensitivity.md`](../15-model-validation/sensitivity.md).

> **RESEARCH NOTE**
> “We assumed realistic execution” is not a declaration. Name the model version.

---

## Mathematical View

An assumption set \(\mathcal{A}\) parameterizes the fill operator \(F_{\mathcal{A}}\). Comparability of two backtests requires either \(\mathcal{A}_1 = \mathcal{A}_2\) or a documented map between them.

Formally, the research claim is about

\[
\Phi\big(\mathrm{Law}(W \mid \pi, \mathcal{D}, \mathcal{A})\big),
\]

not about \(\Phi(\mathrm{Law}(W \mid \pi))\) in the abstract.

---

## Robber Baron use case (PLANNED)

**Intent:** Assumption sets are versioned objects referenced by experiment cards and strategy cards.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`execution-model.md`](14-backtesting/execution-model)  
- [`transaction-costs.md`](14-backtesting/transaction-costs)  
- [`../16-research/experiment-design.md`](../16-research/experiment-design.md)  

---

*State the fiction—or the fiction will state your results.*
