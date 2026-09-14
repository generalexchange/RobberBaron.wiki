# Robber Baron Quantitative Finance Index

> **Status:** **IMPLEMENTED** (documentation index)  
> **Engine capabilities referenced below:** **PLANNED** / **CONCEPTUAL** unless a linked page states otherwise

Master navigation for the Robber Baron research encyclopedia. Every leaf page should cross-link to related models, validation methods, and data contracts.

---

## Ecosystem

```text
External Markets
      ↓
Floppydisk (EXTERNAL)
      ↓
Historical data · canonical market states · features · options chains · documents · RAG/CAG
      ↓
Robber Baron (PLANNED engine; docs IMPLEMENTED)
      ↓
Quant models · statistics · ML · options math · portfolio · risk · Monte Carlo · strategy evaluation
      ↓
General.exchange (EXTERNAL)
```

---

## Architecture & identity

| Topic | Path |
|-------|------|
| What is Robber Baron? | [`what-is-robber-baron.md`](what-is-robber-baron) |
| Philosophy | [`philosophy.md`](philosophy) |
| Research methodology | [`research-methodology.md`](research-methodology) |
| Research philosophy chain (§69) | [`research-philosophy-chain.md`](research-philosophy-chain) |
| Current state (source of truth) | [`current-state.md`](current-state) |
| General.exchange integration | [`../01-architecture/general-exchange-integration.md`](01-architecture/general-exchange-integration) |
| System map | [`system-map.md`](system-map) |
| Terminology | [`terminology.md`](terminology) |
| Master architecture | [`../01-architecture/architecture.md`](01-architecture/architecture) |
| Nine-level quantitative stack | [`../27-institutional-quant/quantitative-stack.md`](27-institutional-quant/quantitative-stack) |
| Institutional model map | [`../27-institutional-quant/institutional-model-map.md`](27-institutional-quant/institutional-model-map) |

---

## Quantitative finance — core domains

### Portfolio theory

| Model / topic | Path |
|---------------|------|
| Mean-variance / optimization | [`../13-portfolio/mean-variance.md`](13-portfolio/mean-variance), [`../13-portfolio/optimization.md`](13-portfolio/optimization) |
| **Black-Litterman** | [`../27-institutional-quant/black-litterman.md`](27-institutional-quant/black-litterman) |
| Risk parity | [`../13-portfolio/risk-parity.md`](13-portfolio/risk-parity) |
| Factor models (CAPM, Fama-French) | [`../13-portfolio/factor-models.md`](13-portfolio/factor-models) |
| Kelly criterion | [`../12-risk/kelly.md`](12-risk/kelly) |
| Case study | [`../20-case-studies/black-litterman-case-study.md`](20-case-studies/black-litterman-case-study) |

### Risk

| Model / topic | Path |
|---------------|------|
| Risk overview | [`../12-risk/risk-overview.md`](12-risk/risk-overview) |
| VaR | [`../12-risk/var.md`](12-risk/var) |
| CVaR / Expected Shortfall | [`../12-risk/cvar.md`](12-risk/cvar), [`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall) |
| **RiskMetrics / EWMA** | [`../27-institutional-quant/riskmetrics-ewma.md`](27-institutional-quant/riskmetrics-ewma) |
| Drawdown, tail risk | [`../12-risk/drawdown.md`](12-risk/drawdown), [`../12-risk/tail-risk.md`](12-risk/tail-risk) |
| Stress & scenarios | [`../12-risk/stress-testing.md`](12-risk/stress-testing), [`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis) |
| Model risk | [`../12-risk/model-risk.md`](12-risk/model-risk) |
| Beta engine | [`../12-risk/beta.md`](12-risk/beta) |
| Case study | [`../20-case-studies/riskmetrics-ewma-var-case-study.md`](20-case-studies/riskmetrics-ewma-var-case-study) |

### Derivatives & options

| Model / topic | Path |
|---------------|------|
| Options overview | [`../09-options/options-overview.md`](09-options/options-overview) |
| Black-Scholes-Merton | [`../09-options/black-scholes.md`](09-options/black-scholes) |
| **Heston** | [`../27-institutional-quant/heston-model.md`](27-institutional-quant/heston-model) |
| **Merton jump-diffusion** | [`../27-institutional-quant/merton-jump-diffusion.md`](27-institutional-quant/merton-jump-diffusion) |
| SABR, SVI, Dupire | [`../27-institutional-quant/sabr-model.md`](27-institutional-quant/sabr-model), [`../27-institutional-quant/svi-volatility-surface.md`](27-institutional-quant/svi-volatility-surface), [`../27-institutional-quant/dupire-local-volatility.md`](27-institutional-quant/dupire-local-volatility) |
| Greeks encyclopedia | [`../09-options/greeks.md`](09-options/greeks) + delta/gamma/theta/vega/rho/higher-order |
| Volatility surface | [`../09-options/volatility-surface.md`](09-options/volatility-surface) |
| Monte Carlo options | [`../09-options/monte-carlo-options.md`](09-options/monte-carlo-options) |
| Case studies | [`../20-case-studies/heston-calibration-case-study.md`](20-case-studies/heston-calibration-case-study), [`../20-case-studies/merton-jump-earnings-case-study.md`](20-case-studies/merton-jump-earnings-case-study) |

### Fixed income & rates

| Model / topic | Path |
|---------------|------|
| **HJM, BGM/LMM, SOFR, short-rate models** | [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models) |
| Fixed-income market data | [`../03-market-data/fixed-income.md`](03-market-data/fixed-income) |

### Credit

| Model / topic | Path |
|---------------|------|
| Merton structural | [`../27-institutional-quant/merton-structural-credit.md`](27-institutional-quant/merton-structural-credit) |
| **Li Gaussian copula** | [`../27-institutional-quant/li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula) |

### Market microstructure & execution

| Model / topic | Path |
|---------------|------|
| Microstructure primer | [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure) |
| **Hasbrouck empirical microstructure** | [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure) |
| **Kyle's lambda** | [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda) |
| Glosten-Milgrom | [`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom) |
| **Almgren-Chriss** | [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss) |
| Execution model | [`../14-backtesting/execution-model.md`](14-backtesting/execution-model) |
| Case study | [`../20-case-studies/almgren-chriss-execution-case-study.md`](20-case-studies/almgren-chriss-execution-case-study) |

### Statistical arbitrage

| Model / topic | Path |
|---------------|------|
| **StatArb overview** | [`../27-institutional-quant/statistical-arbitrage.md`](27-institutional-quant/statistical-arbitrage) |
| **Ornstein-Uhlenbeck** | [`../27-institutional-quant/ornstein-uhlenbeck.md`](27-institutional-quant/ornstein-uhlenbeck) |
| Cointegration | [`../05-time-series/cointegration.md`](05-time-series/cointegration) |
| Case study | [`../20-case-studies/ou-pairs-cointegration-case-study.md`](20-case-studies/ou-pairs-cointegration-case-study) |

---

## Machine learning & modern methods

| Area | Path |
|------|------|
| ML overview | [`../06-machine-learning/`](06-machine-learning/) |
| Conformal prediction | [`../06-machine-learning/conformal-prediction.md`](06-machine-learning/conformal-prediction) |
| Financial ML (leakage, purged CV, labels) | [`../07-financial-machine-learning/`](07-financial-machine-learning/) |
| Time-series foundation models | [`../06-machine-learning/time-series-foundation-models.md`](06-machine-learning/time-series-foundation-models) |
| Reinforcement learning | [`../07-financial-machine-learning/reinforcement-learning.md`](07-financial-machine-learning/reinforcement-learning) |
| **Gordon Ritter / RL in quant** | [`../27-institutional-quant/gordon-ritter.md`](27-institutional-quant/gordon-ritter) |
| RAG / CAG / LLM role | [`../08-rag-cag/`](08-rag-cag/) |
| Causal inference | [`../27-institutional-quant/causal-inference.md`](27-institutional-quant/causal-inference) |

---

## Monte Carlo, backtesting, validation

| Area | Path |
|------|------|
| Monte Carlo | [`../11-monte-carlo/`](11-monte-carlo/) |
| ML × Monte Carlo | [`../11-monte-carlo/ml-monte-carlo.md`](11-monte-carlo/ml-monte-carlo) |
| Backtesting science | [`../14-backtesting/`](14-backtesting/) |
| Backtest overfitting overview (§49) | [`../14-backtesting/backtest-overfitting-overview.md`](14-backtesting/backtest-overfitting-overview) |
| White Reality Check | [`../14-backtesting/whites-reality-check.md`](14-backtesting/whites-reality-check) |
| Hansen SPA test | [`../14-backtesting/hansen-spa-test.md`](14-backtesting/hansen-spa-test) |
| Probability of backtest overfitting | [`../14-backtesting/probability-of-backtest-overfitting.md`](14-backtesting/probability-of-backtest-overfitting) |
| Deflated Sharpe ratio | [`../14-backtesting/deflated-sharpe-ratio.md`](14-backtesting/deflated-sharpe-ratio) |
| Model validation & verification tiers | [`../15-model-validation/`](15-model-validation/) |
| Numerical methods | [`../27-institutional-quant/numerical-methods.md`](27-institutional-quant/numerical-methods) |
| Optimization | [`../27-institutional-quant/optimization-quant-finance.md`](27-institutional-quant/optimization-quant-finance) |

---

## Data, provenance, temporal correctness

| Area | Path |
|------|------|
| Floppydisk data layer | [`../02-floppydisk/`](02-floppydisk/) |
| Robber Baron data contract | [`../02-floppydisk/robber-baron-data-contract.md`](02-floppydisk/robber-baron-data-contract) |
| Point-in-time correctness | [`../02-floppydisk/point-in-time-data.md`](02-floppydisk/point-in-time-data) |
| **Temporal correctness (event/availability time)** | [`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness) |
| **Data lineage** | [`../27-institutional-quant/data-lineage.md`](27-institutional-quant/data-lineage) |
| Options data architecture | [`../03-market-data/options.md`](03-market-data/options) |

---

## Advanced institutional (section 29)

| Topic | Path |
|-------|------|
| Section index | [`../29-advanced-institutional/README.md`](29-advanced-institutional/README) |
| Economic regime portfolio construction | [`../29-advanced-institutional/economic-regime-portfolio-construction.md`](29-advanced-institutional/economic-regime-portfolio-construction) |
| Equal risk contribution (deep dive) | [`../29-advanced-institutional/equal-risk-contribution-deep-dive.md`](29-advanced-institutional/equal-risk-contribution-deep-dive) |
| Macro nowcasting & surprises | [`../29-advanced-institutional/macro-nowcasting-surprises.md`](29-advanced-institutional/macro-nowcasting-surprises) |
| Reverse stress testing | [`../29-advanced-institutional/reverse-stress-testing.md`](29-advanced-institutional/reverse-stress-testing) |
| Factor portfolio implementation | [`../29-advanced-institutional/factor-portfolio-implementation.md`](29-advanced-institutional/factor-portfolio-implementation) |
| Robust covariance shrinkage | [`../29-advanced-institutional/robust-covariance-shrinkage.md`](29-advanced-institutional/robust-covariance-shrinkage) |
| Liability-driven investment | [`../29-advanced-institutional/liability-driven-investment.md`](29-advanced-institutional/liability-driven-investment) |
| Variance & volatility swaps | [`../29-advanced-institutional/variance-volatility-swaps.md`](29-advanced-institutional/variance-volatility-swaps) |
| Dispersion & implied correlation | [`../29-advanced-institutional/dispersion-implied-correlation.md`](29-advanced-institutional/dispersion-implied-correlation) |
| Dynamic hedging error | [`../29-advanced-institutional/dynamic-hedging-error.md`](29-advanced-institutional/dynamic-hedging-error) |
| Exotic & structured products | [`../29-advanced-institutional/exotic-structured-products-overview.md`](29-advanced-institutional/exotic-structured-products-overview) |
| Dividend, borrow & equity financing | [`../29-advanced-institutional/dividend-borrow-equity-financing.md`](29-advanced-institutional/dividend-borrow-equity-financing) |
| Private markets valuation & performance | [`../29-advanced-institutional/private-markets-valuation-performance.md`](29-advanced-institutional/private-markets-valuation-performance) |
| Appraisal smoothing & unsmoothing | [`../29-advanced-institutional/appraisal-smoothing-unsmoothing.md`](29-advanced-institutional/appraisal-smoothing-unsmoothing) |
| Commitment pacing & J-curve | [`../29-advanced-institutional/commitment-pacing-j-curve.md`](29-advanced-institutional/commitment-pacing-j-curve) |
| Kaplan–Schoar PME | [`../29-advanced-institutional/kaplan-schoar-pme.md`](29-advanced-institutional/kaplan-schoar-pme) |
| Model governance & validation | [`../29-advanced-institutional/model-governance-validation.md`](29-advanced-institutional/model-governance-validation) |
| Institutional research lifecycle | [`../29-advanced-institutional/institutional-research-lifecycle.md`](29-advanced-institutional/institutional-research-lifecycle) |
| Production risk controls | [`../29-advanced-institutional/production-risk-controls.md`](29-advanced-institutional/production-risk-controls) |
| Measure-theory pricing foundations | [`../29-advanced-institutional/measure-theory-pricing-foundations.md`](29-advanced-institutional/measure-theory-pricing-foundations) |
| VaR backtesting (Kupiec & Christoffersen) | [`../29-advanced-institutional/var-backtesting-kupiec-christoffersen.md`](29-advanced-institutional/var-backtesting-kupiec-christoffersen) |
| Coverage matrix (audit) | [`../../docs-audit/coverage-matrix.md`](docs-audit/coverage-matrix) |

---

## Goldman Sachs / GS Quant (EXTERNAL REFERENCE)

| Area | Path |
|------|------|
| GS Quant section index | [`../28-goldman-sachs/README.md`](28-goldman-sachs/README) |
| GS Quant vs Robber Baron | [`../28-goldman-sachs/gs-quant-vs-robber-baron.md`](28-goldman-sachs/gs-quant-vs-robber-baron) |
| GS case study | [`../28-goldman-sachs/goldman-sachs-quantitative-research-case-study.md`](28-goldman-sachs/goldman-sachs-quantitative-research-case-study) |
| Attribution policy | [`../27-institutional-quant/attribution-policy.md`](27-institutional-quant/attribution-policy) |
| Open-source cards | [`../22-open-source/gs-quant.md`](22-open-source/gs-quant) |

> Robber Baron studies [GS Quant](https://github.com/goldmansachs/gs-quant) as an **open-source external reference**. **Not affiliated with or endorsed by Goldman Sachs.**

---

## Reference & tools

| Resource | Path |
|----------|------|
| **Quantitative formula index** | [`../27-institutional-quant/formula-index.md`](27-institutional-quant/formula-index) |
| Comparison matrices | [`../27-institutional-quant/comparison-matrices.md`](27-institutional-quant/comparison-matrices) |
| Glossary | [`../23-glossary/`](23-glossary/) |
| Bibliography | [`../24-references/bibliography.md`](24-references/bibliography) |
| Case studies | [`../20-case-studies/`](20-case-studies/) |
| Wiki publication | [`../scripts/sync-github-wiki.md`](scripts/sync-github-wiki) |

---

## Research philosophy

> Data creates observations.  
> Observations create features.  
> Features create states.  
> States feed models.  
> Models generate hypotheses.  
> Hypotheses become strategies.  
> Strategies are simulated.  
> Simulations are stress-tested.  
> Results are validated.  
> Validated models are monitored.  
> New information continuously challenges previous assumptions.

See [`philosophy.md`](philosophy), [`research-methodology.md`](research-methodology), and [`research-philosophy-chain.md`](research-philosophy-chain).

---

## Page quality standard

Substantial model pages should address: **why it exists**, **what problem it solves**, **assumptions**, **calibration**, **validation**, **failure modes**, **Floppydisk inputs**, **Monte Carlo role**, **Robber Baron integration (PLANNED)**, and **references** — without fake performance or investment advice.
