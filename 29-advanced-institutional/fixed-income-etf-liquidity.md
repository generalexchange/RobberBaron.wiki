# Fixed-Income ETF Liquidity

> **Attribution:** Bond market microstructure and ETF liquidity transformation literature  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`etf-primary-secondary-markets.md`](etf-primary-secondary-markets), [`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value), [`../03-market-data/fixed-income.md`](03-market-data/fixed-income), [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model)

---

## Purpose

**Fixed-income ETFs** provide exchange-traded liquidity on baskets of **predominantly OTC bonds** — a **liquidity transformation** that differs fundamentally from equity ETFs. This page documents bond ETF mechanics, **RFQ (request-for-quote)** dealer markets, **dealer inventory** constraints, and failure modes during stress — for Robber Baron's **planned** FI fair-value and execution modules.

> **CONCEPTUAL / NOT INVESTMENT ADVICE**  
> Bond liquidity varies by issuer, rating, issue size, and regime. Examples are **ILLUSTRATIVE**.

---

## Why It Matters

Researchers often treat bond ETFs like equity ETFs. Critical differences:

1. **Underlying trades OTC** — no central LOB for most bonds.
2. **TRACE reporting lag** — prices stale vs ETF ([`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value)).
3. **Dealer inventory** binds arbitrage ([`ho-stoll-dealer-model.md`](ho-stoll-dealer-model)).
4. **Creation/redemption** may use **cash-only** or **custom baskets** in stress.
5. **Liquidity illusion** — tight ETF spread ≠ cheap underlying exit.

Mis-modeling FI ETF liquidity produces **catastrophic backtest optimism** for strategies sized on ETF volume alone.

---

## Notation

| Symbol | Meaning |
|--------|---------|
| \(P_t^{\text{ETF}}\) | Bond ETF market price |
| \(\text{NAV}_t, \text{iNAV}_t\) | Fund values ([`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value)) |
| \(S_{j,t}^{\text{bond}}\) | Mark on bond \(j\) |
| \(\text{RFQ}_j\) | Request-for-quote process for bond \(j\) |
| \(s_j^{\text{bid-offer}}\) | Dealer quoted spread on bond |
| \(q_j^{\text{dealer}}\) | Dealer inventory in bond \(j\) |
| \(\Delta_t\) | ETF premium \((P - \text{NAV})/\text{NAV}\) |
| \(\lambda_j\) | Kyle-style impact on bond \(j\) (conceptual) |

---

## Liquidity Transformation

### Two-layer liquidity

```mermaid
flowchart TB
  subgraph Layer1["Layer 1: ETF Secondary (Exchange)"]
    INV[Investors] --> ETFLOB[ETF limit order book]
    MM[ETF market makers] --> ETFLOB
  end

  subgraph Layer2["Layer 2: Bond OTC (Dealer-RFQ)"]
    AP[Authorized Participant] --> RFQ[RFQ to dealers]
    RFQ --> INV2[Dealer inventory]
    INV2 --> BONDS[Individual bonds]
  end

  ETFLOB -->|premium/discount| AP
  AP --> Layer2
  BONDS -->|marks| NAV[iNAV / NAV]
  NAV --> ETFLOB
```

**Transformation:** Many investors trade **one ETF ticker**; APs and dealers absorb ** thousands of illiquid CUSIPs** behind the fund.

| Layer | Typical liquidity | Price discovery |
|-------|-------------------|-----------------|
| ETF | High during RTH | Continuous on exchange |
| Bonds | Lumpy, RFQ-driven | Sporadic TRACE prints |

---

## RFQ Market Mechanics

### Request-for-quote workflow

1. Buyer/seller requests quotes from **N dealers** (competitive RFQ).
2. Dealers respond with **bid/ask** conditioned on **size** and **inventory**.
3. Trade executes ** bilaterally** — not on central book.

**Effective spread** on bond \(j\) for size \(Q\):

$$
ES_j(Q) = 2 \cdot \frac{P_{\text{exec}} - P_{\text{mid}}^{\text{FV}}}{P_{\text{mid}}^{\text{FV}}}
$$

where \(P_{\text{mid}}^{\text{FV}}\) may be **model fair value**, not observed mid ([`../03-market-data/fixed-income.md`](03-market-data/fixed-income)).

### Size-dependent liquidity

$$
s_j(Q) = s_j^0 + \beta_j \cdot \log(Q)
$$

Large creation baskets require **large RFQ sizes** → nonlinear costs.

Links: [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition), [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda).

---

## Dealer Inventory

### Ho–Stoll / inventory economics

Dealers warehouse bonds with **balance sheet cost** (capital, funding, risk limits). From [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model):

- **Long inventory** in falling market → widen bid, narrow ask willingness.
- **Short inventory** → opposite.

**Aggregate dealer capacity** constrains AP creation/redemption ([`etf-primary-secondary-markets.md`](etf-primary-secondary-markets)):

$$
\text{Creation feasible} \iff \text{AP can assemble basket within } s_j(Q) \text{ and dealer risk limits}
$$

### Inventory stress feedback

```mermaid
flowchart LR
  SHOCK[Macro shock] --> INV[Dealer inventory loss]
  INV --> WIDE[Wider bond spreads]
  WIDE --> NAVlag[iNAV uncertainty rises]
  NAVlag --> PREM[ETF premium volatility]
  PREM --> REDEM[Redemption pressure]
  REDEM --> INV
```

During **March 2020**-style events (documented in regulatory literature), FI ETF premiums/discounts widened dramatically — illustrating **non-riskless** arbitrage.

---

## NAV / iNAV Challenges (Fixed Income)

From [`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value):

$$
\text{iNAV}_t = \frac{\sum_j w_j \cdot S_{j,t}^{\text{mark}} + C_t}{N_t}
$$

**Bond mark sources:**

| Source | Freshness | Bias |
|--------|-----------|------|
| TRACE last sale | Minutes to hours lag | Stale in fast markets |
| Dealer eval | Model + desk input | Smoothed |
| Matrix pricing | Vendor model | Cross-section error |

**Market-hours mismatch:**

- ETF: US equity session (typically).
- Bonds: OTC continues but **liquidity concentrates** in overlapping windows.

---

## Creation / Redemption in FI Context

### In-kind vs cash creation

| Mode | When used | AP risk |
|------|-----------|---------|
| **In-kind** | Normal | Basket acquisition via RFQ |
| **Cash creation** | Illiquid names | Fund buys bonds — AP delivers cash |
| **Custom basket** | Stress, hard-to-source | Non-standard — tracking risk |

**Premium arbitrage NOT riskless:**

$$
\Pi_{\text{create}} = B \cdot P^{\text{ETF}} - \sum_j q_j S_j^{\text{RFQ}} - c - \text{inventory risk}
$$

RFQ slippage on **illiquid tail bonds** can exceed ETF premium.

---

## Assumptions

1. **TRACE coverage** for US corporate/muni — not universal globally.
2. **AP ecosystem** active — may withdraw in crisis.
3. **Fund prospectus rules** static — gates possible.
4. **No forced liquidation** in model unless stress scenario specified.
5. **Regulatory environment** as documented — subject to change.

---

## Calibration

| Metric | Estimation | Use |
|--------|------------|-----|
| ETF \(\Delta_t\) vol | Rolling std of premium | Stress flag |
| Bond RFQ spread | Vendor/dealer data if available | Creation cost |
| TRACE staleness | \(t - \tau_{\text{last}}\) per CUSIP | iNAV quality |
| ETF vs NAV lead-lag | VAR / Hasbrouck ([`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure)) | Discovery |
| Impact vs size | Regress bond price move on RFQ size | Kyle proxy |

---

## Interpretation

| Observation | Reading |
|-------------|---------|
| Tight ETF spread + wide TRACE dispersion | Liquidity transformation active |
| Persistent discount | Redemption / dealer capacity stress |
| iNAV flat, ETF moves | Stale bond marks |
| Creation surge | Demand pressure; watch RFQ costs |
| Single bond RFQ fail | Tail risk in basket |

### Almgren–Chriss on ETF vs underlying

Large ETF exit may be **cheaper** than proportional bond RFQ ([`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)) — but **crowding** in ETF raises temporary impact on secondary tape.

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Investment-grade bond ETF:**

| Field | Value |
|-------|-------|
| \(P^{\text{ETF}}\) | 98.50 |
| \(\text{iNAV}\) | 99.00 (stale marks) |
| \(\Delta\) | \(-0.50\%\) (discount) |
| Creation unit | \$50M notional basket |
| Avg RFQ spread | 15 bps (normal), 45 bps (stress scenario) |

**Redemption arb (illustrative):**

- Buy ETF at 98.50 → redeem → receive bonds
- Sell bonds via RFQ at **fair mid minus half spread**
- If true fair iNAV = 98.80 but published iNAV = 99.00, **economic discount smaller than observed**

**Stress scenario:** RFQ at 45 bps + dealer **no-quote** on 5% of basket → arb **negative**.

---

## Failure Modes

| Mode | Cause |
|------|-------|
| **Liquidity mirage** | Strategy assumes bond exit at ETF liquidity |
| **Stale iNAV arb** | False signals |
| **Dealer pull-back** | No RFQ responses |
| **Creation halt** | Fund gate |
| **Tail bond concentration** | Single illiquid CUSIP blocks basket |
| **Rate shock** | Duration × spread widening nonlinear |

---

## Robber Baron Integration (PLANNED)

| Module | Role | Status |
|--------|------|--------|
| **FI ETF fair value** | Staleness-adjusted iNAV | **PLANNED** |
| **RFQ cost model** | Size-dependent \(s_j(Q)\) | **PLANNED** |
| **Stress scenarios** | Dealer withdrawal, gate | **PLANNED** |
| **Premium monitoring** | \(\Delta_t\) with TRACE freshness | **PLANNED** |
| **Execution router** | ETF vs basket optimal split | **PLANNED** |

**Data (Floppydisk — EXTERNAL):**

- ETF prices, NAV, iNAV
- TRACE, vendor FI marks
- Constituent CUSIP weights
- ETF fee / creation unit metadata

---

## Related Links

| Topic | Document |
|-------|----------|
| ETF primary/secondary | [`etf-primary-secondary-markets.md`](etf-primary-secondary-markets) |
| NAV / iNAV | [`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value) |
| Fixed income data | [`../03-market-data/fixed-income.md`](03-market-data/fixed-income) |
| Ho–Stoll dealer | [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model) |
| Spread decomposition | [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition) |
| Kyle lambda | [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda) |
| Almgren–Chriss | [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss) |
| Section hub | [`README.md`](README) |

---

## References

- Bessembinder, H., Maxwell, W., & Venkataraman, K. (2009). Market transparency and the corporate bond market. *Journal of Economic Perspectives*.
- Commodity Futures Trading Commission & SEC (2015+). Joint reports on FI ETF liquidity and structure.
- Dick-Nielsen, J. (2014). *How to clean TRACE*. Working paper.
- Shachar, O. (2012). Exposed: The corporate bond market liquidity crisis. *Working paper*.
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| FI ETF liquidity model | **PLANNED** |
| RFQ cost calibration | **PLANNED** |
