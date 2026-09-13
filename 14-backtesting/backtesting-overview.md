# Backtesting Overview

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`README.md`](14-backtesting/README), [`failure-modes.md`](14-backtesting/failure-modes), [`../00-overview/philosophy.md`](../00-overview/philosophy.md), [`../15-model-validation/economic-validation.md`](../15-model-validation/economic-validation.md)

---

## Simple View

A **backtest** is a controlled replay: given a decision rule \(\pi\), a market history \(\mathcal{D}\), and a set of execution/cost assumptions \(\mathcal{A}\), compute the path of positions, cashflows, and risk that \(\pi\) would have produced *if* \(\mathcal{A}\) had held.

It is not:

- Proof of future alpha  
- A broker fill guarantee  
- A substitute for live microstructure  
- Permission to skip costs, liquidity, or point-in-time data

> **IMPORTANT**
> In Robber Baron, backtests feed **research results**. They do not mint profitability certificates. See [`../15-model-validation/verification.md`](../15-model-validation/verification.md).

Think of a backtest as a **laboratory experiment on historical tape**, not as a time machine with perfect foresight.

---

## Practical View

### What Robber Baron intends to simulate (PLANNED)

| Layer | Question | Related |
|-------|----------|---------|
| Signals / forecasts | What did the model claim at \(t\)? | [`../06-machine-learning/`](../06-machine-learning/) |
| Strategy mapping | How did forecasts become holdings? | [`../10-strategies/`](../10-strategies/) |
| Execution | When and at what price did fills occur? | [`execution-model.md`](14-backtesting/execution-model) |
| Costs | What frictions were charged? | [`transaction-costs.md`](14-backtesting/transaction-costs) |
| Risk | What pathwise risk accrued? | [`../12-risk/`](../12-risk/) |
| Validation | Did the protocol survive integrity checks? | [`../15-model-validation/`](../15-model-validation/) |

### Two families of engines

1. **Event-driven** — advance a clock; process events (bars, ticks, corporate actions, orders). Higher fidelity; higher cost. See [`event-driven-backtesting.md`](14-backtesting/event-driven-backtesting).  
2. **Vectorized** — apply holdings and returns as arrays. Fast screening; easier to lie about latency. See [`vectorized-backtesting.md`](14-backtesting/vectorized-backtesting).

> **WARNING**
> Vectorized convenience is not an excuse to skip fill timing. If you mark-to-market at the same bar you “decide,” you may have smuggled lookahead.

### Minimum honest report fields (intent)

When a Robber Baron backtest artifact exists (**PLANNED**), it should declare:

- Dataset / snapshot identity (point-in-time)  
- Universe construction rules  
- Decision clock vs fill clock  
- Cost and slippage model versions  
- Capital and leverage constraints  
- Search budget (how many variants were tried)  
- Validation scheme (walk-forward, holdout eras)  
- Explicit non-claims (“not live trading advice”)

### Allowed vs disallowed language

| Allowed | Disallowed |
|---------|------------|
| “Under protocol \(P\) on sample \(S\), net of cost model \(C\) …” | “This strategy makes X% per year” (as a guarantee) |
| “Survived walk-forward folds \(1..K\) with baselines \(B\)” | “Verified profitable” |
| “Sensitive to spread assumption \(\pm \Delta\)” | “Works in all markets” |

---

## Mathematical View

Let \(\mathcal{I}_t\) be the information set knowable at decision time \(t\). A strategy is a measurable map

\[
\pi_t : \mathcal{I}_t \rightarrow \mathcal{A}_t
\]

where \(\mathcal{A}_t\) is an admissible action set (orders, target weights, option structures).

Given a fill operator \(F_{\mathcal{A}}\) (execution assumptions) and cost functional \(C\), pathwise wealth evolves schematically as

\[
W_{t+1} = W_t + \underbrace{\langle h_t,\, R_{t+1}^{\mathrm{fill}}\rangle}_{\text{gross}} - C_t(h_t, F_{\mathcal{A}}) + \mathrm{Financing}_t.
\]

A backtest estimates functionals of \(\{W_t\}\) (or of P&L / drawdown processes) **conditional on** \((\pi, \mathcal{D}, \mathcal{A}, F_{\mathcal{A}}, C)\). Changing any argument changes the experiment.

### Protocol identity

Two runs with different \(\mathcal{A}\) are not comparable without a bridge study. Robber Baron’s planned experiment registry will hash protocol configs so “same strategy, different costs” cannot be silently conflated. See [`../16-research/experiment-registry.md`](../16-research/experiment-registry.md).

---

## Robber Baron use case (PLANNED)

**Intent:** Backtests are stages in OBSERVE → LEARN → SIMULATE → EVALUATE. They sit alongside Monte Carlo evaluation of *forward* uncertainty; historical replay alone is insufficient for promotion-grade claims.

**Implementation status:** **PLANNED**. No engine in this repo.

---

## Related pages

- [`event-driven-backtesting.md`](14-backtesting/event-driven-backtesting)  
- [`vectorized-backtesting.md`](14-backtesting/vectorized-backtesting)  
- [`failure-modes.md`](14-backtesting/failure-modes)  
- [`../15-model-validation/validation-framework.md`](../15-model-validation/validation-framework.md)  
- [`../02-floppydisk/point-in-time-data.md`](../02-floppydisk/point-in-time-data.md)  

---

*Replay the past under a contract—or stop calling the chart evidence.*
