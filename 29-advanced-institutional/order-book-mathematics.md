# Order Book Mathematics

> **Attribution:** LOB microstructure literature (contiguous queue models, empirical HFT studies)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure), [`../03-market-data/tick-data.md`](03-market-data/tick-data), [`../03-market-data/order-flow.md`](03-market-data/order-flow), [`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making), [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)

---

## Purpose

**Order book mathematics** formalizes how **limit orders**, **market orders**, **queue priority**, **fees**, and **latency** interact to produce fills, prices, and observable microstructure statistics. This page is the **quantitative grammar** for Robber Baron's planned LOB replay and execution simulation — distinct from mid-price factor models.

> **CONCEPTUAL**  
> Full LOB state is **high-dimensional** and **path-dependent**. Closed-form fill probabilities are approximations; production systems use simulation or empirical models.

---

## Why It Matters

Backtests that assume **instant fills at mid** or **fixed spread** ignore:

1. **Queue position** — joining the back of a level vs improving the touch.
2. **Limit vs market** — price certainty vs fill certainty tradeoff.
3. **Maker–taker fees** — rebates and fees alter optimal order type.
4. **Latency** — information and orders arrive asynchronously.
5. **Partial fills** — large orders walk the book.

Understanding LOB math connects **Avellaneda–Stoikov quoting** ([`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making)) to **empirical spread decomposition** ([`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)) and **Almgren–Chriss execution** ([`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)).

---

## Notation

| Symbol | Meaning |
|--------|---------|
| \(L_t(p)\) | Aggregate limit order quantity at price level \(p\) at time \(t\) |
| \(V_t^{\text{bid}}(p), V_t^{\text{ask}}(p)\) | Volume at bid/ask level \(p\) |
| \(q_{\text{ahead}}\) | Queue volume ahead of our order at price \(p\) |
| \(q_{\text{ours}}\) | Our order size at price \(p\) |
| \(\Delta t\) | Latency delay (order submission to exchange) |
| \(f_m, f_t\) | Maker fee / taker fee (can be negative = rebate) |
| \(MO_t\) | Market order arrival rate |
| \(LO_t\) | Limit order arrival / cancellation rate |
| \(p_1, p_2, \ldots\) | Discrete price levels in tick grid |

---

## Order Book State

### Basic representation

At time \(t\), the LOB is a pair of sorted maps:

$$
\text{Book}_t = \left( \{ (p_i^{\text{bid}}, V_i^{\text{bid}}) \}_{i=1}^{N_b}, \ \{ (p_j^{\text{ask}}, V_j^{\text{ask}}) \}_{j=1}^{N_a} \right)
$$

**Mid-price:**

$$
M_t = \frac{A_t + B_t}{2} = \frac{p_1^{\text{ask}} + p_1^{\text{bid}}}{2}
$$

**Micro-price** (volume-weighted touch):

$$
P_t^{\text{micro}} = \frac{V_1^{\text{bid}} \cdot p_1^{\text{ask}} + V_1^{\text{ask}} \cdot p_1^{\text{bid}}}{V_1^{\text{bid}} + V_1^{\text{ask}}}
$$

Micro-price is a short-horizon **directional** estimator vs symmetric mid.

```mermaid
flowchart TB
  subgraph Book["Limit order book at time t"]
    ASK3[Ask level 3]
    ASK2[Ask level 2]
    ASK1[Ask level 1 - best ask A_t]
    MID[Mid M_t]
    BID1[Bid level 1 - best bid B_t]
    BID2[Bid level 2]
    BID3[Bid level 3]
  end

  MO[Market buy order] -->|walks book| ASK1
  ASK1 --> ASK2
  LO[Limit bid join] -->|queue at BID1| BID1
```

---

## Limit vs Market Orders

### Market order (aggressive)

Buy market order of size \(Q\) executes against ask side:

$$
\text{Cost} = \sum_{j=1}^{k} p_j^{\text{ask}} \cdot \min\left(Q - \sum_{i<j} q_i,\ q_j^{\text{ask}}\right)
$$

until \(Q\) filled or book exhausted.

**Average execution price:**

$$
\bar{p} = \frac{\text{Cost}}{Q}
$$

**Slippage vs mid:**

$$
\text{Slippage} = \bar{p} - M_t \quad \text{(buy)}
$$

Links to **effective spread** ([`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)) and **Kyle impact** ([`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)).

### Limit order (passive)

Join price \(p\) with size \(q_{\text{ours}}\). Fill requires **depletion of queue ahead**:

$$
q_{\text{ahead}} + q_{\text{ours}} \leq \text{ cumulative sell MO volume at } p
$$

**Fill probability** (stylized Poisson model):

$$
\mathbb{P}(\text{fill by } T) = 1 - \exp\left(-\int_0^T \lambda_{\text{fill}}(q_{\text{ahead}}(s), MO_s)\, ds\right)
$$

AS model ([`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making)) uses \(\lambda(\delta) = A e^{-k\delta}\) without explicit queue.

---

## Queue Position Mathematics

### Price–time priority (standard equity LOB)

Orders at price \(p\) execute **FIFO** within level. Position at join time \(\tau\):

$$
\text{rank}_\tau = q_{\text{ahead}}(\tau) = \sum_{\text{orders } o \text{ at } p,\, t_o < \tau} \text{size}(o)
$$

### Expected time to fill

Contiguous queue approximation (Moallemi & Yuan style intuition):

$$
\mathbb{E}[T_{\text{fill}}] \approx \frac{q_{\text{ahead}} + q_{\text{ours}} / 2}{\mu_p}
$$

where \(\mu_p\) is expected **aggressive volume arrival rate** at price \(p\).

| Factor | Effect on fill time |
|--------|---------------------|
| Larger \(q_{\text{ahead}}\) | Slower fill |
| Higher MO rate \(\mu_p\) | Faster fill |
| Cancellation ahead | Faster fill (hard to predict) |
| Improve touch (new \(p_1\)) | Reset queue, higher fill rate, more adverse selection |

### Queue position diagram

```mermaid
flowchart LR
  HEAD[Front of queue] --> AHEAD[q_ahead volume]
  AHEAD --> OURS[q_ours]
  OURS --> TAIL[Behind us]
  MOvol[Market sell volume] -->|depletes| AHEAD
  CANC[Cancellations ahead] -->|shortcuts| OURS
```

---

## Maker–Taker Economics

Many venues charge **taker fee** \(f_t > 0\) for aggressive orders and pay **maker rebate** \(f_m < 0\) for passive fills.

**Net P&amp;L of round-trip** (simplified):

$$
\Pi = (P_{\text{sell}} - P_{\text{buy}}) - |f_m| \cdot \mathbb{1}_{\text{maker buy}} - f_t \cdot \mathbb{1}_{\text{taker buy}} - \cdots
$$

**Optimal order type** balances:

- **Market:** certain fill, pay spread + taker fee, immediate impact.
- **Limit:** uncertain fill, earn rebate, adverse selection risk.

**Breakeven spread capture** (illustrative):

$$
s^* > \frac{|f_m| + f_t}{2} + \text{adverse selection allowance}
$$

Robber Baron **PLANNED** simulators must read fee schedules from venue metadata ([`../03-market-data/equities.md`](03-market-data/equities)).

---

## Latency

### Event ordering

Let \(\delta\) be strategy latency (ms). Observed book at decision time \(t\) may differ from book at arrival \(t + \delta\):

$$
\text{Book}_{t+\delta} = \mathcal{F}(\text{Book}_t, \text{events in } (t, t+\delta])
$$

**Stale quote risk:** AS reservation price computed on stale \(S_t\) → picked off on news.

**Latency arbitrage inequality** (conceptual):

$$
|\Delta M| > \text{tick size} \implies \text{fast traders update before slow quotes fill}
$$

Latency enters **multi-venue routing** ([`multi-venue-market-structure.md`](multi-venue-market-structure)).

---

## Book Depth and Impact

### Cumulative depth function

For buy side walking asks:

$$
D(p) = \sum_{p_j^{\text{ask}} \leq p} V_j^{\text{ask}}
$$

**Marginal impact** of size \(Q\):

$$
I(Q) = p^*(Q) - M_t
$$

where \(p^*(Q)\) is average fill price for size \(Q\).

Square-root impact law (empirical, **RESEARCH**):

$$
I(Q) \approx \sigma \left(\frac{Q}{V}\right)^\alpha, \quad \alpha \approx 0.5
$$

Compare to linear Kyle \(\lambda\) ([`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)) and Almgren–Chriss temporary impact ([`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)).

---

## VPIN (Volume-Synchronized Probability of Informed Trading)

### Definition (Easley, López de Prado, O'Hara 2012)

Partition volume into buckets of size \(V\). In bucket \(i\), classify buy volume \(V_i^B\) and sell volume \(V_i^S\). Then:

$$
\text{VPIN}_i = \frac{|V_i^B - V_i^S|}{V_i^B + V_i^S}
$$

Rolling average over \(n\) buckets:

$$
\text{VPIN} = \frac{1}{n} \sum_{i=1}^{n} \text{VPIN}_i
$$

**Interpretation (authors):** elevated VPIN → **toxic flow** / informed trading → liquidity providers withdraw.

### Controversy and limitations

> **IMPORTANT — READ BEFORE USING VPIN**

| Criticism | Detail |
|-----------|--------|
| **Classification dependence** | Bulk volume split uses trade sign algorithms; errors propagate |
| **Bucket size sensitivity** | \(V\) and \(n\) choices alter signals arbitrarily |
| **False positives** | One-sided flow ≠ informed trading (portfolio rebalancing, ETFs) |
| **Replication issues** | Andersen & Bondarenko (2014) and others challenge empirical value |
| **Lookahead in some implementations** | Improper bucketing introduces leakage |
| **Not a proven predictor** | Academic debate ongoing; **not** validated in Robber Baron |

**Robber Baron policy:** VPIN may be documented as **RESEARCH / EXPERIMENTAL** feature only. Do **not** label VPIN as IMPLEMENTED alpha without OOS validation. Prefer **Kyle lambda**, **realized spread**, and **Hasbrouck information share** ([`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure)) for production diagnostics.

```mermaid
flowchart TB
  VPIN[VPIN metric] --> TOX[Toxicity hypothesis]
  TOX --> WIDE[Widen quotes / withdraw]
  CRIT[Replication critiques] --> CAUTION[Use with skepticism]
  VPIN --> CRIT
  ALT[Kyle lambda / realized spread] --> PROD[Preferred production diagnostics]
```

---

## Assumptions

1. **Price–time priority** unless venue specifies pro-rata (futures) or other rules.
2. **Visible book** — hidden/iceberg orders unobserved.
3. **Tick grid** — prices on discrete lattice.
4. **No self-trade prevention** modeling in baseline (venue-specific).
5. **VPIN:** volume classification is meaningful (disputed).

---

## Calibration

| Object | Method | Data |
|--------|--------|------|
| \(\mu_p\) fill rate | Historical MO volume at level \(p\) | Full depth feed |
| Queue ahead | Timestamp of own order vs level volume | Order audit trail |
| Impact curve \(I(Q)\) | Regress slippage on \(Q\) | Trades + book snapshots |
| VPIN (if used) | Sensitivity grid over \(V, n\) | Trades — **RESEARCH ONLY** |
| Latency \(\delta\) | Measure RTT to venue | Infrastructure logs |

---

## Interpretation

| Observation | Likely LOB interpretation |
|-------------|---------------------------|
| Thin level-1, deep level-2 | Fake liquidity / spoofing risk |
| Improving touch frequently | Competitive MM, low queue value |
| Large MO walk | Temporary impact dominates |
| Limit at touch, no fill | Underestimated \(q_{\text{ahead}}\) or cancellations |
| High VPIN + stable spreads | VPIN may be misfiring — verify with realized spread |

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Book snapshot:**

| Ask | Size |
|-----|------|
| 100.02 | 300 |
| 100.01 | 200 |
| **100.00** | **500** |

Best bid **99.99**, size 400. Mid \(M = 99.995\).

**Market buy \(Q = 600\):**

- 500 @ 100.00 = 50,000
- 100 @ 100.01 = 10,001
- Total cost = 60,001 → \(\bar{p} = 100.0017\)

**Slippage:** \(\bar{p} - M \approx 0.0067\)

**Limit buy 100 @ 99.99** with \(q_{\text{ahead}} = 400\): requires 500 shares of sell MO at 99.99 before full fill.

---

## Failure Modes

| Mode | Cause |
|------|-------|
| **Phantom liquidity** | Iceberg / hidden size |
| **Queue mis-estimation** | No L3 data |
| **Latency pick-off** | Slow quote update |
| **Fee model error** | Tiered rebates |
| **VPIN false alarm** | ETF creation flow |
| **Cross-venue arbitrage** | Single-book model misses NBBO |

---

## Robber Baron Integration (PLANNED)

| Module | Role | Status |
|--------|------|--------|
| **LOB replay engine** | Event-driven book reconstruction | **PLANNED** |
| **Fill simulator** | Queue + MO stochastic model | **PLANNED** |
| **Order type optimizer** | Limit vs market given fees + urgency | **PLANNED** |
| **VPIN experimental** | Research flag only, not production alpha | **RESEARCH** |
| **Micro-price features** | Short-horizon direction signal | **PLANNED** |

**Data (Floppydisk — EXTERNAL):**

- MBO/MBP feeds (venue-dependent)
- Trade and quote timestamps (nanosecond where available)
- Fee schedules

---

## Related Links

| Topic | Document |
|-------|----------|
| AS market making | [`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making) |
| Spread decomposition | [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition) |
| Multi-venue | [`multi-venue-market-structure.md`](multi-venue-market-structure) |
| Tick data | [`../03-market-data/tick-data.md`](03-market-data/tick-data) |
| Order flow | [`../03-market-data/order-flow.md`](03-market-data/order-flow) |
| Kyle lambda | [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda) |
| Almgren–Chriss | [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss) |
| Section hub | [`README.md`](README) |

---

## References

- Cont, R., Stoikov, S., & Talreja, R. (2010). A stochastic model for order book dynamics. *Operations Research*.
- Moallemi, C. C., & Yuan, K. (2016). A model for queue position valuation in a limit order book. *Quantitative Finance*.
- Easley, D., López de Prado, M., & O'Hara, M. (2012). Flow toxicity and liquidity in a high-frequency world. *Review of Financial Studies*.
- Andersen, T. G., & Bondarenko, O. (2014). VPIN and the flash crash. *Journal of Financial Markets*.
- Harris, L. (2003). *Trading and Exchanges*. Oxford University Press.
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| LOB replay | **PLANNED** |
| VPIN feature | **RESEARCH / EXPERIMENTAL** |
