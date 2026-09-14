# Repo and Securities Lending

> **Attribution:** Institutional market practice; **EXTERNAL REFERENCE** (ICMA, Federal Reserve)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`xva-decomposition.md`](xva-decomposition), [`inflation-funding-cross-currency.md`](inflation-funding-cross-currency), [`cds-pricing-mechanics.md`](cds-pricing-mechanics), [`../12-risk/liquidity-risk.md`](12-risk/liquidity-risk)

---

## Executive Summary

**Repurchase agreements (repo)** and **securities lending** are collateralized funding and shorting markets. A repo is economically **sale + forward repurchase** of securities against **cash**. **Haircuts** protect the cash lender; **specialness** (high demand to borrow a specific issue) drives **repo rates below general collateral (GC)**. These markets underpin **FVA/funding** ([`xva-decomposition.md`](xva-decomposition)) and **CDS-bond basis** ([`cds-pricing-mechanics.md`](cds-pricing-mechanics)).

> **CONCEPTUAL**  
> Not investment advice. Legal treatment (true sale vs secured loan) varies by jurisdiction.

---

## Why It Matters

1. **Funding:** banks finance inventories via repo — **funding liquidity**.
2. **Short selling:** borrow securities, sell cash, buy back later.
3. **Specialness:** on-the-run Treasuries trade at premium/d discount in repo.
4. **Systemic:** repo runs (2008) — collateral chains and haircuts matter.

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1917+ | US repo market origins |
| 1980s+ | Securities lending growth |
| 2008 | Repo run, Lehman tri-party lessons |
| 2010s+ | Tri-party reform, BCBS leverage ratio |
| Ongoing | RWA vs funding optimization |

---

## Mathematical Foundation

### Repo mechanics

At \(t=0\):

- **Cash lender** pays **cash** \(C\).
- **Cash borrower** posts **securities** with market value \(V_0\).
- **Haircut** \(h\): \(C = (1-h) V_0\).

At maturity \(T\):

- Borrower repurchases securities for **cash + interest**:

$$
C_T = C \cdot (1 + r_{\mathrm{repo}} \cdot \tau)
$$

where \(\tau\) is day-count fraction.

**Economic interpretation:** secured loan at rate \(r_{\mathrm{repo}}\).

```mermaid
flowchart LR
  LENDER[Cash lender] -->|cash C| BORROWER[Cash borrower]
  BORROWER -->|securities value V| LENDER
  LENDER -->|at T repurchase price| BORROWER
  BORROWER -->|securities returned| LENDER
```

### Haircut and margin

**Initial haircut** protects against collateral price drop:

$$
h = 1 - \frac{C}{V_0}
$$

**Variation margin** on repo collateral if \(V_t\) falls — **margin call** similar to CSA ([`collateral-netting-csa.md`](collateral-netting-csa)).

### General collateral (GC) vs special repo

| Type | Description | Rate |
|------|-------------|------|
| **GC repo** | Any eligible collateral in basket | Near **risk-free - spread** |
| **Special repo** | Specific security in high demand | **Lower** rate (reverse: lender accepts less return to get bond) |

**Specialness** measured by **repo rate spread** vs GC:

$$
s_{\mathrm{special}} = r_{\mathrm{GC}} - r_{\mathrm{special}} > 0
$$

High specialness → security **expensive to borrow** → affects **short selling cost**.

### Securities lending (sec lending)

**Beneficial owner** lends securities to **borrower** for fee:

$$
\text{Fee} = f_b \times V \times \tau
$$

**Borrow fee** \(f_b\) (annualized) — analogous to specialness in repo.

**Cash collateral** sec lending: reinvestment risk for lender.

### Reverse repo

**Cash investor** perspective — same economics, opposite direction (Fed RRP facility — **EXTERNAL REFERENCE**).

### Link to funding valuation (FVA sketch)

Uncollateralized derivative MTM funded via repo at spread \(s_f\) over OIS:

$$
\mathrm{FVA} \sim s_f \times \int \max(V_t, 0)\, dt
$$

See [`xva-decomposition.md`](xva-decomposition).

### Link to CDS-bond basis

Bond **financed** in repo at \(r_{\mathrm{repo}}\); asset swap vs CDS:

$$
\mathrm{Basis} = s_{\mathrm{asset\ swap}} - s_{\mathrm{CDS}} \approx f(\text{repo specialness}, \text{liquidity}, \text{recovery})
$$

See [`cds-pricing-mechanics.md`](cds-pricing-mechanics).

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(C\) | Cash lent |
| \(V\) | Collateral market value |
| \(h\) | Haircut |
| \(r_{\mathrm{repo}}\) | Repo rate |
| \(r_{\mathrm{GC}}\) | General collateral rate |
| \(f_b\) | Securities borrow fee |
| \(\tau\) | Day-count year fraction |

---

## Assumptions

1. **Legal enforceability** of collateral rights.
2. **Mark-to-market** collateral pricing agreed.
3. **Default** triggers close-out and collateral sale.
4. **Tri-party** agent mechanics (if applicable) reduce settlement risk.

---

## Intuition

- **Repo:** pawn shop for institutions — cash now, bond later.
- **Haircut:** cushion if bond price drops before repurchase.
- **Specialness:** everyone wants that specific Treasury — borrow cost drops (rate goes down for borrower/lender tradeoff).
- **Sec lending:** passive income on long holdings; **recall risk** for shorts.
- **Funding chain:** rehypothecation links dealers — systemic leverage.

---

## Market Structure (Conceptual)

| Segment | Participants |
|---------|--------------|
| Tri-party repo | Dealer + cash investor + agent bank |
| Bilateral repo | Two parties direct |
| Sec lending | Asset managers, pension funds lend |
| Central bank ops | Repo/RRP for monetary policy |

---

## Numerical Implementation

> **PLANNED**

| Task | Method |
|------|--------|
| Funding cost | Integrate repo rate × funded inventory |
| Specialness monitor | \(r_{\mathrm{GC}} - r_{\mathrm{special}}\) time series |
| Haircut stress | Collateral downgrade scenarios |
| Short cost | Borrow fee in equity/bond P&amp;L |

---

## Data Requirements

- Repo rate indices (GC, special)
- Security-level repo rates (licensed)
- Haircut schedules
- Sec lending fee databases
- Tri-party volumes (public aggregates)

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Treasury collateral \(V_0 = \$100\text{mm}\), haircut \(h = 2\%\):

- Cash lent \(C = \$98\text{mm}\)
- 1-week repo \(r = 5.00\%\), \(\tau = 7/360\)
- Repurchase price \(\approx 98 \times (1 + 0.05 \times 7/360) \approx \$98.095\text{mm}\)

**On-the-run special:** same bond borrows at \(r = 3.5\%\) vs GC 5.0% → specialness 150bp.

**Illustrative — not trading advice.**

---

## Applications

- Funding cost attribution (FVA)
- Short selling cost in equity/stat-arb strategies
- Fixed income relative value (specialness vs when-issued)
- Liquidity stress ([`../12-risk/liquidity-risk.md`](12-risk/liquidity-risk))
- Crisis case studies (repo run dynamics)

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Funding curve | Repo-spread overlay on OIS |
| Short cost | Borrow fee in backtest |
| Stress | Haircut shock scenarios |

---

## Floppydisk Inputs

- Repo rate time series
- Security master (on-the-run flags)
- Haircut policy tables

---

## Validation

- Repo interest matches market convention on toy trade
- Specialness sign consistent with rate comparison
- Funding P&amp;L ties to inventory path

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Haircut procyclicality | Margin spiral in crisis |
| Wrong GC benchmark | Mis-measure specialness |
| Recall failure | Short squeeze |
| Collateral rehypothecation | Asset not returned |
| Legal netting | Jurisdiction ambiguity |

---

## Model Risk

- **Specialness mean-reversion** misestimated.
- **Liquidity:** GC rates ≠ firm-specific funding.
- **Regulatory:** leverage ratio affects repo economics.

Link: [`../12-risk/liquidity-risk.md`](12-risk/liquidity-risk), [`inflation-funding-cross-currency.md`](inflation-funding-cross-currency).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Funding module | **PLANNED** |
| Repo optimization | **NOT PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| XVA / FVA | [`xva-decomposition.md`](xva-decomposition) |
| CDS-bond basis | [`cds-pricing-mechanics.md`](cds-pricing-mechanics) |
| Cross-currency funding | [`inflation-funding-cross-currency.md`](inflation-funding-cross-currency) |
| Collateral / CSA | [`collateral-netting-csa.md`](collateral-netting-csa) |
| Liquidity risk | [`../12-risk/liquidity-risk.md`](12-risk/liquidity-risk) |

---

## References

- ICMA Repo documentation (**EXTERNAL REFERENCE**).
- Federal Reserve Bank of New York repo and tri-party reports (**EXTERNAL REFERENCE**).
- Duffie, D. *Dark Markets* (repo and systemic risk chapters).
- Gorton, G., & Metrick, A. (2012). Securitized banking and the run on repo.
- Mani, A., & Pearson, N. securities lending surveys (**EXTERNAL REFERENCE**).
