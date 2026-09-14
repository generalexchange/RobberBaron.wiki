# Bid-Ask Spread Decomposition

> **Attribution:** Roll (1984), Hasbrouck (1993), Glosten–Harris lineage  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda), [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure), [`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom), [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model), [`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making)

---

## Purpose

**Bid-ask spread decomposition** separates the cost of trading into **quoted**, **effective**, and **realized** components, and further attributes realized costs to **adverse selection**, **inventory**, and **order-processing** effects. This page documents the econometric machinery Robber Baron plans to use for **liquidity diagnostics** and **realistic backtest cost models**.

> **CONCEPTUAL**  
> Spread estimates are **noisy** and **regime-dependent**. They describe historical liquidity, not future guaranteed costs.

---

## Why It Matters

A strategy backtested at **mid-price** systematically overstates returns. Spread decomposition answers:

1. **How wide is the market?** (quoted spread)
2. **What did traders actually pay?** (effective spread)
3. **How much reversed after the trade?** (realized spread → adverse selection proxy)
4. **Is liquidity deteriorating before events?** (monitoring)

Institutional TCA (transaction cost analysis) and academic microstructure ([`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure)) rely on these decompositions. Kyle's lambda ([`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)) links the **adverse selection** component to **permanent price impact**.

---

## Historical Context

| Year | Contribution | Role |
|------|--------------|------|
| 1984 | Roll | Implicit spread from autocovariance |
| 1985 | Kyle; Glosten & Milgrom | Structural adverse selection |
| 1988 | Glosten & Harris | Spread decomposition regression |
| 1993 | Hasbrouck | Gibbs sampler / Bayesian spread |
| 2000s+ | Huang & Stoll; Boehmer | Multi-component effective spread |

---

## Notation

| Symbol | Meaning |
|--------|---------|
| \(M_t\) | Mid-quote at time \(t\): \(M_t = (A_t + B_t)/2\) |
| \(A_t, B_t\) | Best ask and best bid at time \(t\) |
| \(P_t\) | Transaction price at trade \(t\) |
| \(Q_t\) | Trade sign: \(+1\) buy-initiated, \(-1\) sell-initiated |
| \(S_t\) | Quoted spread: \(S_t = A_t - B_t\) |
| \(\Delta M_t\) | Mid-quote change following trade |
| \(\Delta P_t\) | Price change: \(P_t - P_{t-1}\) |
| \(c\) | Roll implied spread (full spread, not half) |
| \(\pi\) | Adverse selection component |
| \(\psi\) | Inventory component |
| \(\theta\) | Order-processing / fixed component |

---

## Spread Definitions

### Quoted spread

$$
S_t^{\text{quoted}} = A_t - B_t
$$

Half-spread (one-way cost if trade occurs at touch):

$$
s_t = \frac{A_t - B_t}{2}
$$

**Relative quoted spread:**

$$
RS_t = \frac{A_t - B_t}{M_t}
$$

### Effective spread

Measures actual transaction price vs contemporaneous mid:

$$
ES_t = 2 \, Q_t (P_t - M_t)
$$

| Case | Interpretation |
|------|----------------|
| \(ES > S^{\text{quoted}}\) | Price improvement worse than quote (slippage) or trade inside spread |
| \(ES \approx S^{\text{quoted}}\) | Trade at touch |
| \(ES < 0\) | Trade received price improvement |

### Realized spread

Measures how much of the effective spread **remains** after the market adjusts:

$$
RS_t^{\text{real}} = 2 \, Q_t (P_t - M_{t+n})
$$

where \(M_{t+n}\) is mid **\(n\) periods after** the trade (typically 5 min, 30 min, or event-based).

| Outcome | Interpretation |
|---------|----------------|
| \(RS^{\text{real}} \approx ES\) | Little reversal — liquidity provider kept spread |
| \(RS^{\text{real}} \ll ES\) | Most of spread lost to adverse selection |
| \(RS^{\text{real}} < 0\) | Liquidity provider lost money on average |

### Price impact (permanent component)

$$
PI_t = 2 \, Q_t (M_{t+n} - M_t)
$$

**Identity (approximate):**

$$
ES_t \approx RS_t^{\text{real}} + PI_t
$$

```mermaid
flowchart TB
  TRADE[Trade at P_t vs mid M_t] --> ES[Effective spread ES]
  ES --> RSreal[Realized spread RS_real]
  ES --> PI[Price impact PI]
  RSreal -->|kept by LP| SPREAD[Spread capture]
  PI -->|permanent move| AS[Adverse selection proxy]
```

---

## Roll (1984) Implicit Spread

Under a **symmetric bid-ask bounce** model with effective spread \(c\) and i.i.d. efficient price changes \(\Delta M_t\):

$$
\Delta P_t = \Delta M_t + \frac{c}{2} \left( \eta_t - \eta_{t-1} \right)
$$

where \(\eta_t \in \{+1, -1\}\) is trade direction.

Then:

$$
\text{Cov}(\Delta P_t, \Delta P_{t-1}) = -\frac{c^2}{4}
$$

**Roll estimator:**

$$
\hat{c} = 2 \sqrt{-\widehat{\text{Cov}}(\Delta P_t, \Delta P_{t-1})}
$$

when the sample autocovariance is **negative**.

### Roll estimator caveats

| Issue | Detail |
|-------|--------|
| Positive autocovariance | Cov ≥ 0 → estimator undefined (momentum, tick clustering) |
| Tick size | Discrete prices bias Cov |
| Asynchronous trades | Stale price effects |
| Time-varying spread | Single \(c\) misspecified |

**Mitigation:** Hasbrouck Bayesian estimator, Roll measure on filtered samples, use **quote mid** rather than last trade where possible.

---

## Glosten–Harris Decomposition (Conceptual)

Price change decomposed into trade-induced components:

$$
\Delta M_t = \theta \cdot D_t + \psi \cdot \Delta I_t + \pi \cdot Q_t + \varepsilon_t
$$

| Component | Meaning |
|-----------|---------|
| \(\theta D_t\) | Fixed order-processing cost per trade indicator |
| \(\psi \Delta I_t\) | Inventory adjustment by dealer |
| \(\pi Q_t\) | Adverse selection — permanent information effect |
| \(\varepsilon_t\) | Noise |

**Adverse selection share:**

$$
AS\% = \frac{\pi}{\pi + \psi + \theta}
$$

Links to Glosten–Milgrom ([`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom)): higher informed trading probability → higher \(\pi\).

---

## Kyle and Hasbrouck Connections

### Kyle lambda as permanent impact

From [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda):

$$
\Delta M_t = \lambda \cdot x_t + u_t
$$

where \(x_t\) is signed order flow. **Price impact** \(PI_t\) in spread decomposition approximates **\(2\lambda\)** times signed volume for small trades (up to scaling).

### Hasbrouck information share

Hasbrouck VAR models ([`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure)) decompose variance into **information** vs **microstructure noise**. High information share correlates with **low realized spread** (liquidity providers lose to informed flow).

```mermaid
flowchart LR
  GH[Glosten-Harris pi] --> AS[Adverse selection]
  KY[Kyle lambda] --> PI[Permanent impact]
  HB[Hasbrouck info share] --> AS
  AS --> TC[True execution cost]
```

---

## Assumptions

1. **Trade classification** (Lee–Ready or exchange flags) is accurate.
2. **Mid-quote** is a fair benchmark (may fail during fast markets).
3. **Horizon \(n\)** for realized spread is chosen ex ante, not tuned to maximize a statistic.
4. **Linear decomposition** approximates nonlinear LOB dynamics.
5. **Stationarity** within estimation windows.

---

## Calibration

### Roll spread

1. Compute \(\Delta P_t\) on trade prices (or mid changes).
2. Estimate lag-1 autocovariance on window \([t-W, t]\).
3. Apply \(\hat{c} = 2\sqrt{-\widehat{\text{Cov}}}\) if Cov < 0; else flag undefined.

### Effective / realized spread

1. Match each trade to NBBO mid at execution time (PIT — [`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness)).
2. Compute \(M_{t+n}\) at fixed horizon(s).
3. Aggregate by venue, time-of-day, volatility regime.

### Glosten–Harris regression

1. Construct trade indicator \(D_t\), signed order \(Q_t\), dealer inventory proxy \(\Delta I_t\) (if available).
2. OLS or GMM on \(\Delta M_t\).
3. Report \(\hat{\pi}, \hat{\psi}, \hat{\theta}\) with standard errors.

| Parameter | Typical challenge |
|-----------|-------------------|
| \(\pi\) | Collinear with inventory in fast markets |
| \(\psi\) | Inventory unobserved for outside researchers |
| \(\theta\) | Confounded with tick size |

---

## Interpretation

| Metric | High value means | Low value means |
|--------|------------------|-----------------|
| Quoted spread | Wide visible market | Tight touch |
| Effective spread | High immediate execution cost | Good fills / price improvement |
| Realized spread | LP retains edge | Adverse selection dominates |
| Price impact | Permanent information content | Temporary impact only |
| Roll \(c\) | Implicit bounce / spread | Momentum or estimator failure |

### Inventory vs adverse selection (Ho–Stoll link)

[`ho-stoll-dealer-model.md`](ho-stoll-dealer-model) predicts inventory widens spreads (\(\psi\)) while information widens via \(\pi\). **Avellaneda–Stoikov** ([`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making)) skews quotes for inventory without explicit \(\pi\) in baseline.

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Single trade:**

| Field | Value |
|-------|-------|
| \(M_t\) | 50.00 |
| \(P_t\) | 50.05 (buy, \(Q=+1\)) |
| \(M_{t+5\text{min}}\) | 50.08 |

**Effective spread:**

$$
ES = 2 \times (+1) \times (50.05 - 50.00) = 0.10
$$

**Realized spread:**

$$
RS^{\text{real}} = 2 \times (+1) \times (50.05 - 50.08) = -0.06
$$

**Price impact:**

$$
PI = 2 \times (+1) \times (50.08 - 50.00) = 0.16
$$

**Check:** \(ES \approx RS^{\text{real}} + PI = -0.06 + 0.16 = 0.10\) ✓

**Interpretation:** Buyer paid 5 cents above mid; mid rose 8 cents — liquidity provider **lost** 6 cents on average (adverse selection).

> **ILLUSTRATIVE** — not live market data.

---

## Failure Modes

| Mode | Cause | Consequence |
|------|-------|-------------|
| **Bid-ask bounce inflation** | Roll on tick data without filtering | Overestimated spread |
| **Momentum autocovariance** | Cov > 0 | Roll undefined |
| **Stale quote mid** | NBBO lag vs trade | Fake effective spread |
| **Horizon mining** | Tune \(n\) to minimize realized spread | Overstated LP edge |
| **Sign misclassification** | Lee–Ready errors | Biased \(\pi\) |
| **Hidden liquidity** | Mid doesn't reflect true benchmark | Effective spread mismeasured |
| **Corporate actions** | Unadjusted prices | Spurious spread spikes |

---

## Robber Baron Integration (PLANNED)

| Module | Role | Status |
|--------|------|--------|
| **Liquidity features** | Rolling quoted/effective/realized spread by symbol | **PLANNED** |
| **Roll estimator** | Implicit spread for universe screening | **PLANNED** |
| **TCA layer** | Post-trade decomposition vs Almgren–Chriss benchmark | **PLANNED** |
| **Backtest cost model** | Apply \(ES/2\) or estimated \(\pi + \psi\) to simulated fills | **PLANNED** |
| **Regime flags** | Spread widening alerts pre-earnings / macro | **PLANNED** |

**Data (Floppydisk — EXTERNAL):**

- Trades with timestamps
- NBBO quotes (PIT)
- Trade aggressor flags where available

**Links:**

- [`../03-market-data/tick-data.md`](03-market-data/tick-data)
- [`../03-market-data/order-flow.md`](03-market-data/order-flow)
- [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)
- [`../14-backtesting/liquidity.md`](14-backtesting/liquidity)

---

## Validation (PLANNED)

1. Compare Roll \(\hat{c}\) to time-weighted quoted spread.
2. Cross-venue effective spread consistency.
3. OOS: realized spread predicts next-window LP P&amp;L (honest R², no overclaim).
4. Sensitivity to trade sign algorithm.

---

## Related Links

| Topic | Document |
|-------|----------|
| Hasbrouck VAR | [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure) |
| Kyle lambda | [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda) |
| Glosten–Milgrom | [`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom) |
| Ho–Stoll dealer | [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model) |
| AS market making | [`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making) |
| Order book math | [`order-book-mathematics.md`](order-book-mathematics) |
| Market microstructure data | [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure) |
| Section hub | [`README.md`](README) |

---

## References

- Roll, R. (1984). A simple implicit measure of the effective bid-ask spread in an efficient market. *Journal of Finance*, 39(4), 1127–1139.
- Glosten, L. R., & Harris, L. E. (1988). Estimating the components of the bid/ask spread. *Journal of Financial Economics*, 21(1), 123–142.
- Hasbrouck, J. (1993). Assessing the quality of a security market: A new approach to transaction-cost measurement. *Review of Financial Studies*, 6(1), 191–212.
- Huang, R. D., & Stoll, H. R. (1996). Dealer versus auction markets. *Journal of Financial Economics*, 41(3), 313–357.
- Kyle, A. S. (1985). Continuous auctions and insider trading. *Econometrica*, 53(6), 1315–1335.
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Spread decomposition pipeline | **PLANNED** |
| Roll / Hasbrouck estimators | **PLANNED** |
