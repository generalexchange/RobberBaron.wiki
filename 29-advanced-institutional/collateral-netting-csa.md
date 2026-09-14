# Collateral, Netting, and CSA

> **Attribution:** Institutional practice; **EXTERNAL REFERENCE** (ISDA)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`counterparty-exposure-measures.md`](counterparty-exposure-measures), [`xva-decomposition.md`](xva-decomposition), [`isda-simm-conceptual.md`](isda-simm-conceptual), [`../12-risk/model-risk.md`](12-risk/model-risk)

---

## Executive Summary

**Credit Support Annexes (CSAs)** under ISDA govern **collateral exchange** for OTC derivatives. **Variation margin (VM)** marks daily P&amp;L; **initial margin (IM)** covers potential future exposure. **Netting sets** aggregate positions for close-out and collateral calculation. Collateral transforms counterparty risk into **funding and operational** risk.

> **CONCEPTUAL**  
> Legal enforceability of netting varies by jurisdiction — **not legal advice**.

---

## Why It Matters

1. **Exposure reduction:** collateral caps uncollateralized exposure ([`counterparty-exposure-measures.md`](counterparty-exposure-measures)).
2. **Discounting:** collateral currency/rate drives OIS discount curve choice.
3. **XVA:** CVA/FVA/MVA depend on CSA terms ([`xva-decomposition.md`](xva-decomposition)).
4. **Regulatory IM:** SIMM and clearing IM ([`isda-simm-conceptual.md`](isda-simm-conceptual), [`ccp-clearing-default-management.md`](ccp-clearing-default-management)).

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1990s+ | CSA adoption grows with OTC derivatives |
| 2008 | Lehman — netting/set-off litigation lessons |
| 2015+ | BCBS-IOSCO margin rules for non-cleared derivatives |
| 2020s | SIMM widespread for bilateral IM |

---

## Mathematical Foundation

### Exposure after collateral (sketch)

**Net exposure** at time \(t\) (receiver of collateral perspective):

$$
E_t^+ = \max(V_t - C_t, 0)
$$

where \(V_t\) is mark-to-market (include close-out valuation), \(C_t\) is **posted collateral** (adjusted for thresholds, MTA, rounding).

**Collateral balance** evolves with VM calls:

$$
C_t = C_{t-1} + \mathrm{VM}_t - \text{interest accrual} + \text{haircuts on non-cash}
$$

### Threshold, MTA, rounding

- **Threshold** \(H\): no collateral until \(|V| > H\).
- **Minimum transfer amount (MTA):** avoid small transfers.
- **Rounding:** operational band.

Effective uncollateralized exposure when \(V > H\):

$$
E^{\mathrm{eff}} \approx \max(V - C, H, 0) \quad \text{(convention-dependent)}
$$

### Variation margin vs initial margin

| Type | Purpose | Frequency | Typical sizing |
|------|---------|-----------|----------------|
| **VM** | Cover current MTM | Daily (or weekly) | \(V - C\) |
| **IM** | Cover PFE over margin period | Posted at inception + updates | SIMM, schedule, or internal model |

$$
\mathrm{IM} \approx f(\mathrm{PFE}_{\alpha}, \mathrm{MPOR})
$$

where **MPOR** = margin period of risk.

```mermaid
flowchart TB
  TRADES[OTC derivatives in netting set] --> MTM[Mark-to-market V]
  MTM --> VM[Variation margin call]
  MTM --> IM[Initial margin SIMM]
  VM --> COLL[Collateral account C]
  IM --> COLL
  COLL --> EXP[Net exposure E+]
  EXP --> XVA[CVA FVA MVA]
```

### Netting set

**Netting set** = portfolio of transactions under **enforceable netting agreement**:

- **Close-out netting:** offset positive/negative MTM at default.
- **Multilateral netting:** CCP — all members vs CCP.

**Gross exposure** vs **net exposure:**

$$
E^{\mathrm{net}} = \max\left(\sum_i V_i, 0\right) \quad \text{vs} \quad \sum_i \max(V_i, 0)
$$

Netting **reduces** exposure when correlations allow offsetting.

### One-way vs two-way CSA

- **Two-way:** both parties post when out of the money.
- **One-way:** only one party posts (common for sovereign/corporate clients).

### Eligible collateral and haircuts

Cash (OIS-compensated) vs securities. **Haircut** \(h\):

$$
V_{\mathrm{coll}}^{\mathrm{eff}} = (1-h) \times \mathrm{market\ value\ of\ collateral}
$$

Wrong-way risk if collateral correlated with counterparty credit.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(V_t\) | Derivative MTM |
| \(C_t\) | Collateral balance |
| \(E_t^+\) | Positive net exposure |
| \(H\) | Threshold |
| \(\mathrm{VM}, \mathrm{IM}\) | Variation, initial margin |
| \(\mathrm{MPOR}\) | Margin period of risk |
| \(h\) | Haircut |

---

## Assumptions

1. **Enforceable netting** in relevant jurisdictions.
2. **Timely margin calls** — no gap risk in ideal model.
3. **Collateral rehypothecation** terms documented (affects funding).
4. **Discounting** at collateral rate for funded CSA.

---

## Intuition

- **CSA:** transforms credit risk into operational/funding workflow.
- **VM:** daily margin like futures — limits loss at default.
- **IM:** buffer for moves during close-out (**MPOR**).
- **Netting set:** don't treat each swap in isolation.
- **Threshold:** credit line embedded in CSA — exposure stays until breach.

---

## CSA Key Terms Checklist

| Term | Risk impact |
|------|-------------|
| Independent amount | Standing IM |
| Threshold / IA | Uncollateralized wedge |
| MTA / rounding | Operational lag |
| Eligible collateral | Liquidity, haircuts |
| Rehypothecation | Funding, asset loss |
| MPOR | IM sizing, FVA |
| Currency | FX mismatch |

---

## Numerical Implementation

> **PLANNED**

| Task | Method |
|------|--------|
| Collateral path | Simulate \(V_t\), apply CSA rules |
| IM | SIMM sensitivity inputs (**EXTERNAL**) |
| Netting aggregation | Netting set graph |
| Gap risk | MPOR stress overlay |

---

## Data Requirements

- CSA legal terms per counterparty
- Trade population and netting set mapping
- Collateral balances and haircuts
- Market data for MTM

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Netting set MTM \(V = +\$50\text{mm}\) to bank; threshold \(H = \$10\text{mm}\); collateral \(C = \$35\text{mm}\):

Uncollateralized exposure \(\approx \max(50 - 35, 0) = \$15\text{mm}\) but threshold may leave **\$10mm** minimum uncollateralized per term sheet (illustrative — **read actual CSA**).

**Not legal or trading advice.**

---

## Applications

- Counterparty exposure simulation
- XVA desk inputs
- Optimizing CSA terms (negotiation analytics)
- CCP vs bilateral comparison

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| CSA library | Term storage per counterparty |
| Collateral sim | VM/IM path with MPOR |
| Netting graph | Aggregate exposures |

---

## Floppydisk Inputs

- CSA metadata (non-legal summary fields)
- Collateral positions
- Trade booking data

---

## Validation

- VM call reproduces desk on sample date
- Netting set count matches legal inventory
- IM placeholder vs external SIMM calculator (if licensed)

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Wrong netting set | Legal/ops mismatch |
| Stale collateral | Failed margin call |
| Gap risk | MPOR moves exceed IM |
| Currency mismatch | FX on collateral |
| Rehypothecation loss | Lehman-style asset recovery |

---

## Model Risk

- **Legal:** netting may fail in stress jurisdictions.
- **Operational:** margin call disputes.
- **Wrong-way risk:** collateral quality correlated with CP.

Link: [`counterparty-exposure-measures.md`](counterparty-exposure-measures), [`../12-risk/model-risk.md`](12-risk/model-risk).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| CSA/collateral engine | **PLANNED** |
| SIMM calculator | **NOT PLANNED** (external) |

---

## Related Models

| Model | Link |
|-------|------|
| Exposure measures | [`counterparty-exposure-measures.md`](counterparty-exposure-measures) |
| XVA | [`xva-decomposition.md`](xva-decomposition) |
| ISDA SIMM | [`isda-simm-conceptual.md`](isda-simm-conceptual) |
| CCP clearing | [`ccp-clearing-default-management.md`](ccp-clearing-default-management) |

---

## References

- ISDA Credit Support Annex documentation (**EXTERNAL REFERENCE**).
- BCBS-IOSCO margin requirements for non-centrally cleared derivatives (**EXTERNAL REFERENCE**).
- Gregory, J. *The xVA Challenge*.
- Muraviev, D. *Collateral and Financial Plumbing*.
