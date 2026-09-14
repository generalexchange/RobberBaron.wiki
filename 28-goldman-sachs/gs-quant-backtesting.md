# GS Quant — Backtesting Patterns (Study)

> **Status:** EXTERNAL REFERENCE / RESEARCH  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Robber Baron:** [`../14-backtesting/`](14-backtesting/) — **PLANNED**; validation culture is **native RB**.

---

## Simple View

**Backtesting** simulates how a strategy would have behaved historically under stated rules. Public quant toolkits—including GS Quant—may provide **simulation helpers, P&amp;L attribution paths, or research workflows**, but backtest honesty depends on **methodology**, not the brand on the package.

Robber Baron treats GS Quant backtesting exposure as **architectural reference only**. Robber Baron's backtesting doctrine lives in [`../14-backtesting/`](14-backtesting/) and [`../15-model-validation/`](15-model-validation/)—walk-forward, purge/embargo, execution assumptions, and explicit failure modes.

> **IMPORTANT**  
> A backtest is not proof. Prediction is not profit. GS Quant examples do not certify Robber Baron strategies.

---

## Practical View

### Backtest components map

```mermaid
flowchart TB
  DATA[Historical data PIT]
  SIG[Signal generation]
  PORT[Portfolio construction]
  EXEC[Execution model]
  COST[Costs financing]
  RISK[Risk constraints]
  MET[Metrics report]
  DATA --> SIG --> PORT --> EXEC --> COST --> MET
  RISK --> PORT
```

Every arrow is a **bias surface**. GS Quant may automate some arrows; RB must document each (**PLANNED**).

### Event-driven vs vectorized paradigms

| Paradigm | Idea | Pros | Cons |
|----------|------|------|------|
| Vectorized | Matrix ops on full history | Fast | Hidden lookahead |
| Event-driven | Process events in time order | Realistic causality | Slower, complex |

Robber Baron docs emphasize event-driven honesty for research claims ([`../14-backtesting/event-driven-backtesting.md`](14-backtesting/event-driven-backtesting)).

### Bias checklist (non-negotiable for RB)

| Bias | Doc | Question |
|------|-----|----------|
| Lookahead | [`../14-backtesting/lookahead-bias.md`](14-backtesting/lookahead-bias) | Did signal use future data? |
| Survivorship | [`../14-backtesting/survivorship-bias.md`](14-backtesting/survivorship-bias) | Dead names excluded? |
| Selection | [`../14-backtesting/data-snooping.md`](14-backtesting/data-snooping) | Too many trials? |
| Execution | [`../14-backtesting/execution-assumptions.md`](14-backtesting/execution-assumptions) | Fill at close fantasy? |
| Costs | [`../14-backtesting/execution-model.md`](14-backtesting/execution-model) | Fees/slippage zero? |

Studying GS Quant without this checklist is **dangerous education**.

### Walk-forward and financial ML

Robber Baron ADR-010 mandates walk-forward validation for ML strategies. GS Quant may not center this workflow—**do not infer** institutional backtests equal RB validation.

```mermaid
flowchart LR
  TR[Train window]
  EM[Embargo]
  TE[Test window]
  TR --> EM --> TE
  TE -->|roll| TR
```

See [`../07-financial-machine-learning/walk-forward-validation.md`](07-financial-machine-learning/walk-forward-validation).

### What GS Quant might illustrate (verify on pin)

Public examples sometimes show:

- Historical P&amp;L series for structured trades  
- Scenario-overlaid back paths  
- Research notebooks chaining data → analytics  

Extract **patterns** (object chaining, as-of discipline), not **performance claims**.

### Robber Baron backtest report template (**PLANNED**)

| Section | Content |
|---------|---------|
| Hypothesis | Strategy story |
| Data contract | Floppydisk versions, PIT |
| Signal timing | Lag, availability |
| Execution | Fill rules, liquidity |
| Costs | Commissions, spread model |
| Metrics | ES, drawdown, not Sharpe alone |
| Failure modes | What would invalidate |

Strategy card: [`../15-model-validation/strategy-card-template.md`](15-model-validation/strategy-card-template).

---

## Deep View

### Measure alignment in backtests

Backtests can compute:

- **Accounting P&amp;L** (cash flows, carry)  
- **Mark-to-market P&amp;L** (daily repricing)  
- **Risk-adjusted metrics** (Sharpe, Sortino—use cautiously)

Mixing measures across stages produces nonsense. Document measure for each metric.

### Path dependency and options strategies

Options backtests require **daily greek rebalancing assumptions** or **hold-to-expiry** rules. Implicit defaults are silent killers ([`../10-strategies/`](10-strategies/)).

Robber Baron **PLANNED**: explicit `ExecutionPolicy` object in backtest spec.

### Bootstrap and MC as backtest complements

Instead of single historical path worship:

| Method | Role |
|--------|------|
| Historical backtest | Narrative realism |
| MC with resampled residuals | Uncertainty on Sharpe-like stats |
| Scenario overlays | Stress compatibility |

Links [`../11-monte-carlo/`](11-monte-carlo/) to [`../14-backtesting/`](14-backtesting/).

### Multiple testing and deflated Sharpe

When many strategies are tried, headline Sharpe inflates. Literature: Bailey, López de Prado on deflated Sharpe and haircuts.

GS Quant study does **not** replace this statistical layer—RB implements natively in validation.

### Reproducibility bundle

A serious backtest run archives:

```text
  git_sha, data_snapshot_id, config_yaml, seed, dependency_lock
```

[`../16-research/reproducibility.md`](16-research/reproducibility)

---

## GS Quant vs Robber Baron backtesting philosophy

| Topic | GS Quant (study) | Robber Baron (planned) |
|-------|------------------|------------------------|
| Primary goal | Analytics toolkit examples | Validation integrity |
| ML leakage guards | User responsibility | **First-class** |
| MC integration | May exist | **Central** (ADR-007) |
| Platform data | Some examples | Floppydisk only |
| Affiliation marketing | Avoid | **Banned** |

Full matrix: [gs-quant-vs-robber-baron.md](gs-quant-vs-robber-baron).

---

## Failure modes

| Failure | Symptom |
|---------|---------|
| Perfect backtest | [`../20-case-studies/the-perfect-backtest.md`](20-case-studies/the-perfect-backtest) |
| Point forecast backtest | Ignores uncertainty |
| Same bar signal and fill | Lookahead |
| Unlabeled synthetic data | False confidence |

---

## See also

- [gs-quant-portfolio-analytics.md](gs-quant-portfolio-analytics)  
- [gs-quant-risk.md](gs-quant-risk)  
- [`../14-backtesting/backtesting-overview.md`](14-backtesting/backtesting-overview)  
- [`../14-backtesting/out-of-sample.md`](14-backtesting/out-of-sample)  
- [`../22-open-source/gs-quant-case-study.md`](22-open-source/gs-quant-case-study)
