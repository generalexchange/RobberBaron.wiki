# Avellaneda–Stoikov Market Making

> **Attribution:** Academic model (Avellaneda & Stoikov 2008)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda), [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss), [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition), [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model), [`order-book-mathematics.md`](order-book-mathematics)

---

## Purpose

The **Avellaneda–Stoikov (AS)** model provides a closed-form framework for **optimal limit-order quoting** by a risk-averse market maker who faces **stochastic mid-price diffusion**, **inventory risk**, and **order arrivals** that depend on quote distance from mid. It is the canonical bridge between **Ho–Stoll dealer inventory theory** and **modern high-frequency market making**.

This page documents the model for Robber Baron's **planned** execution and liquidity simulation modules. It does **not** describe any live proprietary quoting system.

> **CONCEPTUAL**  
> AS quotes are **model outputs**, not guaranteed profitable strategies. Real LOBs introduce latency, queue priority, adverse selection, and fee schedules that the baseline model omits.

---

## Why It Matters

Institutional and systematic liquidity providers must answer:

1. **Where to quote** — bid and ask offsets from mid.
2. **How to skew** — adjust quotes when inventory deviates from target.
3. **When to widen** — increase spreads as horizon \(T - t\) shrinks or volatility rises.
4. **How inventory interacts with alpha** — holding risk vs spread capture.

AS gives interpretable formulas linking **\(\gamma\)** (risk aversion), **\(\sigma\)** (volatility), **\(q_t\)** (inventory), and **\(\lambda(\delta)\)** (order arrival) to **reservation price** and **optimal spread**. Robber Baron can use this as a **sanity-check benchmark** for simulated market-making P&amp;L and inventory paths.

---

## Historical Context

| Year | Work | Contribution |
|------|------|--------------|
| 1981 | Ho & Stoll | Dealer pricing under inventory uncertainty |
| 2008 | Avellaneda & Stoikov | Continuous-time LOB market making with exponential arrival |
| 2010s+ | Extensions | Partial fills, multi-level books, alpha, latency models |

See also: [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model).

---

## Notation

| Symbol | Meaning |
|--------|---------|
| \(S_t\) | Mid-price of the asset at time \(t\) |
| \(q_t\) | Market maker inventory (shares; positive = long) |
| \(\sigma\) | Diffusion volatility of \(S_t\) |
| \(\gamma\) | Risk aversion coefficient |
| \(T\) | Terminal / horizon time (end of trading session) |
| \(t\) | Current time, \(t \in [0, T]\) |
| \(r_t\) | Reservation price at time \(t\) |
| \(\delta^a, \delta^b\) | Ask/bid half-spread distances from reservation price |
| \(A, k\) | Order arrival intensity parameters |
| \(\lambda(\delta)\) | Arrival rate for orders at distance \(\delta\) from mid |
| \(W_t\) | Standard Brownian motion |

---

## Mathematical Foundation

### Mid-price dynamics

The mid-price follows arithmetic Brownian motion (ABM):

$$
dS_t = \sigma \, dW_t
$$

**Assumption:** No drift over the horizon (or drift absorbed into reservation price adjustments in extensions). ABM is a **stylization**; log-normal or jump-diffusion extensions exist in literature.

### Order arrival intensity

When the market maker posts a quote at distance \(\delta\) from the relevant reference price, market orders arrive as a Poisson process with intensity:

$$
\lambda(\delta) = A \exp(-k \delta)
$$

| Parameter | Interpretation |
|-----------|----------------|
| \(A\) | Baseline arrival rate at \(\delta = 0\) |
| \(k\) | Elasticity — higher \(k\) means traders are more price-sensitive |

**Intuition:** Quotes far from mid receive fewer fills; closer quotes capture more flow but at worse prices.

### Objective function

The market maker maximizes expected exponential utility of terminal wealth, equivalent to penalizing inventory variance. The **value function** approach yields a Hamilton–Jacobi–Bellman (HJB) equation whose solution gives optimal quotes.

---

## Core Formulas

### Reservation price

The **reservation price** is the price at which the market maker is indifferent between buying and selling, accounting for inventory risk:

$$
r_t = S_t - q_t \, \gamma \, \sigma^2 (T - t)
$$

| Term | Effect |
|------|--------|
| \(S_t\) | Current mid anchor |
| \(-q_t \gamma \sigma^2 (T-t)\) | Inventory adjustment |

**Inventory skew interpretation:**

- **Long inventory** (\(q_t > 0\)): reservation price **below** mid → shift quotes down to attract sellers and reduce long exposure.
- **Short inventory** (\(q_t < 0\)): reservation price **above** mid → shift quotes up to attract buyers.
- **Magnitude** scales with \(\gamma\), \(\sigma^2\), and remaining time \((T-t)\).

### Optimal bid and ask quotes

Let \(\delta^*\) denote optimal half-spread offset. The classic AS result (symmetric around reservation price):

**Bid:**

$$
\delta^b = r_t - \frac{1}{\gamma} \ln\left(1 + \frac{\gamma}{k}\right) - \frac{q_t}{2}
$$

**Ask:**

$$
\delta^a = r_t + \frac{1}{\gamma} \ln\left(1 + \frac{\gamma}{k}\right) - \frac{q_t}{2}
$$

Equivalent compact form for **half-spread** \(s^*\) and **skew**:

$$
s^* = \frac{1}{\gamma k} + \frac{1}{2} \sqrt{\frac{\gamma \sigma^2}{2 k A} \left(1 + \frac{\gamma}{k}\right)^{1 + k/\gamma}}
$$

(Exact closed forms vary slightly by derivation; implementations should cite a single consistent source and verify against simulation.)

**Practical quoting:**

$$
\text{bid} = r_t - \delta^b, \qquad \text{ask} = r_t + \delta^a
$$

### Combined spread + skew diagram

```mermaid
flowchart LR
  subgraph Quotes["Optimal quotes at time t"]
    BID[Bid = r_t - delta_b]
    RES[Reservation r_t]
    ASK[Ask = r_t + delta_a]
    MID[Mid S_t]
  end

  MID --> RES
  RES --> BID
  RES --> ASK

  INV[Inventory q_t] -->|skew| RES
  VOL[sigma, T-t] -->|risk penalty| RES
  ARR[A, k arrival] -->|spread width| BID
  ARR -->|spread width| ASK
```

---

## Assumptions

1. **Continuous trading** on \([0, T]\) with no jumps in \(S_t\).
2. **Poisson arrivals** with exponential decay in distance — no queue priority modeling.
3. **Single asset, single maker** — no competition from other market makers (major simplification).
4. **No adverse selection** in baseline model — fills are not informed (extensions add Kyle-type terms).
5. **No fees, rebates, or latency** — maker–taker economics ignored.
6. **Unlimited capital** for inventory financing (no hard position limits).
7. **Fill at limit price** — no partial fill or price improvement modeling in baseline.

> **WARNING**  
> Each assumption is violated in production markets. AS is a **structural template**, not a plug-and-play quoter.

---

## Calibration

### Estimating \(A\) and \(k\)

From historical quote distance \(\delta_i\) and fill counts \(N_i\) over windows:

$$
\hat{\lambda}(\delta) \approx \frac{N_i}{\Delta t}
$$

Fit \(\ln \hat{\lambda}(\delta) = \ln A - k \delta\) by OLS on quote-distance buckets.

| Issue | Mitigation |
|-------|------------|
| Selection bias | Only quotes that were live when orders arrived |
| Competition | Other makers at same level reduce fills |
| Regime change | Rolling windows, separate open/close |

### Estimating \(\sigma\)

Realized volatility from mid-price returns over relevant horizon:

$$
\hat{\sigma}^2 = \frac{1}{N-1} \sum_{i=1}^{N} (\Delta S_i)^2 / \Delta t
$$

Use **microstructure noise-robust** estimators for high-frequency data ([`../03-market-data/tick-data.md`](03-market-data/tick-data)).

### Choosing \(\gamma\)

- **Theoretical:** infer from risk limits and inventory penalty.
- **Practical:** tune so simulated inventory variance matches historical desk tolerance.
- **Sensitivity:** higher \(\gamma\) → wider spreads, faster inventory mean reversion in quotes.

---

## Interpretation

### Reservation price as "fair value with inventory penalty"

If the market maker is long, they **value** the asset less at the margin because additional long exposure increases variance of terminal P&amp;L. Quotes shift to offload inventory — analogous to **Almgren–Chriss** urgency but in a quoting context ([`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)).

### Spread vs skew

| Component | Driven by | Effect |
|-----------|-----------|--------|
| **Half-spread** | \(A, k, \gamma, \sigma\) | Compensation for fills and risk |
| **Skew** | \(q_t, \gamma, \sigma^2(T-t)\) | Inventory mean reversion via quote shift |

A common diagnostic: decompose quoted spread changes into **volatility widening** vs **inventory skew** vs **arrival parameter drift**.

### Relationship to Kyle lambda

Kyle's \(\lambda\) ([`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)) measures **price impact of order flow**. AS baseline treats arrivals as **uninformed**. Extensions add **adverse selection** where fill probability correlates with post-fill drift — merging AS with Kyle/Glosten–Milgrom intuition ([`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom)).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Parameters:**

| Parameter | Value |
|-----------|-------|
| \(S_t\) | 100.00 |
| \(q_t\) | +500 shares (long) |
| \(\gamma\) | 0.01 |
| \(\sigma\) | 0.02 (per \(\sqrt{\text{hour}}\)) |
| \(T - t\) | 1 hour |
| \(A\) | 10 orders/min |
| \(k\) | 1.5 (per dollar) |

**Reservation price:**

$$
r_t = 100 - 500 \times 0.01 \times 0.02^2 \times 1 = 100 - 0.002 = 99.998
$$

(Numeric illustration; units must be consistent in implementation.)

**Interpretation:** Long 500 shares pushes reservation ~2 cents below mid (scale depends on unit normalization). Market maker lowers bid and ask to encourage selling.

> **Not** a live quote recommendation.

---

## Failure Modes

| Mode | Cause | Symptom |
|------|-------|---------|
| **Inventory blow-up** | \(\gamma\) too low, \(k\) too high | Unbounded \(q_t\), large drawdowns |
| **Over-tight spreads** | Overestimated \(A\), underestimated \(\sigma\) | Adverse selection losses dominate spread capture |
| **Stale \(\sigma\)** | Vol regime shift | Quotes too narrow in high-vol |
| **Competition blindness** | Single-maker assumption | No fills at posted levels |
| **Latency arbitrage** | Slow quote updates | Picked off on news |
| **Tick discretization** | Continuous \(\delta\) in discrete tick world | Sub-tick optimal quotes infeasible |
| **End-of-day cliff** | \((T-t) \to 0\) | Extreme skew as terminal penalty vanishes or jumps |

### Adverse selection failure (conceptual extension)

When fills predict short-horizon drift:

$$
\mathbb{E}[\Delta S_{t+\Delta} \mid \text{fill at bid}] < 0
$$

Spread capture is insufficient; need **wider quotes** or **flow toxicity filters** ([`order-book-mathematics.md`](order-book-mathematics)).

---

## Robber Baron Integration (PLANNED)

| Module | Role | Status |
|--------|------|--------|
| **MM simulator** | Simulate \(q_t\) paths under AS quotes vs historical LOB replay | **PLANNED** |
| **Feature: reservation skew** | \(r_t - S_t\) as inventory pressure signal | **PLANNED** |
| **Execution benchmark** | Compare aggressive AC execution vs passive AS quoting | **PLANNED** |
| **Risk: inventory VaR** | \(\sigma^2 q_t^2 (T-t)\) penalty term | **PLANNED** |
| **Calibration service** | Rolling \(A, k, \sigma, \gamma\) from tick data | **PLANNED** |

**Data requirements (Floppydisk — EXTERNAL):**

- Timestamped quotes and trades
- Own-order attribution (for fill-rate calibration)
- Session boundaries for \(T\)

**Links:**

- [`../14-backtesting/liquidity.md`](14-backtesting/liquidity)
- [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure)
- [`../03-market-data/tick-data.md`](03-market-data/tick-data)

---

## Validation (PLANNED)

1. **Simulation check:** Monte Carlo mid paths → verify HJB solution via finite-difference or known closed form.
2. **Historical replay:** Post AS quotes at historical mids; compare fill rates to \(\lambda(\delta)\) fit.
3. **Inventory distribution:** Simulated \(q_T\) vs risk limit.
4. **P&amp;L decomposition:** Spread capture vs inventory mark-to-market vs adverse selection residual.

---

## Related Links

| Topic | Document |
|-------|----------|
| Dealer inventory spread | [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model) |
| Spread decomposition | [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition) |
| LOB mechanics | [`order-book-mathematics.md`](order-book-mathematics) |
| Kyle lambda | [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda) |
| Optimal execution | [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss) |
| Hasbrouck measurement | [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure) |
| Section hub | [`README.md`](README) |

---

## References

- Avellaneda, M., & Stoikov, S. (2008). High-frequency trading in a limit order book. *Quantitative Finance*, 8(3), 217–224.
- Ho, T., & Stoll, H. R. (1981). Optimal dealer pricing under transactions and return uncertainty. *Journal of Financial Economics*, 9(1), 47–73.
- Guéant, O., Lehalle, C.-A., & Fernandez-Tapia, J. (2013). Dealing with the inventory risk. *Mathematics and Financial Economics*, 7(4), 477–507.
- Kyle, A. S. (1985). Continuous auctions and insider trading. *Econometrica*, 53(6), 1315–1335.
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| AS quote engine | **PLANNED** |
| HJB numerical solver | **PLANNED** |
| Live market making | **NOT IN SCOPE** |
