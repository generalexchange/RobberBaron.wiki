# Case Study: Options Strategy Full Pipeline

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

What does an **end-to-end honest pipeline** look like—from vol forecast through Heston scenarios, strategy mapping, Monte Carlo P&amp;L, and validation—for a short iron condor on an index ETF?

---

## DATA

- **Underlying (synthetic):** QQQ at $380  
- **Structure:** 45-DTE iron condor, ±8% short strikes, ±12% long wings  
- **Inputs:** options chain, rates, dividends, 5-year daily history  
- **Forecast module output:** 30-day ahead RV distribution (not a point oracle)

---

## HYPOTHESIS

A pipeline that keeps **forecast**, **pricing measure**, and **P&amp;L simulation** layers explicit yields conservative risk estimates vs a shortcut that prices with yesterday’s IV and declares backtest Sharpe.

---

## FEATURES

| Stage | Features |
|-------|----------|
| Vol forecast | EWMA, GARCH, HAR-RV candidates |
| Surface | SVI snapshot, skew slope |
| Macro regime | VIX z-score (from clustering case study) |
| Strategy | Strikes, DTE, credit received |
| Costs | Spread, commission, slippage model |

---

## MODEL

**Stack (PLANNED Robber Baron loop):**

1. **Forecast:** \(\hat{F}_{RV}\) — predictive distribution for 30-day realized vol  
2. **Pricing:** Heston calibration to \(\mathbb{Q}\) surface (see [heston-calibration-case-study.md](heston-calibration-case-study))  
3. **Mapping:** strategy selector maps vol view + tail concern → iron condor parameters  
4. **Simulation:** 20,000 paths — joint equity + vol (approximate) under \(\mathbb{P}\)-aligned scenarios  
5. **Risk:** P&amp;L distribution, max loss, CVaR 95%

---

## BASELINE

1. **Static IV rank rule** — enter when IV &gt; 50th percentile  
2. **BSM delta-hedged short straddle** — simpler structure  
3. **No forecast** — hold structure through expiry regardless of vol update  
4. **Historical bootstrap** — non-parametric returns

---

## TRAINING

- **Vol models:** walk-forward with 756-day train, 21-day step  
- **Strategy params:** fixed wing widths; only entry timing varies by forecast  
- **No optimization** of strikes on full-sample Sharpe  
- **Purged labels:** vol forecast horizons do not overlap test trades improperly

---

## VALIDATION

- **Forecast layer:** QLIKE / PIT for RV  
- **Pricing layer:** IV fit residuals  
- **Strategy layer:** MC P&amp;L vs held-out realized P&amp;L on paper trades  
- **Joint:** does better vol forecast → better **ranking** of entry weeks (not guaranteed)

---

## BACKTEST

**Entry rule (illustrative):** enter condor when forecast RV &lt; 0.85 × current IV; exit at 21 DTE or 50% max profit.

| Metric (synthetic, 48 entries / 5y) | IV rank baseline | Full pipeline |
|---------------------------------------|------------------|---------------|
| Mean P&amp;L per trade | $118 | $94 |
| Win rate | 71% | 68% |
| 95% CVaR (loss) | −$1,420 | −$980 |
| Max loss event | −$2,850 | −$2,100 |
| Sharpe (non-annualized) | 0.42 | 0.38 |

Pipeline **sacrifices mean** for **tail control** in synthetic narrative—honest trade-off, not hero Sharpe.

---

## OOS

- **OOS years:** 2023–2024 (12 entries)  
- **Sharpe:** 0.31 pipeline vs 0.28 IV rank — edge within noise  
- **CVaR improvement persists** OOS (−$1,050 vs −$1,380 illustrative)

---

## MONTE CARLO

- Pre-trade MC at entry: 20,000 paths  
- **Illustrative entry snapshot:** median P&amp;L +$102, 5th percentile −$1,180  
- **Compare to realized** on 48 trades: PIT uniformity \(p = 0.18\) — not rejected, not celebrated

---

## RISK

- **Gap risk** through short strikes  
- **Vol model error** in wings  
- **Pin risk** near short strikes at expiry  
- **Liquidity** on wings during stress

---

## SENSITIVITY

| Layer perturbed | P&amp;L impact |
|-----------------|--------------|
| Forecast RV +10% | Fewer entries; mean P&amp;L ↑ slightly, sample size ↓ |
| Heston → BSM MC | Tail losses underestimated by ~12% (illustrative) |
| Costs +20% | Sharpe 0.38 → 0.21 |
| Widen wings 10% | CVaR improves; mean credit ↓ |

---

## RESULT

**Conceptual finding:** The full pipeline’s value is **structured uncertainty and layer accountability**, not guaranteed outperformance. Robber Baron should emit a `ResearchResult` per layer plus an integrated strategy card.

---

## LIMITATIONS

- \(\mathbb{P}\)/\(\mathbb{Q}\) mixing remains approximate  
- Correlation between spot and vol in physical MC is ad hoc  
- Single structure narrative; generalization unproven  
- Synthetic fills at mid — optimistic

---

## REPRODUCIBILITY

Bundle: forecast config hash, surface ID, Heston params, MC seed, path count, strategy rule JSON, cost model. See [`../15-model-validation/strategy-card-template.md`](15-model-validation/strategy-card-template), [`../10-strategies/iron-condor.md`](10-strategies/iron-condor).

---

## CONCLUSION

This case study is the **canonical Robber Baron options research loop**: DATA → FEATURES → FORECAST → PRICING → STRATEGY → MC → RISK → VALIDATION. Each stage must carry baselines and failure modes. See [iron-condor.md](iron-condor), [volatility-forecasting.md](volatility-forecasting).
