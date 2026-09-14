# Index Reconstitution and Rebalance Arbitrage

> **Attribution:** Index methodology literature, empirical event studies  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`etf-primary-secondary-markets.md`](etf-primary-secondary-markets), [`multi-venue-market-structure.md`](multi-venue-market-structure), [`../03-market-data/equities.md`](03-market-data/equities), [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)

---

## Purpose

**Index reconstitution** — scheduled rebalances, additions, deletions, and weight changes — generates **predictable mechanical flows** from index-tracking funds and ETFs. This page documents inclusion/exclusion effects, **rebalance flow mathematics**, anticipation trading, and why "index arb" is **not** free money — for Robber Baron's **planned** event calendar and liquidity simulation.

> **CONCEPTUAL / NOT INVESTMENT ADVICE**  
> Index rules change. Flow estimates are **uncertain**. Examples are **ILLUSTRATIVE**.

---

## Why It Matters

Index events cause:

1. **Abnormal volume** on affected names.
2. **Temporary price pressure** (additions ↑, deletions ↓ on average in many studies).
3. **ETF creation/redemption** bursts ([`etf-primary-secondary-markets.md`](etf-primary-secondary-markets)).
4. **Cross-venue routing** complexity ([`multi-venue-market-structure.md`](multi-venue-market-structure)).
5. **False alpha** if backtests **front-run** known dates without capacity/cost modeling.

Robber Baron needs an **event-aware** research layer — not a claim of profitable front-running.

---

## Notation

| Symbol | Meaning |
|--------|---------|
| \(\mathcal{I}_t\) | Index portfolio weights |
| \(\Delta w_{j,t}\) | Weight change for name \(j\) at rebalance |
| \(AUM_{\text{index}}\) | Assets tracking index (passive + closet) |
| \(F_{j,t}\) | Implied flow in name \(j\) from rebalance |
| \(P_{j,t}\) | Price of name \(j\) |
| \(\tau_{\text{announce}}\) | Announcement date |
| \(\tau_{\text{effective}}\) | Effective / rebalance date |
| \(\beta_j^{\text{inclusion}}\) | Inclusion effect (empirical) |
| \(CAP_j\) | Capacity constraint on name \(j\) |

---

## Index Event Types

| Event | Description | Flow direction |
|-------|-------------|----------------|
| **Addition** | New name enters index | Forced **buy** by trackers |
| **Deletion** | Name removed | Forced **sell** |
| **Float / weight change** | Same membership, new weight | Buy or sell |
| **Reconstitution** | Periodic full rebalance (e.g., Russell) | Many names simultaneously |
| **Corporate action** | Spinoff, merger adjustment | Special rules |

```mermaid
flowchart LR
  ANN[Announcement tau_announce] --> ANT[Anticipation trading]
  ANT --> PRE[Pre-effective price drift]
  PRE --> EFF[Effective date tau_effective]
  EFF --> MECH[Mechanical tracker flows]
  MECH --> POST[Post-event mean reversion?]
```

---

## Rebalance Flow Mathematics

### Implied dollar flow (illustrative)

For index tracker with total AUM \(A\) tracking weights \(\mathcal{I}\):

$$
F_{j,t}^{\$} = A \cdot \Delta w_{j,t}
$$

Share flow:

$$
F_{j,t}^{\text{shares}} = \frac{F_{j,t}^{\$}}{P_{j,t}}
$$

**Summing over trackers:**

$$
F_{j,t}^{\text{total}} = \sum_{k} A_k \cdot \Delta w_{j,t}^{(k)}
$$

where \(A_k\) includes ETFs, mutual funds, mandates — **partially unobserved**.

### ETF-specific flow

For ETF with AUM \(A^{\text{ETF}}\) on index \(\mathcal{I}\):

$$
F_{j}^{\text{ETF}} = A^{\text{ETF}} \cdot \Delta w_j
$$

May manifest as **secondary trading** and/or **creation/redemption** ([`etf-primary-secondary-markets.md`](etf-primary-secondary-markets)).

### Market impact linkage

Temporary impact from Almgren–Chriss ([`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)):

$$
\Delta P_j^{\text{temp}} = \eta \cdot \frac{F_j^{\text{total}}}{ADV_j}
$$

Permanent component linked to Kyle \(\lambda\) ([`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)) if flow reveals information — usually **low** for pure mechanical trades.

---

## Inclusion and Exclusion Effects

### Empirical regularity (literature summary — not guaranteed)

| Event | Typical short-run pattern | Caveats |
|-------|---------------------------|---------|
| Addition | Price ↑ pre-effective | Anticipation, crowding |
| Deletion | Price ↓ pre-effective | Tax/liquidity exceptions |
| Post-effective | Partial reversal possible | Not universal |

**Inclusion effect (conceptual):**

$$
\mathbb{E}[R_{j, \tau_{\text{announce}} \to \tau_{\text{effective}}}] = \beta_j^{\text{inclusion}} + \varepsilon
$$

\(\beta_j^{\text{inclusion}}\) **varies** by index, size, liquidity, and era.

### Anticipation trading

If announcement at \(\tau_{\text{announce}}\) with effective \(\tau_{\text{effective}}\):

- **Front-runners** buy additions before effective date.
- **Price impact** may occur **before** mechanical flow.
- **Edge for late entrants** often **zero or negative** after costs.

```mermaid
flowchart TB
  subgraph Timeline["Reconstitution timeline"]
    T1[Announcement] --> T2[Anticipation period]
    T2 --> T3[Effective close]
    T3 --> T4[Settlement]
  end

  T2 --> FP[Front-runners]
  T3 --> IDX[Index trackers]
  FP --> PRICE[Price pressure]
  IDX --> PRICE
```

---

## Assumptions

1. **Known index methodology** — public rules (S&P, Russell, MSCI, etc.).
2. **Tracker AUM estimates** — noisy.
3. **Full replication** — some funds sample or optimize.
4. **No market closure** on effective date.
5. **Capacity** — unlimited in theory; **finite** in practice.

---

## Calibration

| Input | Source | Uncertainty |
|-------|--------|-------------|
| Announcement list | Index provider | Low |
| \(\Delta w_j\) | Methodology calc | Medium |
| \(A_k\) | 13F, fund data, ETF AUM | High |
| \(ADV_j\) | Market data | Low |
| Historical \(\beta^{\text{inclusion}}\) | Event study | Regime-dependent |

### Flow confidence score (PLANNED concept)

$$
\text{Confidence} = f\left(\text{AUM data quality},\ \text{methodology clarity},\ \text{name liquidity}\right)
$$

Down-weight signals when Confidence low.

---

## Interpretation

| Scenario | Interpretation |
|----------|----------------|
| Large addition, small cap | High \(\beta\), low capacity |
| Known addition months early | Anticipation already in price |
| ETF-only rebalance | Creation/redemption vs secondary |
| Simultaneous macro shock | Index effect confounded |

### Hasbrouck / microstructure

Rebalance day **order flow** may dominate **information share** on affected names ([`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure)) — distinguish **mechanical** vs **informative** flow via [`../03-market-data/order-flow.md`](03-market-data/order-flow).

### Spread effects

Quoted spreads may **widen** pre-event ([`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)) — dealers manage inventory risk ([`ho-stoll-dealer-model.md`](ho-stoll-dealer-model)).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Russell-style reconstitution (single name):**

| Field | Value |
|-------|-------|
| Name | SYNTH |
| \(\Delta w\) | +0.05% of index |
| Index tracker AUM | \$500B (illustrative) |
| Implied flow | \(0.0005 \times 500B = \$250M\) |
| \(ADV\) | \$50M |
| Flow / ADV | **5× daily volume** |

**Impact sketch (Almgren–Chriss style, illustrative \(\eta\)):**

$$
\Delta P^{\text{temp}} \approx \eta \cdot 5 = 5\eta \ \text{(in ADV units)}
$$

If anticipation moved price **+8%** pre-effective, mechanical flow may **not** add marginal alpha for new entrants.

> **ILLUSTRATIVE** — not a trading recommendation.

---

## Failure Modes

| Mode | Cause |
|------|-------|
| **Overestimated AUM** | Double-counting trackers |
| **Anticipation ignored** | Backtest buys at announcement |
| **Capacity ignored** | Unrealistic fill at pre-event prices |
| **Wrong effective date** | Methodology nuance |
| **Partial replication** | Actual flow < estimated |
| **Regulatory change** | Index rule updates |
| **Crowded trade** | Many funds anticipate same event |

---

## Robber Baron Integration (PLANNED)

| Module | Role | Status |
|--------|------|--------|
| **Index event calendar** | \(\tau_{\text{announce}}, \tau_{\text{effective}}\) | **PLANNED** |
| **Flow estimator** | \(F_j^{\text{total}}\) with confidence | **PLANNED** |
| **Impact overlay** | Almgren–Chriss on event days | **PLANNED** |
| **Research flags** | "Mechanical flow day" on affected names | **PLANNED** |
| **ETF linkage** | Creation prediction on rebalance | **PLANNED** |

**Data (Floppydisk — EXTERNAL):**

- Index announcements and weights
- ETF AUM, constituent files
- Equity ADV, spreads

**Links:**

- [`../03-market-data/corporate-actions.md`](03-market-data/corporate-actions)
- [`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness)

---

## Related Links

| Topic | Document |
|-------|----------|
| ETF markets | [`etf-primary-secondary-markets.md`](etf-primary-secondary-markets) |
| Multi-venue | [`multi-venue-market-structure.md`](multi-venue-market-structure) |
| Almgren–Chriss | [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss) |
| Kyle lambda | [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda) |
| Order flow | [`../03-market-data/order-flow.md`](03-market-data/order-flow) |
| Equities | [`../03-market-data/equities.md`](03-market-data/equities) |
| Section hub | [`README.md`](README) |

---

## References

- Shleifer, A. (1986). Do demand curves for stocks slope down? *Journal of Finance*.
- Harris, L., & Gurel, E. (1986). Price and volume effects associated with changes in the S&P 500 list. *Journal of Financial Economics*.
- Chen, H., Noronha, G., & Singal, V. (2004). The price response to S&P 500 index additions and deletions. *Review of Financial Studies*.
- FTSE Russell reconstitution methodology (index provider documentation).
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Index event calendar | **PLANNED** |
| Flow estimation | **PLANNED** |
