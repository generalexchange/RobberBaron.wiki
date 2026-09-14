# GS Quant — Portfolio Analytics (Study)

> **Status:** EXTERNAL REFERENCE / RESEARCH  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Robber Baron:** [`../13-portfolio/`](13-portfolio/) — **PLANNED**.

---

## Simple View

**Portfolio analytics** covers how weights are chosen, how performance is attributed, and how constraints express real-world limits (turnover, leverage, sector caps). Public GS Quant materials touch optimization and portfolio-level constructs as part of a cross-asset toolkit.

Robber Baron cares about portfolios as the **output of strategy selection under risk and validation**—not as a standalone mean-variance demo. Study GS Quant for **object patterns**; implement RB semantics with forecast-driven objectives (**PLANNED**).

---

## Practical View

### Portfolio lifecycle

```mermaid
flowchart LR
  UNIV[Universe]
  FCST[Forecasts views]
  OPT[Optimization]
  CON[Constraints]
  REB[Rebalance]
  ATTR[Attribution]
  UNIV --> FCST --> OPT
  CON --> OPT
  OPT --> REB --> ATTR
```

### Core analytics tasks

| Task | Question | RB doc |
|------|----------|--------|
| Optimization | What weights? | [`../13-portfolio/optimization.md`](13-portfolio/optimization) |
| Risk parity | Equal risk contribution? | [`../13-portfolio/risk-parity.md`](13-portfolio/risk-parity) |
| Rebalancing | When/how to trade? | [`../13-portfolio/rebalancing.md`](13-portfolio/rebalancing) |
| Exposure | Factor/sector/geography | [`../13-portfolio/exposure-analysis.md`](13-portfolio/exposure-analysis) |
| Attribution | Why P&amp;L happened | RESEARCH |

### Mean-variance and beyond

| Model | Idea | Caveat |
|-------|------|--------|
| Markowitz | Trade return vs variance | Estimation error |
| Black-Litterman | Blend equilibrium + views | See case study page |
| HRP | Hierarchical clustering | Stability claims need validation |
| CVaR optimization | Tail-aware | Harder numerically |
| Forecast-driven | Optimize under \(\hat F\) | **RB direction** |

Historical GS research (Black-Litterman) ≠ automatic GS Quant OSS feature—see [goldman-sachs-quantitative-research-case-study.md](goldman-sachs-quantitative-research-case-study).

### Constraints as first-class citizens

| Constraint type | Example |
|-----------------|---------|
| Budget | Fully invested |
| Long-only | No short |
| Turnover | Max 20% trade |
| Sector caps | Max 25% tech |
| Leverage | Gross ≤ 2x |
| ESG / exclusions | Policy lists |

**PLANNED** RB: constraints live in `StrategyHypothesis`, not scattered notebook constants.

### Views and Bayesian portfolio thinking

Black-Litterman framework (historical):

```text
  Prior: equilibrium returns (e.g., CAPM implied)
  Views: investor forecasts with confidence
  Posterior: blended expected returns → optimizer
```

Robber Baron may feed views from **ML forecast distributions** rather than manual point views (**CONCEPTUAL**).

### Performance attribution (conceptual)

| Attribution | Decomposition |
|-------------|---------------|
| Brinson | Allocation vs selection |
| Factor | Exposure × factor return |
| Greek | Delta/gamma/vega P&amp;L |

Requires consistent benchmark and PIT data—Floppydisk contract.

---

## Deep View

### Markowitz optimization sketch

With expected returns \(\mu\), covariance \(\Sigma\), risk aversion \(\lambda\):

\[
\max_w \; w^\top \mu - \frac{\lambda}{2} w^\top \Sigma w
\]

subject to constraints \(Aw \leq b\).

**Estimation error** dominates textbook solutions. RB mitigations:

- Shrinkage covariances  
- Resampled efficiency (study literature)  
- Walk-forward re-fit (ADR-010)  
- MC over \(\mu,\Sigma\) uncertainty  

### Black-Litterman posterior (historical formula sketch)

Given prior precision \(\tau \Sigma^{-1}\), views \(P \mu = Q + \epsilon\):

\[
\mu_{BL} = [(\tau \Sigma)^{-1} + P^\top \Omega^{-1} P]^{-1} [(\tau \Sigma)^{-1} \Pi + P^\top \Omega^{-1} Q]
\]

where \(\Pi\) is equilibrium excess returns.

**Do not** claim Robber Baron implements BL because GS published it. Implementation = **PLANNED** with explicit ADR if chosen.

### Transaction costs in optimization

Turnover penalties or explicit cost terms:

\[
\max_w \; U(w) - c^\top |w - w_{prev}|
\]

Backtest must use same cost model as optimizer ([`../14-backtesting/execution-model.md`](14-backtesting/execution-model)).

### Risk budgeting

Risk parity sets:

\[
w_i \frac{\partial \sigma_p}{\partial w_i} = \text{constant}
\]

Links to [gs-quant-risk.md](gs-quant-risk) Euler concepts.

### Multi-period vs single-period

Single-period optimizers ignore path constraints (drawdown limits). Robber Baron **PLANNED** may use:

- Single-period with scenario penalties  
- Stochastic programming (research)  
- MC simulation of policy rules  

---

## GS study → RB mapping (**PLANNED**)

| GS pattern | RB module |
|------------|-----------|
| Portfolio object | `robber_baron.strategy.portfolio` |
| Optimizer hooks | `robber_baron.strategy.optimize` |
| Views interface | Forecast quantiles → views |
| Report bundle | Validation + attribution |

---

## Failure modes

| Failure | Consequence |
|---------|-------------|
| Optimizer in-sample only | Overfit weights |
| Ignored costs | Fantasy frontier |
| Static covariance | Regime blow-ups |
| Confusing BL history with OSS | Wrong feature expectations |

---

## See also

- [goldman-sachs-quantitative-research-case-study.md](goldman-sachs-quantitative-research-case-study)  
- [gs-quant-risk.md](gs-quant-risk)  
- [`../13-portfolio/README.md`](13-portfolio/README)  
- [`../10-strategies/objective-functions.md`](10-strategies/objective-functions)  
- [`../07-financial-machine-learning/features.md`](07-financial-machine-learning/features)
