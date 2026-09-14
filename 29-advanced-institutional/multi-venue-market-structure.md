# Multi-Venue Market Structure

> **Attribution:** Market structure regulation and microstructure literature  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure), [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure), [`order-book-mathematics.md`](order-book-mathematics), [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)

---

## Purpose

Modern equity and FX markets **fragment** liquidity across **lit exchanges**, **dark pools**, **systematic internalizers**, **RFQ platforms**, and **auctions**. This page documents venue types, **fragmentation economics**, **best execution** concepts, and routing implications for Robber Baron's **planned** execution simulator — without claiming any specific broker's routing logic.

> **CONCEPTUAL / NOT INVESTMENT ADVICE**  
> Venue rules differ by jurisdiction (US Reg NMS, EU MiFID II, etc.). Examples are **ILLUSTRATIVE**.

---

## Why It Matters

Single-venue backtests misstate:

1. **Fill prices** — NBBO ≠ your fill venue.
2. **Price discovery** — information on venue A, your data from venue B ([`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure)).
3. **Hidden liquidity** — dark fills invisible in lit book ([`order-book-mathematics.md`](order-book-mathematics)).
4. **Latency** — geographic and co-location effects.
5. **Regulatory constraints** — order protection, tick sizes, reference prices.

Institutional **TCA** and **best execution** reviews depend on multi-venue literacy. Robber Baron **PLANNED** routers must model venue choice honestly.

---

## Notation

| Symbol | Meaning |
|--------|---------|
| \(v \in \mathcal{V}\) | Venue index |
| \(P_t^{(v)}\) | Last/mid price on venue \(v\) |
| \(M_t\) | National best bid/offer (NBBO) mid |
| \(S_t^{(v)}\) | Quoted spread on venue \(v\) |
| \(f^{(v)}\) | Fee/rebate schedule on venue \(v\) |
| \(\delta^{(v)}\) | Latency to venue \(v\) |
| \(Q_t\) | Order size |
| \(H_t\) | Hidden liquidity available (unobserved) |
| \(R_t\) | Reference price for trade reporting |

---

## Venue Taxonomy

```mermaid
flowchart TB
  subgraph Lit["Lit markets"]
    EX[Registered exchanges]
    ECN[ECNs / MTFs]
  end

  subgraph Dark["Dark / hidden"]
    DP[Dark pools]
    SI[Systematic internalizers]
    PB[Broker internalization]
  end

  subgraph Other["Other mechanisms"]
    RFQ[RFQ platforms]
    AUC[Opening/closing auctions]
    OTC[OTC / voice]
  end

  ORDER[Institutional order] --> ROUTER[Smart order router]
  ROUTER --> Lit
  ROUTER --> Dark
  ROUTER --> Other
```

### Lit exchanges

- **Central limit order book (CLOB)** visible to all.
- **Price–time priority** ([`order-book-mathematics.md`](order-book-mathematics)).
- **Transparent** depth — subject to tick size, minimum quote life (venue-specific).

### Dark pools / hidden liquidity

- **Non-displayed** interest; match internally or cross mid.
- **Reduced information leakage** for large orders.
- **Adverse selection** risk for resting hidden liquidity ([`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)).

### Systematic internalizers

- Broker matches client flow internally (market making).
- Regulated under MiFID II (EU) with transparency requirements.
- Economics linked to **maker–taker** and **payment for order flow** debates.

### RFQ platforms

- **Request-for-quote** for size (common in **fixed income**, growing in equity blocks).
- See [`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity).

### Auctions

- **Opening / closing** auctions aggregate interest at single clearing price.
- **Volatility** often elevated; **price discovery** concentrated.

---

## Fragmentation

### Definition

**Fragmentation:** same instrument trades on multiple venues with **non-identical** prices and liquidity at time \(t\):

$$
P_t^{(v_1)} \neq P_t^{(v_2)} \quad \text{(possible, within tick)}
$$

### NBBO aggregation (US equities concept)

**National Best Bid and Offer** across registered venues:

$$
B_t = \max_v b_t^{(v)}, \quad A_t = \min_v a_t^{(v)}
$$

**Mid:**

$$
M_t = \frac{A_t + B_t}{2}
$$

Trade-through rules (Reg NMS) require **price protection** against ignoring NBBO — with exceptions (dark, certain order types).

### Fragmentation metrics (illustrative)

**Herfindahl index on volume shares:**

$$
HHI = \sum_{v \in \mathcal{V}} \left(\frac{V^{(v)}}{\sum_{u} V^{(u)}}\right)^2
$$

- Low HHI → high fragmentation.
- High HHI → concentrated liquidity.

**Effective number of venues:**

$$
N_{\text{eff}} = \frac{1}{HHI}
$$

---

## Best Execution (Conceptual)

**Best execution** is a **process obligation**, not "always get NBBO."

### Factors in best-ex review

| Factor | Detail |
|--------|--------|
| **Price** | vs NBBO, vs arrival mid |
| **Speed / fill rate** | Urgency from Almgren–Chriss ([`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)) |
| **Size / impact** | Walking book vs dark |
| **Fees / rebates** | Net all-in cost |
| **Information leakage** | Signaling large intent |
| **Reliability** | Venue uptime, reject rates |
| **Regulatory** | Order protection, reporting |

### Implementation shortfall decomposition

$$
IS = \underbrace{(P_{\text{exec}} - P_{\text{arrival}})}_{\text{execution}} + \underbrace{(P_{\text{arrival}} - P_{\text{decision}})}_{\text{delay}} + \cdots
$$

Links to **effective spread** ([`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)).

```mermaid
flowchart LR
  DEC[Decision price] --> ARR[Arrival price]
  ARR --> EXEC[Execution price]
  EXEC --> CLOSE[Close / benchmark]
  DEC -->|delay cost| ARR
  ARR -->|spread + impact| EXEC
```

---

## Routing Logic (PLANNED — Conceptual)

Robber Baron **does not** implement a live SOR. Planned **simulation** may use:

### Venue score function (illustrative)

$$
\text{Score}^{(v)} = -\alpha_1 \cdot \hat{s}^{(v)} - \alpha_2 \cdot \hat{I}^{(v)}(Q) + \alpha_3 \cdot f^{(v)} - \alpha_4 \cdot \delta^{(v)} + \alpha_5 \cdot \hat{P}(\text{fill}^{(v)})
$$

Choose venue maximizing Score subject to **constraints** (Reg NMS, min fill, dark caps).

### Lit vs dark tradeoff

| Route | Pros | Cons |
|-------|------|------|
| **Lit at touch** | Certain, transparent | Leakage, spread |
| **Lit deep** | Price improvement | Queue risk ([`order-book-mathematics.md`](order-book-mathematics)) |
| **Dark mid** | Hidden | Uncertain fill, adverse selection |
| **Sweep NBBO** | Speed | Multi-venue fees, impact |

---

## Price Discovery Across Venues

### Hasbrouck information share

From [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure):

$$
\Pi^{(v)} = \text{information share of venue } v
$$

High \(\Pi^{(\text{primary})}\) → prices on primary exchange **lead** discovery.

### Kyle lambda by venue

$$
\Delta P_t^{(v)} = \lambda^{(v)} \cdot x_t^{(v)} + \varepsilon_t
$$

Fragmentation may **lower** per-venue \(\lambda^{(v)}\) but **aggregate** impact remains ([`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)).

---

## Latency and Geography

**Latency** \(\delta^{(v)}\) affects:

- **Stale quotes** when routing to slow venue.
- **Arbitrage bounds** between venues:

$$
|P_t^{(v_1)} - P_t^{(v_2)}| \lesssim \text{tick} + \text{fees} + \text{latency cost}
$$

Co-location reduces \(\delta^{(v)}\) for HFT; institutional routers face **milliseconds to seconds**.

---

## Assumptions

1. **Regulatory framework** specified per simulation (US vs EU).
2. **Fee schedules** static within backtest window.
3. **Hidden liquidity** unobserved unless modeled stochastically.
4. **No exchange outages** unless stress scenario.
5. **Instrument fungible** across venues (same ISIN/ticker).

---

## Calibration

| Parameter | Data | Method |
|-----------|------|--------|
| Venue volume shares | SIP, venue feeds | HHI |
| Per-venue spread | Quote data | Time-weighted average |
| Fill rate dark vs lit | Broker TCA (if available) | Empirical |
| Latency | Infrastructure measurement | RTT histogram |
| Information share | Multi-venue quotes/trades | Hasbrouck VAR |

---

## Interpretation

| Pattern | Reading |
|---------|---------|
| High lit fragmentation + tight NBBO | Competitive MM ecosystem |
| Dark volume rising | Institutional block demand |
| Venue price dislocation | Latency arb or halts |
| Closing auction spike | Discovery + index reconstitution ([`index-reconstitution-arbitrage.md`](index-reconstitution-arbitrage)) |
| ETF vs single-stock venues | Creation arb crosses venues ([`etf-primary-secondary-markets.md`](etf-primary-secondary-markets)) |

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Buy 100,000 shares — venue snapshot:**

| Venue | Bid | Ask | Size ask | Fee |
|-------|-----|-----|----------|-----|
| A (lit) | 50.00 | 50.01 | 30,000 | taker 0.30 bps |
| B (lit) | 49.99 | 50.00 | 50,000 | taker 0.20 bps |
| C (dark) | mid peg | hidden | unknown | 0.10 bps |

**NBBO:** 50.00 / 50.01 (venue A ask, B bid at 49.99 — NBBO bid 49.99, ask 50.00 if B ask registered)

**Sweep lit:** 30k @ 50.01 (A) + 50k @ 50.00 (B) + 20k @ next level — **average price** vs arrival mid drives IS.

**Dark attempt:** Uncertain fill; if filled at 50.005 mid, may beat lit — **if** no post-fill drift (adverse selection).

---

## Failure Modes

| Mode | Cause |
|------|-------|
| **NBBO-only backtest** | Ignores venue depth |
| **Infinite dark fill** | Unrealistic |
| **Wrong fee tier** | Mis-stated net cost |
| **Single-venue discovery** | Miss lead-lag |
| **Ignore auctions** | Open/close mispriced |
| **Regulatory blind spot** | Trade-through violations in sim |
| **Lookahead on SIP** | Future NBBO in signal |

---

## Robber Baron Integration (PLANNED)

| Module | Role | Status |
|--------|------|--------|
| **Multi-venue LOB replay** | Per-venue books + NBBO | **PLANNED** |
| **SOR simulator** | Score-based routing | **PLANNED** |
| **TCA dashboard** | IS vs benchmarks | **PLANNED** |
| **Information share** | Hasbrouck across venues | **PLANNED** |
| **Event routing** | Auction / rebalance days | **PLANNED** |

**Data (Floppydisk — EXTERNAL):**

- SIP / consolidated feed
- Per-venue depth (where licensed)
- Venue fee schedules
- Trade reporting with venue ID

**Links:**

- [`../03-market-data/tick-data.md`](03-market-data/tick-data)
- [`../03-market-data/equities.md`](03-market-data/equities)
- [`../14-backtesting/liquidity.md`](14-backtesting/liquidity)
- [`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness)

---

## Related Links

| Topic | Document |
|-------|----------|
| Order book math | [`order-book-mathematics.md`](order-book-mathematics) |
| Spread decomposition | [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition) |
| Hasbrouck | [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure) |
| Kyle lambda | [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda) |
| Almgren–Chriss | [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss) |
| Market microstructure | [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure) |
| Index events | [`index-reconstitution-arbitrage.md`](index-reconstitution-arbitrage) |
| ETF markets | [`etf-primary-secondary-markets.md`](etf-primary-secondary-markets) |
| Section hub | [`README.md`](README) |

---

## References

- Harris, L. (2003). *Trading and Exchanges*. Oxford University Press.
- O'Hara, M. (2015). High frequency market microstructure. *Journal of Financial Economics*.
- Hasbrouck, J. (1995). One security, many markets. *Review of Financial Studies*.
- SEC Reg NMS (US); ESMA MiFID II RTS 28 (EU) — regulatory references.
- Menkveld, A. J. (2013). High frequency trading and the new market makers. *Journal of Financial Markets*.
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Multi-venue simulator | **PLANNED** |
| SOR research module | **PLANNED** |
