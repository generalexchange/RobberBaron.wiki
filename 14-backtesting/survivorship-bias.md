# Survivorship Bias

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`selection-bias.md`](14-backtesting/selection-bias), [`lookahead-bias.md`](14-backtesting/lookahead-bias), [`../03-market-data/corporate-actions.md`](../03-market-data/corporate-actions.md)

---

## Simple View

**Survivorship bias** arises when the historical universe includes only names that still exist (or still pass filters) at study end, omitting delistings, bankruptcies, and mergers that would have hurt the strategy.

The graveyard is part of the data.

> **IMPORTANT**
> Studying today’s S&P names as if they were always tradeable is a textbook survivorship error.

---

## Practical View

### Where it hides

- Equity panels without delisting returns  
- ETF constituent history rebuilt from current membership  
- Options chains only for underliers that survived  
- “Liquid universe” defined with end-of-sample ADV  

### Mitigations

- Point-in-time membership files  
- Explicit delisting return assumptions (research policy)  
- Universe rules evaluated at each \(t\) with data knowable at \(t\)  
- Report coverage diagnostics (how many names enter/exit)

> **WARNING**
> Vendor “adjusted continuous histories” can still omit dead names. Ask what the panel contains.

---

## Mathematical View

Let \(\mathcal{U}_t\) be the true tradeable set at \(t\), and \(\mathcal{U}^{\mathrm{surv}}_T\) the set of names present at terminal date \(T\). Using \(\mathcal{U}^{\mathrm{surv}}_T\) for all \(t \le T\) replaces the conditional law of returns with a law conditioned on survival—generally inflating mean returns of long-biased strategies and distorting risk.

A correct backtest uses \(\pi_t\) supported on \(\mathcal{U}_t\) constructed from \(\mathcal{I}_t\).

---

## Robber Baron use case (PLANNED)

**Intent:** Universe constructors require PIT membership sources; research results declare delisting policy.

**Implementation status:** **PLANNED** (depends on Floppydisk data contracts—**EXTERNAL**).

---

## Related pages

- [`../02-floppydisk/historical-data.md`](../02-floppydisk/historical-data.md)  
- [`failure-modes.md`](14-backtesting/failure-modes)  

---

*If the dead never appear, the living look smarter than they were.*
