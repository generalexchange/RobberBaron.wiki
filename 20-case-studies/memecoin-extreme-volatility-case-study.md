# Case Study: Memecoin Extreme Volatility

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

How should Robber Baron treat ultra-volatile crypto memecoin series—where jumps, manipulation, and microstructure dominate—without falsely importing equity/options methodology or fabricating backtest edge?

---

## DATA

- **Asset (synthetic):** MEME/USDT hourly candles, 2023–2024, 17,520 bars  
- **Properties (illustrative):** annualized vol &gt; 180%, excess kurtosis &gt; 25, frequent ±20% hourly moves  
- **Liquidity:** thin order book, spread 50–200 bps, visible wash patterns in narrative  
- **No claim** of real exchange data or profitable strategy

---

## HYPOTHESIS

Standard GBM/GARCH and vanilla VaR **fail coverage tests badly** on memecoin data; robust approaches require jump-heavy models, liquidity overlays, and **explicit non-stationarity** flags—research value is **risk literacy**, not production strategy deployment.

---

## FEATURES

| Feature | Note |
|---------|------|
| Realized vol (RV) | Dominated by jumps |
| Volume bursts | Manipulation proxy |
| Spread / depth | Liquidity stress |
| Social sentiment (optional) | Noisy, unverified |
| Holder concentration | Tail risk |

---

## MODEL

**Candidate stack (illustrative):**

1. **GARCH(1,1)** — diffusion baseline (expected to fail)  
2. **Jump-diffusion / compound Poisson** — better tail fit  
3. **EVT on left tail** — VaR/ES for extreme quantiles  
4. **Regime switch:** {normal chaos, liquidation cascade} HMM  
5. **Liquidity-adjusted execution** — flat cost + spread multiplier

---

## BASELINE

1. **GBM** with full-sample \(\sigma\)  
2. **24h historical sim VaR**  
3. **Buy-and-hold** — pain benchmark  
4. **Random entry/exit** — null strategy

---

## TRAINING

- **Vol models:** rolling 720-hour windows  
- **Jump intensity:** MLE on threshold-exceedances (declustered)  
- **EVT:** peaks-over-threshold with minimum excess count constraint  
- **Explicit policy:** memecoin tickers tagged `extreme_vol_research_only`

---

## VALIDATION

- **VaR coverage** at 95% and 99% — expect baseline failure  
- **Jump clustering** diagnostics  
- **PIT for vol forecasts** — likely U-shaped  
- **Stress:** double spread, halve depth — P&amp;L paths explode

---

## BACKTEST

**Illustrative short-vol proxy strategy (NOT recommended):**

| Model used for sizing | 99% VaR breach rate | Mean hourly P&amp;L | Max drawdown |
|-----------------------|---------------------|---------------------|--------------|
| GBM | 8.4% | −0.12% | −74% |
| GARCH | 6.1% | −0.09% | −68% |
| Jump + EVT overlay | 3.2% | −0.06% | −52% |
| Random null | — | −0.04% | −61% |

Even "improved" models show **negative drift** after spread costs in synthetic run—honest outcome.

---

## OOS

- **OOS quarter (synthetic):** jump+EVT breach rate 3.8% vs 3.2% IS — slight degradation  
- **Liquidity event week:** breach rate 11% — model breaks  
- **Conclusion:** OOS validates **instability**, not edge

---

## MONTE CARLO

- 100,000 hourly paths with compound Poisson jumps ( \(\lambda\) hourly illustrative 0.08, \(\delta_J = 0.15\) )  
- **24h 99% loss:** −42% vs GBM-implied −18% — GBM dangerously optimistic  
- **Path dependency:** majority of MC wealth paths → 0 under repeated leveraged exposure

---

## RISK

- **Total loss** — not tail metaphor  
- **Exchange / smart contract** counterparty  
- **Manipulation & rug risk** outside price series  
- **Regulatory** classification uncertainty

---

## SENSITIVITY

| Assumption | Outcome shift |
|------------|---------------|
| Spread 50 → 150 bps | Mean P&amp;L −0.06% → −0.14%/hr |
| Jump rate ×2 | VaR breaches ↑; MC tails fatter |
| Ignore overnight gaps | Underestimates max drawdown ~30% |
| Include sentiment feature | In-sample fit ↑; OOS useless (synthetic) |

---

## RESULT

**Conceptual finding:** Memecoins are a **stress test for Robber Baron honesty**—methods must report failure loudly, tag assets as non-standard, and refuse to ship equity-calibrated risk numbers without revalidation.

---

## LIMITATIONS

- Synthetic series cannot capture all manipulation modes  
- On-chain data quality varies  
- Short history → all models data-starved  
- Ethical/product policy may exclude memecoins from production tiers

---

## REPRODUCIBILITY

Tag `ResearchResult` with `asset_class=crypto_meme`, `risk_tier=extreme`, model failure flags, and liquidity assumptions. See [`../09-options/extreme-value-theory.md`](09-options/extreme-value-theory), [`../12-risk/stress-testing.md`](12-risk/stress-testing).

---

## CONCLUSION

Memecoin research in Robber Baron is **methodological firefighting**: jumps, EVT, liquidity, and explicit **NO PRODUCTION STRATEGY** defaults. If coverage tests fail, publish the failure—do not tune until backtests look good.

See [the-perfect-backtest.md](the-perfect-backtest), [monte-carlo-vs-point-forecast.md](monte-carlo-vs-point-forecast).
