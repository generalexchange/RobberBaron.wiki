# Event-Driven Backtesting

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`vectorized-backtesting.md`](14-backtesting/vectorized-backtesting), [`execution-model.md`](14-backtesting/execution-model), [`../03-market-data/tick-data.md`](../03-market-data/tick-data.md)

---

## Simple View

An **event-driven backtester** advances simulated time by processing a stream of events: market prints, bar closes, news availability timestamps, corporate actions, order acknowledgments, and fills. The strategy reacts only to events that have already occurred in simulation time.

> **IMPORTANT**
> The event bus is the discipline: if an event is not on the bus yet, the strategy cannot see it. That is how you prevent casual lookahead.

Analogy: a court stenographer. Testimony enters the record in order. You may not quote tomorrow’s witness today.

---

## Practical View

### Typical event types (conceptual)

| Event | Role |
|-------|------|
| `MarketData` | Tick, quote, or bar update |
| `DataReady` | Fundamental / alt data becomes available (PIT) |
| `Signal` | Model/forecast emission timestamped |
| `OrderIntent` | Strategy requests a change in holdings |
| `OrderAck` | Simulated venue accepts/rejects |
| `Fill` | Partial or full execution |
| `CorporateAction` | Split, dividend, spin-off adjustments |
| `Clock` | Session open/close, roll calendars |

### Engine loop (PLANNED sketch)

```text
while events remain:
  e = next_earliest(events)
  clock = e.timestamp
  update_market_state(e)
  if e is actionable for strategy:
    intents = strategy.on_event(e, portfolio, info_set(clock))
    enqueue_orders(intents, latency_model)
  process_pending_orders(clock)  # may generate fills
  mark_to_market(clock)
  record_diagnostics(clock)
```

### When to prefer event-driven

- Options multi-leg structures with path-dependent exercise  
- Intraday / microstructure-sensitive claims  
- Explicit latency and queue models  
- Corporate-action-heavy equities research  

### Costs of fidelity

Event-driven sims are slower, harder to parallelize naively, and require careful determinism (seeded RNGs for stochastic fills). See [`../16-research/deterministic-research.md`](../16-research/deterministic-research.md).

> **WARNING**
> “Event-driven” on daily bars with same-bar fills is still a fiction. Naming the architecture does not create tick realism.

---

## Mathematical View

Let the event stream be a marked point process \((T_i, E_i)_{i\ge 1}\) with \(T_i\) strictly increasing in the filtration used for decisions. The strategy’s action at time \(t\) must be \(\mathcal{F}_t\)-measurable where \(\mathcal{F}_t = \sigma\{E_i : T_i \le t\}\).

Fills are produced by an execution operator

\[
\mathrm{Fill}_t = F\big(Q_t,\, S_t,\, L_t,\, \xi_t\big),
\]

where \(Q_t\) is outstanding quantity, \(S_t\) market state, \(L_t\) liquidity, and \(\xi_t\) any stochastic fill noise. Pathwise P&L is the integral (sum) of marked cashflows along the event path.

Correctness requirement:

\[
\pi_t = \pi(\mathcal{F}_t) \quad\text{a.s.}
\]

Any dependence on \(\mathcal{F}_{t+\varepsilon}\) for \(\varepsilon>0\) is lookahead. See [`lookahead-bias.md`](14-backtesting/lookahead-bias).

---

## Robber Baron use case (PLANNED)

**Intent:** Promotion-grade strategy evaluation for non-trivial structures defaults to event-driven (or hybrid) sims with declared latency. Vectorized screens may triage candidates only.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`execution-assumptions.md`](14-backtesting/execution-assumptions)  
- [`liquidity.md`](14-backtesting/liquidity)  
- [`../11-monte-carlo/path-generation.md`](../11-monte-carlo/path-generation.md)  

---

*If it isn’t on the event bus yet, you don’t know it yet.*
