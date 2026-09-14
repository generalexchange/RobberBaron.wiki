# Case Study: Merton Jump-Diffusion Around Earnings

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

Can a Merton jump-diffusion overlay improve short-dated options risk estimates around corporate earnings events compared to pure diffusion models—and where does the model still fail?

---

## DATA

- **Universe (synthetic):** 40 large-cap equities with quarterly earnings, 2019–2024  
- **Event window:** \([-5, +5]\) trading days around announcement  
- **Options:** front-week and second-week expiries, 10 strikes around ATM  
- **Labels:** realized absolute return on announcement day, implied move from straddle mid

---

## HYPOTHESIS

Explicit jump intensity \(\lambda\) and jump size dispersion \(\delta_J\) calibrated pre-event reduce mispricing of tail scenarios vs BSM/GARCH, but jump parameters are **event-specific and unstable**—useful for scenario bands, not deterministic trade signals.

---

## FEATURES

| Feature | Description |
|---------|-------------|
| Days-to-earnings | Event proximity |
| Historical surprise volatility | Past announcement |return| distribution |
| Implied move / hist move ratio | Market vs history |
| Open interest concentration | Pin / liquidity context |
| Pre-event realized vol | Diffusion component prior |

---

## MODEL

**Merton jump-diffusion (sketch):**

\[
\frac{dS_t}{S_t} = (\mu - \lambda k)\,dt + \sigma\,dW_t + (e^J - 1)\,dN_t
\]

with \(J \sim \mathcal{N}(\mu_J, \delta_J^2)\), Poisson \(N_t\) rate \(\lambda\).

**Event overlay:** elevate \(\lambda\) and \(\delta_J\) in \([-1,+1]\) window; revert to baseline outside.

---

## BASELINE

1. **BSM with flat IV** — ATM implied only  
2. **GARCH(1,1) diffusion** — no jumps  
3. **Implied move straddle** — market-implied binary move heuristic

---

## TRAINING

- **Diffusion params:** \(\sigma, \mu\) from 252-day history excluding ±10 event days  
- **Jump params (illustrative pooled):** \(\lambda_{\mathrm{event}} = 0.85\)/week, \(\mu_J = -0.02\), \(\delta_J = 0.09\) (synthetic MLE on historical surprises)  
- **Per-name calibration** optional; shrink toward sector prior to avoid overfit  
- **Purged CV:** no overlapping event windows in train/validation splits

---

## VALIDATION

- **Distributional scores:** PIT histogram of standardized announcement returns  
- **Tail coverage:** 95% scenario bands vs realized |return|  
- **Option re-pricing error:** RMSE vs market mid across strikes post-calibration  
- **Compare to implied move baseline** on holdout earnings seasons

---

## BACKTEST

*Risk estimation backtest, not a premium-selling strategy claim.*

| Metric (synthetic, 160 events) | BSM | GARCH | Merton+event |
|--------------------------------|-----|-------|--------------|
| 95% tail hit rate | 81% | 88% | 93% |
| Straddle RMSE ($) | 1.42 | 1.18 | 0.94 |
| Mean absolute move error | 2.1% | 1.7% | 1.3% |

Under-coverage in BSM/GARCH reflects missing gap risk; Merton improves but does not eliminate misspecification.

---

## OOS

- **Season holdout:** 2024 Q1–Q2 earnings (20 names, synthetic aggregate)  
- **OOS tail hit rate:** Merton 91% vs GARCH 86% — improvement persists but narrows  
- **Sign errors:** directional jump mean \(\mu_J\) poorly identified; do not trade direction from \(\mu_J\) alone

---

## MONTE CARLO

- 50,000 paths over 7-day horizon with event jump draw  
- **Illustrative distribution:** 7-day log-return 5th/95th percentiles \([-14.2\%, +11.8\%]\) vs diffusion-only \([-8.5\%, +7.9\%]\)  
- Compound Poisson draws produce **kurtosis** closer to realized event windows

---

## RISK

- **Jump risk dominates** short gamma around earnings — model error is second-order to gap magnitude  
- **Liquidity:** spreads widen; mids are stale  
- **Corporate actions** and halt risk not in Merton  
- **Overfitting \(\lambda\)** to last four quarters fails on M&A or guidance regime shifts

---

## SENSITIVITY

| Change | Effect |
|--------|--------|
| Double \(\delta_J\) | Wider tails; straddle model price ↑ ~8% (illustrative) |
| \(\lambda \to 0\) | Collapses to diffusion; tail undercoverage returns |
| Sector pooling | Stabilizes params; increases bias for idiosyncratic names |
| Include pre-announcement drift | Can absorb spurious jump intensity |

---

## RESULT

**Conceptual finding:** Event-aware jump overlays improve **tail scenario honesty** for earnings-week options research. Improvement is measurable on synthetic coverage metrics—not a license to sell straddles “because the model fits.”

---

## LIMITATIONS

- Single Poisson jump is crude; multi-jump and vol jumps common intraday  
- \(\mathbb{Q}\) vs \(\mathbb{P}\) measure mixing if calibrating to options then simulating physical P&amp;L  
- Implied move already embeds market jump belief — model must add **incremental** structure  
- Post-event vol crush not modeled in jump layer alone

---

## REPRODUCIBILITY

Log: event calendar source, purge windows, jump MLE iterations, sector shrinkage weights, and pricer version. Tag `ResearchResult` as **event-risk scenario**, not alpha.

See [`../09-options/jump-risk.md`](09-options/jump-risk), [`../11-monte-carlo/stochastic-processes.md`](11-monte-carlo/stochastic-processes).

---

## CONCLUSION

Merton jump-diffusion is a **stress-test and scenario primitive** for Robber Baron earnings research. Keep implied-move and diffusion baselines visible. ADR-008: forecasts and scenarios ≠ trade oracle.
