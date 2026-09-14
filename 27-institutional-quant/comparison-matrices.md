# Institutional Model Comparison Matrices

> **Status:** **IMPLEMENTED** (documentation)  
> **Models below:** **CONCEPTUAL / EXTERNAL REFERENCE** — not implemented in Robber Baron engine code

Side-by-side comparisons for model selection, validation planning, and architecture discussions. All Robber Baron use columns describe **PLANNED** research roles unless verified otherwise.

---

## Options pricing models

| Model | Main use | Strength | Weakness | Robber Baron role (PLANNED) |
|-------|----------|----------|----------|----------------------------|
| Black-Scholes-Merton | European vanilla baseline | Closed form; fast greeks | Constant vol; no jumps | Baseline, IV inversion, sanity checks |
| Binomial / trinomial trees | American, early exercise | Intuitive; flexible | Slow in high dimensions | Validation reference |
| Heston | Stochastic volatility | Smile/skew; mean-reverting vol | Calibration; Feller condition | Advanced options, surface calibration |
| Merton jump-diffusion | Tail events, earnings gaps | Jumps + diffusion | Jump calibration unstable | Scenario / stress pricing |
| SABR | Vol surface parameterization | Market-standard smile | Approximations; parameter instability | Surface fitting, risk reporting |
| Dupire local vol | Surface-consistent dynamics | Fits today's surface | Unstable forward dynamics | Calibration layer; not forecast oracle |
| SVI | Arbitrage-aware surface | Robust interpolation | Still model-dependent | Surface construction |
| Monte Carlo (generic) | Path-dependent exotics | Flexible | Variance; speed | Primary uncertainty engine |

See: [`heston-model.md`](heston-model), [`merton-jump-diffusion.md`](merton-jump-diffusion), [`sabr-model.md`](sabr-model), [`../09-options/black-scholes.md`](09-options/black-scholes).

---

## Volatility forecasting models

| Model | Memory | Fat tails | Regime sensitivity | Robber Baron role (PLANNED) |
|-------|--------|-----------|-------------------|----------------------------|
| Historical / rolling | Fixed window | Poor | High | Baseline |
| EWMA (RiskMetrics) | Exponential | Poor (Gaussian VaR) | Medium | Fast risk, intraday monitoring |
| GARCH family | Conditional heteroskedasticity | Better with extensions | High | Daily/weekly vol forecasts |
| Stochastic vol (Heston) | Latent variance process | Better smile fit | High | Options-linked forecasting |
| ML / foundation TS models | Learned | Data-dependent | Very high | Distribution forecasts; needs baselines |

See: [`riskmetrics-ewma.md`](riskmetrics-ewma), [`../05-time-series/garch.md`](05-time-series/garch).

---

## Portfolio construction models

| Model | Inputs | Typical failure | Robber Baron role (PLANNED) |
|-------|--------|-----------------|----------------------------|
| Markowitz mean-variance | μ, Σ | Unstable weights; estimation error | Baseline optimizer stress test |
| CAPM / factor tilts | Betas, factors | Factor decay; crowding | Exposure diagnostics |
| Black-Litterman | Π, views, confidence | View misspecification | Fuse ML/stat views with equilibrium |
| Risk parity | Σ, risk budgets | Correlation breakdown in crises | Diversification research |
| Kelly | Edge, odds | Estimation error → ruin | Sizing upper bound (fractional) |

See: [`black-litterman.md`](black-litterman), [`../13-portfolio/`](13-portfolio/).

---

## Risk measures

| Measure | Coherent subadditive? | Tail sensitivity | Options portfolios | Robber Baron role (PLANNED) |
|---------|----------------------|------------------|-------------------|----------------------------|
| Volatility (σ) | No | Low | Incomplete | Feature + report |
| VaR | No (general) | Threshold only | Delta-normal fragile | Limit monitoring |
| Expected Shortfall / CVaR | Yes (under conditions) | Better | Still model-dependent | Primary tail metric |
| Stress scenarios | N/A | Design-dependent | Critical for nonlinear | Mandatory complement |
| Monte Carlo P&L distribution | N/A | Full distribution | Natural for options | Strategy evaluation core |

See: [`../12-risk/`](12-risk/), [`riskmetrics-ewma.md`](riskmetrics-ewma).

---

## Execution & microstructure models

| Model | Captures | Missing in naive backtests | Robber Baron role (PLANNED) |
|-------|----------|---------------------------|----------------------------|
| Kyle (1985) | Info asymmetry, λ | Spread/impact realism | Microstructure features |
| Glosten-Milgrom | Spread, adverse selection | Quote dynamics | Liquidity regime context |
| Almgren-Chriss | Optimal trajectory under impact | Implementation shortfall | Realistic large-order simulation |
| TWAP / VWAP benchmarks | Schedule heuristics | Not optimal under risk | Baseline execution policies |

See: [`kyle-lambda.md`](kyle-lambda), [`almgren-chriss.md`](almgren-chriss), [`../14-backtesting/execution-model.md`](14-backtesting/execution-model).

---

## Fixed-income model families

| Model | State | Calibration | Modern use notes | Robber Baron role (PLANNED) |
|-------|-------|-------------|------------------|----------------------------|
| Vasicek / CIR | Short rate | Analytic bonds (Vasicek) | Theoretical; negative rates issue | Teaching baseline |
| Hull-White | Short rate + time dep | Curve fit | Still used pedagogically | Curve risk sandbox |
| HJM | Forward rates | Drift restriction | General framework | Research reference |
| BGM / LMM | Forward LIBOR | Vol cube | **Historical** LIBOR era | Document SOFR transition |
| Nelson-Siegel / Svensson | Yield curve shape | Cross-section fit | Macro + rates features | Curve parametrization |

See: [`fixed-income-models.md`](fixed-income-models).

---

## Credit models

| Model | Type | Known failure mode | Robber Baron role (PLANNED) |
|-------|------|-------------------|----------------------------|
| Merton structural | Firm value vs debt | Leverage proxy noise | Conceptual credit linkage |
| Hazard / reduced-form | Intensity λ(t) | Calibration sparse data | Research only |
| Gaussian copula (Li) | Dependence in portfolios | Correlation instability (2008) | **Historical cautionary tale** |

See: [`merton-structural-credit.md`](merton-structural-credit), [`li-gaussian-copula.md`](li-gaussian-copula).

---

## StatArb / mean-reversion stack

| Tool | Tests / models | Common mistake | Robber Baron role (PLANNED) |
|------|----------------|----------------|----------------------------|
| Correlation | Linear co-movement | Confused with cointegration | Screening only |
| Engle-Granger | Two-series cointegration | Regime breaks | Pair validation |
| Johansen | Multi-series cointegration | Overfitting many pairs | Portfolio spread research |
| OU on spread | Mean reversion speed | Non-stationarity after break | Half-life features |

See: [`statistical-arbitrage.md`](statistical-arbitrage), [`ornstein-uhlenbeck.md`](ornstein-uhlenbeck).

---

## Machine learning families (tabular / TS)

| Family | Interpretability | Nonlinearity | Leakage risk | Robber Baron role (PLANNED) |
|--------|------------------|--------------|--------------|----------------------------|
| Logistic / linear | High | Low | Medium | Mandatory baseline |
| Random forest / boosting | Medium | High | High | Strong tabular default |
| Neural nets / transformers | Low | Very high | Very high | Only with walk-forward + baselines |
| RL policies | Low | Very high | Extreme | Research-only; sim-to-real gap |

See: [`../06-machine-learning/`](06-machine-learning/), [`gordon-ritter.md`](gordon-ritter).

---

## Regime detection methods

| Method | Interpretability | Stability OOS | Robber Baron role (PLANNED) |
|--------|------------------|-----------------|----------------------------|
| HMM | Medium | Often poor | Latent regime features |
| GMM clustering | Medium | Sensitive to features | Exploratory |
| Change-point detection | High | Parameter sensitive | Structural break alarms |
| Neural classifiers | Low | Overfits easily | Requires heavy validation |

See: [`../07-financial-machine-learning/regime-detection.md`](07-financial-machine-learning/regime-detection), [`../20-case-studies/market-regime-clustering-case-study.md`](20-case-studies/market-regime-clustering-case-study).

---

## Related pages

- [`formula-index.md`](formula-index) — equation-level reference
- [`institutional-model-map.md`](institutional-model-map) — taxonomy diagram
- [`../00-overview/quantitative-finance-index.md`](00-overview/quantitative-finance-index) — master wiki navigation
- [`../15-model-validation/model-comparison.md`](15-model-validation/model-comparison) — validation methodology
