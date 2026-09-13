# Corporate Actions

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** via Floppydisk (critical path for equities/options)  
> **Brand:** Robber Baron

---

## Purpose

**Corporate actions** change what a security *is*: splits, dividends, rights, mergers, spinoffs, special distributions, and more. They are the difference between a coherent return series and a haunted one — and a leading source of look-ahead when announcement vs effective times are collapsed.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | The security mutates; history must say how |
| **L2** | Event types, clocks, adjustment policies |
| **L3** | Options deliverables, leakage, incomplete events |

---

## 1. L1 — Intuition

If a stock splits 2-for-1, yesterday’s \$100 print and today’s \$50 print are not a −50% disaster. Without corporate-action logic, Robber Baron will “discover” catastrophic alpha that is only arithmetic ignorance.

> **Callout:** Corporate actions are not a preprocessing footnote. They are first-class PIT events.

---

## 2. L2 — Event anatomy

Every action Robber Baron consumes should eventually carry:

| Field | Role |
|-------|------|
| Entity id | Who is affected |
| Action type | Split, cash div, stock div, merger, … |
| Announcement `available_at` | When terms became knowable |
| Ex / record / pay / effective dates | Cashflow & trading semantics |
| Terms | Ratio, cash amount, election options |
| Status / revision | Preliminary vs final terms |
| Source lineage | Provenance |

```mermaid
flowchart LR
  ANN[Announcement available_at] --> KNOW[Eligible knowledge]
  EFF[Effective / ex date] --> TRADE[Trading semantics change]
  KNOW --> POL[Adjustment policy_version]
  TRADE --> POL
  POL --> ADJ[Adjusted history / CMS]
  POL --> OPT[Options deliverable updates]
```

---

## 3. Adjustment policies

Robber Baron should not worship a single vendor “adj close.” Policies must be versioned:

| Policy choice | Example question |
|---------------|------------------|
| Price return vs total return | Are dividends reinvested in the series? |
| Special dividends | Adjust or treat as cash event? |
| Spinoffs | Price allocation method? |
| Mergers | Cash vs stock terms; when switch entity? |

CMS keys include `policy_version` ([../02-floppydisk/canonical-market-state.md](../02-floppydisk/canonical-market-state.md)).

---

## 4. Options and derivatives impact

Splits and some mergers change option contract specifications (strike, multiplier, deliverable). Using post-action specs before they were knowable — or ignoring them after — breaks strategy P&amp;L.

---

## 5. L3 — Pitfalls and leakage

| Pitfall | Effect |
|---------|--------|
| Applying future split terms historically without announcement clock | Look-ahead smoothness |
| Missing delisting / bankruptcy actions | Survivorship |
| Cash M&amp;A rumors as final terms | Overconfident payoffs |
| Inconsistent vendor ratios | Train/serve skew |
| Dividends in price-return studies labeled as total return | Wrong utility |

> **Anti-pattern:** “We’ll just use adjusted close from the CSV” with no announcement timeline and no policy id.

---

## 6. Testing intent

- Rebuild returns with/without each action class; inspect spikes.  
- Compare first-announced terms vs final terms under PIT.  
- Verify options chains’ contract ids across ex-dates.  

---

## 7. Related

- [equities.md](03-market-data/equities)  
- [options.md](03-market-data/options)  
- [../02-floppydisk/point-in-time-data.md](../02-floppydisk/point-in-time-data.md)  
- [../02-floppydisk/historical-data.md](../02-floppydisk/historical-data.md)  
