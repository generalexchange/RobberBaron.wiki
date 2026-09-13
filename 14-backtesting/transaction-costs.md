# Transaction Costs

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`slippage.md`](14-backtesting/slippage), [`liquidity.md`](14-backtesting/liquidity), [`execution-model.md`](14-backtesting/execution-model), [`../12-risk/liquidity-risk.md`](../12-risk/liquidity-risk.md)

---

## Simple View

**Transaction costs** are everything you pay—explicitly or implicitly—to change or hold a position: commissions, exchange fees, bid–ask half-spreads, borrow fees, financing, and (often separately modeled) market impact.

A backtest that ignores costs is a fairy tale about frictionless rebalancing.

> **IMPORTANT**
> Robber Baron will not treat “gross of costs” as a promotion-grade result for trading strategies. Gross may be diagnostic; net is the claim language.

---

## Practical View

### Cost taxonomy (research)

| Category | Examples | Notes |
|----------|----------|-------|
| Explicit fees | Commissions, exchange, clearing | Often schedule-based |
| Spread | Half-spread × traded notional | Regime- and size-dependent |
| Borrow / hard-to-borrow | Short stock borrow | Can dominate small-cap shorts |
| Financing / margin | Overnight rates, portfolio margin | Strategy-dependent |
| Options specifics | Premia settlement, assignment ops | Multi-leg complexity |
| Taxes (optional layer) | Jurisdiction-specific | Usually out of core sim; declare if included |

### Modeling postures

1. **Conservative constant** — fixed bps per turnover (screening).  
2. **Schedule + spread table** — by asset class / ADV bucket.  
3. **Impact-aware** — cost rises with participation rate (see [`slippage.md`](14-backtesting/slippage)).  
4. **Stress envelope** — report net P&L under \(\{C_-, C_0, C_+\}\).

> **WARNING**
> Fitting a cost model to make a strategy “work” is data snooping with a different name. Pre-register cost versions.

### Report requirements (PLANNED)

- Cost model id + version  
- Whether costs are symmetric for buys/sells  
- Treatment of limit vs market intent  
- Sensitivity table (not a single heroic net Sharpe)

---

## Mathematical View

Let turnover at \(t\) be \(\tau_t = \|w_t - w_{t-1}\|_1\) (or traded notional). A simple additive cost:

\[
C_t = c^{\mathrm{fee}}_t + c^{\mathrm{spread}}_t(\tau_t) + c^{\mathrm{borrow}}_t + c^{\mathrm{fin}}_t + c^{\mathrm{impact}}_t(\tau_t, L_t).
\]

Net period return:

\[
r^{\mathrm{net}}_{t+1} = r^{\mathrm{gross}}_{t+1} - \frac{C_t}{W_t}.
\]

Economic validation asks whether \(\Phi(r^{\mathrm{net}})\) still beats baselines after cost stress—see [`../15-model-validation/economic-validation.md`](../15-model-validation/economic-validation.md).

---

## Robber Baron use case (PLANNED)

**Intent:** Strategy cards bind a named cost model. Changing costs creates a new experiment id.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`slippage.md`](14-backtesting/slippage)  
- [`execution-assumptions.md`](14-backtesting/execution-assumptions)  
- [`../10-strategies/objective-functions.md`](../10-strategies/objective-functions.md)  

---

*If you don’t pay costs in the sim, the market will collect them later.*
