# ETF Primary and Secondary Markets

> **Attribution:** ETF market structure literature, SEC/regulatory frameworks  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value), [`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity), [`index-reconstitution-arbitrage.md`](index-reconstitution-arbitrage), [`../03-market-data/equities.md`](03-market-data/equities)

---

## Purpose

Exchange-traded funds (ETFs) trade in **two linked markets**:

1. **Secondary market** — ETF shares on exchange (like stocks).
2. **Primary market** — **creation** and **redemption** of shares in-kind with the fund, mediated by **Authorized Participants (APs)**.

This page documents the **arbitrage linkage** between ETF market price \(P_t\) and net asset value (NAV), why premium/discount dynamics occur, and why **ETF arbitrage is not riskless** — contrary to textbook simplifications.

> **CONCEPTUAL / NOT INVESTMENT ADVICE**  
> Creation/redemption mechanics vary by fund, asset class, and jurisdiction. Examples are **ILLUSTRATIVE**.

---

## Why It Matters

ETFs are central to modern equity and fixed-income exposure. Misunderstanding primary/secondary linkage causes:

1. **False arb signals** — premium looks tradable but basket risk blocks it.
2. **Liquidity mirage** — ETF appears liquid while underlying is not ([`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity)).
3. **Event mis-timing** — index reconstitution flows ([`index-reconstitution-arbitrage.md`](index-reconstitution-arbitrage)) move premiums.
4. **Bad backtests** — assume ETF fills at NAV instead of market price.

Robber Baron **PLANNED** fair-value and execution modules must model **both** markets.

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1990s | SPDR; creation/redemption in-kind |
| 2000s | ETF proliferation, AP ecosystem |
| 2010s | Bond ETFs, liquidity transformation debate |
| 2020s+ | Regulatory attention on FI ETF stress, AP capacity |

---

## Notation

| Symbol | Meaning |
|--------|---------|
| \(P_t\) | ETF market price (secondary) |
| \(\text{NAV}_t\) | Official net asset value per share |
| \(\text{iNAV}_t\) | Intraday indicative NAV |
| \(N\) | Shares outstanding |
| \(B_t\) | Creation unit size (shares per creation basket) |
| \(\mathcal{B}_t\) | Basket of underlying securities for creation |
| \(\Delta_t\) | Premium/discount: \((P_t - \text{NAV}_t)/\text{NAV}_t\) |
| \(c_{\text{create}}, c_{\text{redeem}}\) | Creation/redemption fees and costs |
| AP | Authorized Participant |

---

## Market Structure

```mermaid
flowchart TB
  subgraph Secondary["Secondary Market (Exchange)"]
    INV[Investors] -->|buy/sell ETF shares| EX[Exchange LOB]
    MM[Market makers / liquidity providers] --> EX
  end

  subgraph Primary["Primary Market (Creation / Redemption)"]
    AP[Authorized Participant] -->|create/redeem in-kind| FUND[ETF Fund / Custodian]
    FUND -->|basket transfer| AP
  end

  EX -->|P_t vs NAV| ARB[Arbitrage economics]
  ARB --> AP
  AP -->|creation when P > NAV| FUND
  AP -->|redemption when P < NAV| FUND

  NAV[NAV / iNAV calculation] --> ARB
  UNDER[Underlying securities] --> NAV
```

---

## Primary Market Mechanics

### Creation

When **\(P_t > \text{NAV}_t\)** (premium), AP **creates** shares:

1. AP acquires **creation basket** \(\mathcal{B}_t\) of underlying securities.
2. AP delivers basket to fund.
3. Fund issues **creation unit** (\(B_t\) ETF shares) to AP.
4. AP sells ETF shares on secondary market at \(P_t\).

**Profit condition (gross, before costs):**

$$
\Pi_{\text{create}} = B_t \cdot P_t - \sum_{j \in \mathcal{B}} q_j \cdot S_j^j - c_{\text{create}}
$$

where \(S_j^j\) is cost of underlying \(j\).

### Redemption

When **\(P_t < \text{NAV}_t\)** (discount), AP **redeems**:

1. AP buys ETF shares at \(P_t\).
2. AP delivers creation unit to fund.
3. Fund returns **redemption basket** of underlying to AP.
4. AP sells underlying in market.

**Profit condition (gross):**

$$
\Pi_{\text{redeem}} = \sum_{j \in \mathcal{B}} q_j \cdot S_j^j - B_t \cdot P_t - c_{\text{redeem}}
$$

### AP role

| Function | Detail |
|----------|--------|
| **Arbitrage anchor** | Keeps \(P_t \approx \text{NAV}_t\) when profitable |
| **Liquidity bridge** | Creates when demand exceeds supply at NAV |
| **Operational gate** | Subject to fund rules, fees, basket differences |

APs are **not** guaranteed to arbitrage every dislocation — capacity, risk, and costs bind.

---

## Premium and Discount

### Definition

$$
\Delta_t = \frac{P_t - \text{NAV}_t}{\text{NAV}_t}
$$

| Sign | Name | Typical pressure |
|------|------|------------------|
| \(\Delta > 0\) | Premium | Creation flow |
| \(\Delta < 0\) | Discount | Redemption flow |
| \(\Delta \approx 0\) | Fair | AP arb active |

### Premium is NOT riskless arbitrage

**Frictions that break riskless arb:**

| Friction | Effect |
|----------|--------|
| **Basket vs market mismatch** | Creation basket may differ from index (cash, sampling) |
| **Transaction costs** | Spreads on underlying, ETF spread, fees |
| **Capital and balance sheet** | AP inventory limits ([`ho-stoll-dealer-model.md`](ho-stoll-dealer-model)) |
| **Timing** | NAV stale vs live underlying ([`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value)) |
| **Short selling constraints** | Hard-to-borrow components |
| **Operational cutoff times** | Same-day creation not always available |
| **Fixed income** | RFQ, illiquid bonds ([`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity)) |
| **Regulatory / fund gates** | Suspension of creation in stress |

```mermaid
flowchart LR
  PREM[Premium P > NAV] --> CREATE[Creation arb?]
  CREATE --> COSTS[Costs > spread?]
  CREATE --> RISK[Basket risk?]
  CREATE --> CAP[AP capacity?]
  COSTS --> NO[Arb blocked]
  RISK --> NO
  CAP --> NO
  COSTS --> YES[Premium compresses]
  RISK --> YES
  CAP --> YES
```

> **WARNING**  
> Observing \(\Delta_t = 50\) bps does **not** imply a free 50 bps. Robber Baron must model **executable** arb, not signal alone.

---

## Secondary Market Liquidity

ETF secondary liquidity comes from:

- **Exchange LOB** — market makers, other investors.
- **AP + creation** — "virtual" supply when premium persists.

**Implication:** ETF **volume** can exceed underlying **constituent volume** — liquidity **transformation**, especially in fixed income.

Links: [`order-book-mathematics.md`](order-book-mathematics), [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure).

---

## Assumptions (Modeling)

1. **Creation/redemption available** — may suspend in stress.
2. **Known basket** — published daily; intraday changes on events.
3. **NAV accurate** — often false intraday ([`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value)).
4. **AP always rational** — competition and risk limits vary.
5. **No tax/lot complications** — relevant for AP economics.

---

## Calibration

| Input | Source | Use |
|-------|--------|-----|
| \(P_t\) | Exchange tape | Secondary price |
| \(\text{NAV}_t, \text{iNAV}_t\) | Fund / vendor | Fair value |
| Basket weights | Fund PDF, vendor | Arb P&amp;L simulation |
| Creation unit size | Fund prospectus | Scale |
| Historical \(\Delta_t\) | Computed | Mean reversion, vol |

**Mean reversion of premium (illustrative AR(1)):**

$$
\Delta_{t+1} = \phi \Delta_t + \varepsilon_{t+1}, \quad |\phi| < 1
$$

\(\phi\) near 1 → persistent dislocations (common in FI ETFs).

---

## Interpretation

| Observation | Interpretation |
|-------------|----------------|
| Persistent premium | Strong demand, creation costly, or AP constrained |
| Persistent discount | Redemption friction, stressed underlying |
| Premium collapse at close | NAV catch-up, AP activity |
| Premium spike on news | Underlying stale, ETF price leads |

### Link to microstructure

ETF **order flow** can **lead** underlying discovery when APs lag — Hasbrouck information share ([`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure)) applies across ETF and constituents.

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Equity ETF:**

| Field | Value |
|-------|-------|
| \(P_t\) | 101.00 |
| \(\text{NAV}_t\) | 100.50 |
| \(B_t\) | 50,000 shares |
| Premium \(\Delta\) | \((101 - 100.5)/100.5 = 0.497\%\) |

**Gross creation arb (before costs):**

- Receive 50,000 × 101 = **5,050,000** from ETF sales (if sell at market)
- Pay **~5,025,000** for basket at NAV
- Gross **~25,000**

**Costs (illustrative):**

- Underlying spread: 8 bps → 4,020
- ETF spread: 2 bps → 1,010
- Operational: 5,000
- **Net ≈ 14,970** — still not "riskless" (basket tracking, timing, borrow)

If underlying moves **against** AP during basket acquisition, net can be **negative**.

---

## Failure Modes

| Mode | Cause |
|------|-------|
| **NAV staleness** | False premium signal |
| **Basket drift** | Tracking difference |
| **Creation halt** | Fund gate in crisis |
| **Capacity illusion** | Backtest arb at mid without costs |
| **Index event** | Reconstitution ([`index-reconstitution-arbitrage.md`](index-reconstitution-arbitrage)) |
| **Regulatory change** | AP eligibility |

---

## Robber Baron Integration (PLANNED)

| Module | Role | Status |
|--------|------|--------|
| **ETF fair-value engine** | \(\Delta_t\), iNAV vs \(P_t\) | **PLANNED** |
| **Creation arb simulator** | Executable P&amp;L with costs | **PLANNED** |
| **Feature: premium z-score** | Regime flag | **PLANNED** |
| **Event calendar** | Rebalance, dividend ex-dates | **PLANNED** |
| **Cross-asset routing** | ETF vs basket execution ([`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss)) | **PLANNED** |

**Data (Floppydisk — EXTERNAL):**

- ETF market prices
- NAV, iNAV, constituent weights (PIT)
- Creation basket files

---

## Related Links

| Topic | Document |
|-------|----------|
| NAV vs iNAV | [`etf-nav-inav-fair-value.md`](etf-nav-inav-fair-value) |
| FI ETF liquidity | [`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity) |
| Index reconstitution | [`index-reconstitution-arbitrage.md`](index-reconstitution-arbitrage) |
| Equities data | [`../03-market-data/equities.md`](03-market-data/equities) |
| Fixed income data | [`../03-market-data/fixed-income.md`](03-market-data/fixed-income) |
| Ho–Stoll / dealer | [`ho-stoll-dealer-model.md`](ho-stoll-dealer-model) |
| Kyle lambda | [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda) |
| Section hub | [`README.md`](README) |

---

## References

- Ben-David, I., Franzoni, F., & Moussawi, R. (2012). ETF arbitrage and return predictability. *Working paper*.
- Agapova, A. (2011). Conventional mutual index funds versus exchange-traded funds. *Journal of Financial Markets*.
- Commodity Futures Trading Commission / SEC reports on ETF structure (regulatory).
- Ishares / Vanguard prospectus structures (fund-level reference).
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| ETF arb simulator | **PLANNED** |
| Premium monitoring | **PLANNED** |
