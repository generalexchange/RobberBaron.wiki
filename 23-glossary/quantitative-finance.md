# Glossary: Quantitative Finance

> **As of:** documentation pass 2026-09

**Alpha** — Excess return relative to a stated benchmark or factor model; often abused. In Robber Baron, claim only with validation artifacts.

**Arbitrage** — Riskless profit from price inconsistencies under a model/market assumptions; “stat arb” is usually risky.

**as-of / point-in-time (PIT)** — Using only information available at a historical decision timestamp.

**Basis risk** — Residual risk when a hedge imperfectly matches the exposure.

**Benchmark** — Reference portfolio or rate for comparison.

**Beta** — Sensitivity to a market or factor; model-dependent.

**Buy-side / sell-side** — Institutional roles; Robber Baron is a research engine, not either desk.

**Calibration** — Fitting model parameters to instruments or data under a stated objective.

**Carry** — Return from holding an instrument if prices/spot don’t move as feared; context-dependent.

**Cash instrument** — Non-derivative underlying position (e.g., stock), as opposed to derivatives overlays.

**Complete market** — Theoretical setting where payoffs can be replicated; real markets are incomplete.

**Corporate action** — Split, dividend, merger, etc., affecting historical series alignment.

**Derivative** — Instrument whose payoff depends on other underlyings.

**Drift** — Expected return term in an SDE; measure-dependent (real-world vs risk-neutral).

**Factor** — Common driver of returns (market, size, value, …).

**Forecast distribution** — Robber Baron-preferred object: a law \(\hat{F}\) over future outcomes, not only a point.

**Forward / futures** — Agreements to transact later; futures cleared/marked differently than OTC forwards.

**Hedging** — Reducing unwanted exposures; discrete hedging leaves error.

**Implied parameter** — Parameter inverted from market prices (e.g., IV).

**Liquidity** — Ability to transact without large price impact; multi-dimensional.

**Mark-to-market** — Valuing positions at current market prices (or models when marks thin).

**Measure (probability)** — Real-world \(P\) vs risk-neutral \(Q\) (and others); mixing without disclosure is a bug.

**Monte Carlo** — Sampling paths/scenarios to estimate expectations and distributions.

**Notional** — Reference amount for derivative payoffs/exposure.

**Path dependence** — Payoff or risk depends on trajectory, not only endpoint.

**Replication** — Synthesizing a payoff via dynamic/static trades under assumptions.

**Risk-neutral pricing** — Valuation as discounted expected payoff under \(Q\).

**Signal** — Transformed forecast/score used by a policy; not automatically a trade.

**Slippage** — Difference between intended and realized execution price.

**Sovereign / rates curve** — Yield curve inputs for discounting; model choice matters.

**Spot** — Current underlying price for immediate delivery conventions.

**Strategy hypothesis** — Candidate mapping from views to positions/structures pending validation.

**Tenor / maturity** — Time dimensions of instruments.

**Underlying** — Asset on which a derivative is written.

**Universe** — Set of tradable names; must be historically honest (survivorship).

**Volatility** — Many meanings: realized, implied, forecast; always specify.
