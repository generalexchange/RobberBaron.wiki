# Case Study: Almgren–Chriss Optimal Execution

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

How should Robber Baron translate a large parent order into a **schedule** that balances market impact, timing risk, and realistic microstructure—without treating the Almgren–Chriss (AC) solution as executable truth?

---

## DATA

- **Order (synthetic):** Sell 2,000,000 shares of LIQ (fictional liquid U.S. equity)  
- **Horizon:** 1 trading day, 6.5 hours, 13 × 30-minute buckets  
- **Market data:** mid-price path, volume profile, spread 4 bps, ADV 25M shares  
- **Impact inputs:** temporary impact coeff. \(\eta = 0.00012\), permanent \(\gamma = 0.00008\) (illustrative, from sqrt-law regression)

---

## HYPOTHESIS

An AC trajectory minimizes expected cost plus risk penalty for a given urgency parameter \(\lambda\), outperforming naive VWAP on **expected impact** in simulation—but **parameter misspecification and partial fills** dominate live slippage vs the theoretical optimum.

---

## FEATURES

| Feature | Role |
|---------|------|
| Remaining inventory \(q_t\) | State variable |
| Intraday volume forecast | Time scaling |
| Realized vol \(\sigma\) | Timing risk |
| Spread & depth | Short-horizon cost floor |
| Urgency \(\lambda\) | Risk-aversion knob |

---

## MODEL

**Almgren–Chriss (linear impact sketch):**

Temporary impact: \(S_t^{\mathrm{exec}} = S_t - \eta v_t - \gamma (q_0 - q_t)\)

Objective (illustrative):

\[
\min_{\{v_t\}} \mathbb{E}[\text{cost}] + \lambda \,\mathrm{Var}[\text{cost}]
\]

subject to \(\sum v_t \Delta t = q_0\).

**Synthetic solution shape:** front-loaded sell when \(\lambda\) is high; near-VWAP when \(\lambda\) is low.

---

## BASELINE

1. **VWAP** — match historical volume profile  
2. **TWAP** — uniform rate  
3. **Single-shot market** — immediate liquidation  
4. **Participation rate cap** — e.g., 10% of bucket volume

---

## TRAINING

- **Impact calibration:** regress realized slippage vs participation rate on 60 days of parent orders (synthetic regression \(R^2 = 0.42\))  
- **Vol estimate:** intraday \(\sigma\) from 20-day Realized Vol, annualized then scaled to bucket  
- **Volume profile:** median normalized curve by time-of-day  
- **No peeking** at the execution day when choosing \(\lambda\)

---

## VALIDATION

- **IS slippage vs model predicted cost** on held-out historical slices  
- **Participation constraint feasibility**  
- **Stress:** double \(\eta\) — schedule shape sensitivity  
- **Adversarial liquidity:** low-volume buckets force clipping

---

## BACKTEST

**Historical simulation (synthetic summary, 50 parent orders):**

| Strategy | Mean slippage (bps) | Slippage std | Max shortfall |
|----------|---------------------|--------------|---------------|
| Market | 28.4 | 12.1 | 51.2 |
| TWAP | 14.6 | 8.3 | 31.4 |
| VWAP | 11.2 | 7.1 | 24.8 |
| AC (\(\lambda=10^{-6}\)) | 9.8 | 6.9 | 22.1 |
| AC (\(\lambda=10^{-5}\)) | 8.9 | 8.4 | 26.7 |

AC reduces mean slippage modestly; higher \(\lambda\) trades mean for variance.

---

## OOS

- **OOS week:** 10 orders, impact coeffs frozen from prior month  
- **OOS mean slippage:** AC 10.6 bps vs VWAP 11.9 bps — edge shrinks  
- **Misspecification event:** one low-liquidity afternoon → AC participation clip; realized slippage 19 bps

---

## MONTE CARLO

- Simulate 5,000 price paths with residual noise on impact coeffs  
- **Illustrative total cost 95% band:** 8.2–13.4 bps (AC) vs 9.5–14.8 bps (VWAP)  
- Tail costs driven by vol spikes mid-execution, not AC algebra alone

---

## RISK

- **Implementation shortfall** vs benchmark  
- **Information leakage** if schedule is predictable  
- **Liquidity evaporation** in stress — model linear impact fails  
- **Regulatory / venue constraints** (tick size, halts)

---

## SENSITIVITY

| Parameter | Effect |
|-----------|--------|
| \(\eta \times 2\) | Front-loading increases; cost ↑ ~15% |
| \(\lambda \times 10\) | Faster liquidation; variance ↓, impact ↑ |
| Volume forecast error ±20% | Schedule drift; slippage +1–2 bps |
| Permanent \(\gamma\) omitted | Underestimates drift cost on large orders |

---

## RESULT

**Conceptual finding:** AC provides a ** disciplined schedule template** and explicit risk–cost trade-off for Robber Baron execution research. Expected savings vs VWAP are **single-digit bps** in synthetic runs—material at scale, fragile under misspecification.

---

## LIMITATIONS

- Linear impact is wrong at high participation rates  
- Discrete buckets vs continuous-time optimum  
- Does not model dark pools, hidden liquidity, or broker algos  
- Assumes no alpha in timing the parent order itself

---

## REPRODUCIBILITY

Store: impact regression inputs, \(\lambda\), volume profile version, bucket grid, and filled-vs-planned trajectory. Link to [`../14-backtesting/slippage.md`](14-backtesting/slippage), [`../12-risk/liquidity-risk.md`](12-risk/liquidity-risk).

---

## CONCLUSION

Almgren–Chriss belongs in Robber Baron as an **execution scheduling reference** inside backtests and live-sim (**PLANNED**). Always report baselines (VWAP/TWAP) and stress impact parameters. Not a substitute for venue-level microstructure models.
