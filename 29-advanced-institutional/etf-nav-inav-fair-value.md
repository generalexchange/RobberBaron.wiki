# ETF NAV, iNAV, and Fair Value

> **Attribution:** ETF fund accounting and market data conventions  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`etf-primary-secondary-markets.md`](etf-primary-secondary-markets), [`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity), [`../03-market-data/equities.md`](03-market-data/equities), [`../03-market-data/fixed-income.md`](03-market-data/fixed-income)

---

## Purpose

ETF **fair value** is not a single number — it spans **official NAV**, **intraday iNAV (IIV)**, vendor **fair market value** estimates, and **live composite** marks on underlying constituents. This page documents definitions, timing mismatches, staleness failure modes, and how Robber Baron **plans** to reconcile prices for simulation and research.

> **CONCEPTUAL**  
> NAV/iNAV are **fund calculations** with publication lag. They are **not** guaranteed equal to instantaneous arbitrage-free value.

---

## Why It Matters

Premium/discount trading ([`etf-primary-secondary-markets.md`](etf-primary-secondary-markets)) depends on:

$$
\Delta_t = \frac{P_t - \text{FairValue}_t}{\text{FairValue}_t}
$$

Using the **wrong fair value timestamp** creates:

1. **Phantom premiums** — compare live \(P_t\) to stale NAV.
2. **Leakage in backtests** — future NAV in signal.
3. **False arb backtests** — ignore when iNAV was unavailable.
4. **Cross-session errors** — US ETF vs Asian constituents.

Robber Baron must enforce **PIT fair value** ([`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness)).

---

## Notation

| Symbol | Meaning |
|--------|---------|
| \(\text{NAV}_t\) | Official daily net asset value (typically T+0 close) |
| \(\text{iNAV}_t\) | Intraday indicative NAV (IIV), ~15 sec refresh (typical) |
| \(P_t\) | ETF secondary market price |
| \(S_{j,t}\) | Price of constituent \(j\) at time \(t\) |
| \(w_{j,t}\) | Weight of constituent \(j\) in portfolio |
| \(C_t\) | Cash component in basket |
| \(\tau_{\text{NAV}}\) | NAV calculation timestamp |
| \(\tau_{\text{iNAV}}\) | iNAV publication timestamp |
| \(\delta_{\text{stale}}\) | Staleness lag |

---

## Definitions

### Official NAV

End-of-day (or official cutoff) per-share value:

$$
\text{NAV}_T = \frac{\sum_j w_{j,T} \cdot S_{j,T}^{\text{mark}} + C_T - \text{liabilities}}{N_T}
$$

**Marks** follow fund accounting rules (closing prices, fair value hierarchy).

| Property | Detail |
|----------|--------|
| Frequency | Daily (official) |
| Use | Creation/redemption pricing reference, reporting |
| Lag | Published after market close |

### iNAV / IIV (intraday indicative value)

Intraday estimate using **live or recent** constituent prices:

$$
\text{iNAV}_t = \frac{\sum_j w_{j,t} \cdot S_{j,t}^{\text{live}} + C_t - \text{liabilities}_t}{N_t}
$$

Published by exchange or calculation agent (often ~15-second intervals).

| Property | Detail |
|----------|--------|
| Frequency | Intraday |
| Use | AP arb reference, investor transparency |
| Quality | Depends on constituent price freshness |

### Fair value (generic)

Any **model-based** mark used when market prices absent (especially fixed income):

$$
S_{j,t}^{\text{FV}} = f(\text{yield curve}, \text{credit spread}, \text{quotes if any})
$$

See [`../03-market-data/fixed-income.md`](03-market-data/fixed-income).

```mermaid
flowchart TB
  subgraph Marks["Price marks"]
    LIVE[Live exchange quotes]
    LAST[Last sale stale]
    FV[Model fair value]
    NAVOFF[Official NAV mark]
  end

  subgraph Outputs["ETF fair value outputs"]
    INAV[iNAV_t intraday]
    NAV[NAV_T official]
  end

  LIVE --> INAV
  LAST --> INAV
  FV --> INAV
  NAVOFF --> NAV
  INAV --> PREM[Premium P_t vs iNAV]
  NAV --> PREM2[EOD premium vs NAV]
```

---

## Stale Pricing

### Staleness metric

$$
\delta_{\text{stale}}^{(j)} = t - \tau_{\text{last quote}}^{(j)}
$$

**iNAV staleness** when constituents include:

| Constituent type | Staleness risk |
|------------------|----------------|
| US large cap | Low during RTH |
| Small cap / halts | High |
| **International** | High — closed markets |
| **Fixed income** | Very high — TRACE lag, no trade |
| **FX overlay** | Cutoff mismatches |

### Stale iNAV premium artifact

If \(S_{j,t}^{\text{live}}\) frozen but \(P_t\) moves on macro news:

$$
P_t \uparrow, \quad \text{iNAV}_t \text{ flat} \implies \hat{\Delta}_t \uparrow \text{ spuriously}
$$

AP may **not** create if they know iNAV is stale — premium persists.

---

## Market-Hours Mismatch

### Global equity ETFs

Example pattern (illustrative): US-listed ETF on **MSCI World**.

| Session | Effect on iNAV |
|---------|----------------|
| US RTH open | European names stale (closed) → iNAV lags |
| US midday | Asia stale, Europe live |
| US close | All recent marks → iNAV most accurate |

**Fair value model (PLANNED):** session-aware constituent mark selection.

### Fixed income ETFs

Bonds trade **OTC** with irregular prints; ETF trades **on exchange** during equity hours.

$$
\text{Market hours mismatch} = \text{ETF RTH} \gg \text{Bond liquidity window}
$$

Central to [`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity).

```mermaid
flowchart LR
  ETF[ETF trades 9:30-16:00 ET] --> INAV[iNAV engine]
  BOND[Bonds RFQ sporadic] --> INAV
  EQ[Equities live] --> INAV
  INAV -->|mixed freshness| DELTA[Premium delta_t]
```

---

## Premium / Discount (Fair Value Basis)

Using iNAV (intraday):

$$
\Delta_t^{\text{iNAV}} = \frac{P_t - \text{iNAV}_t}{\text{iNAV}_t}
$$

Using official NAV (EOD analysis):

$$
\Delta_T^{\text{NAV}} = \frac{P_{T}^{\text{close}} - \text{NAV}_T}{\text{NAV}_T}
$$

| Basis | Appropriate use |
|-------|-----------------|
| iNAV | Intraday arb monitoring |
| NAV | EOD performance, accounting |
| Reconstructed live | Research sim (PLANNED) |

---

## Assumptions

1. **Published weights** match fund holdings (tracking error exists).
2. **Cash drag** modeled in \(C_t\).
3. **FX** converted at published rate.
4. **Accrued income** (bond coupons) in NAV.
5. **PIT weights** — no lookahead on rebalance ([`../27-institutional-quant/data-lineage.md`](27-institutional-quant/data-lineage)).

---

## Calibration

### Reconstructing iNAV (PLANNED)

$$
\widehat{\text{iNAV}}_t = \frac{\sum_j w_{j,t}^{\text{PIT}} \cdot \hat{S}_{j,t} + \hat{C}_t}{N_t}
$$

where \(\hat{S}_{j,t}\) uses **PIT quote selection policy**:

| Policy | Rule |
|--------|------|
| Last trade | Lee–Ready within \(\delta_{\max}\) |
| Mid quote | NBBO mid if fresh |
| Carry forward | Last mark if stale (flag) |
| Model FV | Fixed income fair value |

### Staleness flags

$$
\text{fresh}_{j,t} = \mathbb{1}\left[\delta_{\text{stale}}^{(j)} < \delta_{\max}\right]
$$

**Fund-level staleness score:**

$$
\text{Stale\%}_t = 1 - \frac{\sum_j w_j \cdot \text{fresh}_{j,t}}{\sum_j w_j}
$$

Down-weight \(\Delta_t\) signals when \(\text{Stale\%}_t\) high.

---

## Interpretation

| Signal | Possible reading |
|--------|------------------|
| High \(\Delta\) + low Stale% | Genuine dislocation — investigate arb costs |
| High \(\Delta\) + high Stale% | Likely **measurement error** |
| \(\Delta\) mean reversion EOD | AP activity at close |
| iNAV leads NAV | Intraday information in ETF |

### Link to Hasbrouck / Kyle

If ETF **leads** stale constituents, information share ([`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure)) may show ETF price discovery > underlying tape. Kyle lambda ([`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)) on ETF flow may predict constituent moves — **RESEARCH**, not validated.

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**International equity ETF at US open:**

| Component | Weight | Mark age |
|-----------|--------|----------|
| US stocks | 50% | Live |
| Europe | 30% | 8 hours stale |
| Asia | 20% | 14 hours stale |

**True economic value** (hypothetical): 100.00  
**Published iNAV** (stale marks): 99.20  
**ETF price** \(P_t\): 99.80  

**Observed premium vs iNAV:**

$$
\Delta^{\text{iNAV}} = (99.80 - 99.20)/99.20 = 0.60\%
$$

**Reconstructed fair value** (live FX + futures proxy): 99.75  

**Adjusted premium:**

$$
(99.80 - 99.75)/99.75 = 0.05\%
$$

Most of "premium" was **staleness**, not arb.

---

## Failure Modes

| Mode | Cause |
|------|-------|
| **Lookahead NAV** | Using revised NAV in backtest |
| **Wrong weights date** | Rebalance leakage |
| **FX timing** | Wrong cutoff |
| **Fair value model drift** | FI marks wrong in crisis |
| **Halts ignored** | Constituent price frozen |
| **Corporate actions** | Unadjusted shares |

---

## Robber Baron Integration (PLANNED)

| Module | Role | Status |
|--------|------|--------|
| **iNAV reconstructor** | PIT \(\widehat{\text{iNAV}}_t\) from constituents | **PLANNED** |
| **Staleness dashboard** | Per-ETF Stale% | **PLANNED** |
| **Premium signal** | \(\Delta_t\) gated by freshness | **PLANNED** |
| **Session calendar** | Market-hours mismatch rules | **PLANNED** |
| **Data QA** | NAV vs recon diff alerts | **PLANNED** |

**Data (Floppydisk — EXTERNAL):**

- Fund NAV, iNAV files
- Constituent weights (daily + intraday if available)
- Global market calendars

---

## Related Links

| Topic | Document |
|-------|----------|
| Primary/secondary | [`etf-primary-secondary-markets.md`](etf-primary-secondary-markets) |
| FI ETF liquidity | [`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity) |
| Temporal correctness | [`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness) |
| Data lineage | [`../27-institutional-quant/data-lineage.md`](27-institutional-quant/data-lineage) |
| Equities | [`../03-market-data/equities.md`](03-market-data/equities) |
| Fixed income | [`../03-market-data/fixed-income.md`](03-market-data/fixed-income) |
| Section hub | [`README.md`](README) |

---

## References

- SEC Rule 6c-11 (ETF regulatory framework, US).
- IOSCO reports on ETF structural vulnerabilities.
- Petajisto, A. (2017). *Inefficient indexes in efficient capital markets*. *Annual Review of Financial Economics*.
- Commodity Futures Trading Commission — joint reports on FI ETF liquidity.
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| iNAV reconstruction | **PLANNED** |
| Staleness gating | **PLANNED** |
