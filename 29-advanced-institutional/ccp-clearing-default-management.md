# CCP Clearing and Default Management

> **Attribution:** **EXTERNAL REFERENCE** (CPMI-IOSCO, BIS, clearing house rulebooks)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`collateral-netting-csa.md`](collateral-netting-csa), [`isda-simm-conceptual.md`](isda-simm-conceptual), [`counterparty-exposure-measures.md`](counterparty-exposure-measures), [`../12-risk/liquidity-risk.md`](12-risk/liquidity-risk)

---

## Executive Summary

**Central counterparties (CCPs)** interpose between buyers and sellers, **mutualize default risk**, and collect **initial + variation margin**. The **default fund** and **waterfall** allocate losses when a member defaults. **Procyclical margin** — IM rises in stress — creates **liquidity feedback**. Robber Baron documents **conceptual clearing mechanics**, not any specific CCP rulebook.

> **CONCEPTUAL**  
> Not investment advice. CCP rules vary by venue and product.

---

## Why It Matters

1. **Counterparty replacement:** CCP becomes buyer to every seller — reduces bilateral web.
2. **Margin discipline:** VM daily; IM for tail — links to [`isda-simm-conceptual.md`](isda-simm-conceptual) for bilateral contrast.
3. **Systemic risk:** CCP failure is **too big to fail** concern — concentration risk.
4. **Procyclicality:** stress → higher IM → forced deleveraging.

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1890s+ | Clearinghouses for futures (historical) |
| 2008 | Lehman — CCPs performed in some markets |
| 2010+ | G20 push to clear standardized OTC |
| 2012+ | CPMI-IOSCO PFMI principles |
| Ongoing | Default fund sizing, recovery/resolution debates |

---

## Mathematical Foundation

### CCP interposition

Member A sells to CCP; CCP sells to Member B. **Netting:** A's obligations net across trades with CCP in same **default fund contribution group** / product pool.

**Gross exposure** to CCP replaced by **net MTM + margin**.

### Variation margin

Daily (or intraday) transfer:

$$
\mathrm{VM}_t = \mathrm{MTM}_t - \mathrm{MTM}_{t-1} + \text{futures-style settlement}
$$

Failure to pay VM → **default declaration** (rulebook-defined).

### Initial margin

Cover **potential future exposure** over **MPOR** (margin period of risk):

$$
\mathrm{IM} = \mathrm{ES}_\alpha(\Delta \mathrm{MTM} \mid \mathrm{MPOR}) + \text{add-ons}
$$

Many CCPs use **historical simulation** or **parametric** models — **EXTERNAL REFERENCE** per CCP doc.

Compare bilateral **SIMM** ([`isda-simm-conceptual.md`](isda-simm-conceptual)).

### Default fund (mutualized loss buffer)

Members contribute to **default fund** (DF) proportional to risk:

$$
\mathrm{DF}_i = f_i(\mathrm{risk\ footprint}_i)
$$

Total fund \(DF = \sum_i \mathrm{DF}_i\).

```mermaid
flowchart TB
  MEM[Clearing members] --> CCP[CCP central counterparty]
  CCP --> VM[Variation margin daily]
  CCP --> IM[Initial margin]
  CCP --> DF[Default fund contributions]
  DEF[Member default] --> WATER[Default waterfall]
  WATER --> IM_DEF[Defaulter IM]
  WATER --> DF_USE[Default fund]
  WATER --> SURV[Survivor assessment]
  WATER --> RES[Resolution tools]
```

### Default waterfall (conceptual layers)

Typical sequence (**order varies by CCP**):

1. **Defaulter's IM** — first loss.
2. **Defaulter's DF contribution** — skin in the game.
3. **Mutualized default fund** — shared pool.
4. **Survivor assessment / haircut** — additional member contributions.
5. **CCP capital / resolution** — last layers.

**Loss allocation:**

$$
L_{\mathrm{remaining}} = L_{\mathrm{total}} - \mathrm{IM}_{\mathrm{def}} - \mathrm{DF}_{\mathrm{def}} - \mathrm{DF}_{\mathrm{mutual}}
$$

### Procyclical margin

IM models calibrated on history **expand in volatility spikes**:

$$
\mathrm{IM}_{t} = g(\sigma_t, \mathrm{lookback}_t)
$$

**Feedback loop:**

```mermaid
flowchart LR
  VOL[Volatility rise] --> IM[IM increases]
  IM --> LIQ[Members sell assets for cash]
  LIQ --> VOL
```

**Anti-procyclical tools:** **margin buffers**, **lookback caps**, **stress add-ons** (PFMI guidance — **EXTERNAL REFERENCE**).

### Portability and client clearing

**Client positions** may port to new clearing member on default — **operational risk** if fails.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(\mathrm{IM}, \mathrm{VM}\) | Initial, variation margin |
| \(\mathrm{MPOR}\) | Margin period of risk |
| \(DF\) | Default fund |
| \(L_{\mathrm{total}}\) | Loss from default |
| \(\mathrm{ES}_\alpha\) | Expected shortfall at level \(\alpha\) |

---

## Assumptions

1. **CCP rulebook** enforceable and followed.
2. **Member default** detected and closed out timely.
3. **Auction** of defaulter portfolio at fair price (model risk).
4. **No simultaneous multiple member defaults** in base case (tail risk).

---

## Intuition

- **CCP:** mutual insurance with rigorous margin.
- **Default fund:** members prepay for others' failure — moral hazard vs stability tradeoff.
- **Waterfall:** layered loss absorption before systemic breach.
- **Procyclicality:** IM is a **macroprudential** lever — tightens in crisis.
- **vs Bilateral:** CCP replaces CP credit with CCP credit + mutualization.

---

## CCP vs Bilateral Comparison

| Aspect | Bilateral (CSA) | CCP |
|--------|-----------------|-----|
| Counterparty | Bank-to-bank | CCP |
| IM model | SIMM / schedule | CCP model |
| Default loss | CSA + legal recovery | Waterfall |
| Netting | ISDA netting set | CCP product netting |
| Transparency | Bilateral | Published rulebooks |

---

## Default Management Process (Conceptual)

| Phase | Action |
|-------|--------|
| 1 | Detect default (VM fail, insolvency) |
| 2 | Freeze portfolio; port client trades if applicable |
| 3 | Hedge/auction defaulter portfolio |
| 4 | Apply waterfall to cover loss |
| 5 | Report; potential recovery/resolution |

---

## Numerical Implementation

> **PLANNED** literacy only

| Task | Method |
|------|--------|
| IM comparison | External CCP simulators |
| Waterfall stress | Scenario loss vs DF size |
| Procyclical study | Historical IM vs vol |

---

## Data Requirements

- CCP published margin parameters (public summaries)
- Member contribution reports (if available)
- Vol history for procyclical analysis

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Hypothetical default loss \$500mm:

| Layer | Available (\$mm) |
|-------|------------------|
| Defaulter IM | 200 |
| Defaulter DF | 50 |
| Mutual DF | 150 |
| **Gap** | 100 → survivor assessment |

**Illustrative waterfall only.**

---

## Applications

- Clearing vs bilateral decision (conceptual)
- Liquidity planning for IM spikes
- Systemic risk research
- Link to [`../12-risk/stress-testing.md`](12-risk/stress-testing)

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Clearing literacy | Education module |
| IM stress | Vol-shock IM multiplier scenarios |
| **NOT** | CCP member operations |

---

## Floppydisk Inputs

- Cleared trade flags
- Public CCP margin circulars (research)

---

## Validation

- Waterfall accounting sums to total loss
- IM stress scenarios documented with assumptions

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| IM underestimate | Short lookback window |
| Auction gap | Fire-sale on defaulter book |
| Multiple defaults | DF exhaustion |
| Client port fail | Operational breakdown |
| Wrong CCP assumption | Product not actually cleared |

---

## Model Risk

- **CCP model opacity** vs bilateral SIMM.
- **Correlated member default** — tail systemic event.
- **Regulatory change** to DF sizing.

See [`../12-risk/model-risk.md`](12-risk/model-risk), [`../12-risk/liquidity-risk.md`](12-risk/liquidity-risk).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| CCP margin sim | **NOT PLANNED** |
| Systemic stress library | **PLANNED** research |

---

## Related Models

| Model | Link |
|-------|------|
| CSA / bilateral margin | [`collateral-netting-csa.md`](collateral-netting-csa) |
| SIMM | [`isda-simm-conceptual.md`](isda-simm-conceptual) |
| Exposure | [`counterparty-exposure-measures.md`](counterparty-exposure-measures) |
| FRTB ES | [`frtb-expected-shortfall.md`](frtb-expected-shortfall) |

---

## References

- CPMI-IOSCO Principles for Financial Market Infrastructures (PFMI) (**EXTERNAL REFERENCE**).
- BIS work on CCP resilience and procyclicality (**EXTERNAL REFERENCE**).
- Murphy, D., & Nahai-Williamson, P. CCP default management studies.
- Specific CCP rulebooks (CME, LCH, ICE — **EXTERNAL REFERENCE**).
