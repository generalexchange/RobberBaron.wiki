# Production Risk Controls

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`institutional-research-lifecycle.md`](institutional-research-lifecycle), [`../12-risk/risk-overview.md`](12-risk/risk-overview), [`../26-policies/brokerage-boundary.md`](26-policies/brokerage-boundary)

---

## Executive Summary

**Production risk controls** limit damage from model error, data failures, and operational incidents. Controls include **position limits**, **kill switches**, **stale-data detection**, reconciliation, and escalation paths. Limits reduce probability of extreme loss; they **do not guarantee** bounded losses in all scenarios.

> **CONCEPTUAL**  
> Robber Baron documents control patterns for planned execution integration — not live brokerage.

---

## Control Stack

```mermaid
flowchart TB
  PRE[Pre-trade checks] --> ORD[Order submission]
  ORD --> POST[Post-trade reconciliation]
  DATA[Data quality monitors] --> PRE
  DATA --> KILL[Kill switch]
  LIM[Limits engine] --> PRE
  LIM --> KILL
  KILL --> HALT[Halt trading flatten optional]
```

---

## Kill Switches

Automatic halt triggers (examples):

| Trigger | Action |
|---------|--------|
| Stale price > threshold | Block new orders |
| P&L drawdown > limit | Halt strategy |
| Reconciliation break | Halt + alert |
| Duplicate order detected | Cancel + halt |
| Volatility circuit | Reduce or halt |

**Human override** requires separation of duties and audit log.

---

## Limits

| Limit type | Example |
|------------|---------|
| Position notional | Max $ per name |
| Gross / net exposure | Book level |
| Concentration | Max weight per sector |
| Order size | Max shares per clip |
| Price collar | Reject if far from reference |
| Turnover | Daily max |

Limits are **hard** (reject) or **soft** (alert).

---

## Stale Data Detection

For each feed $i$, track age:

$$
\text{age}_i = t_{\text{now}} - t_{\text{last update},i}
$$

Alert if $\text{age}_i > \tau_i$. Use **heartbeat** messages for streaming feeds.

Macro: block signals if release not yet in PIT store.

---

## Reconciliation

- **Internal:** model positions vs risk system
- **External:** broker statements vs internal ledger
- **Cash / margin:** collateral vs requirements

Breaks escalate per runbook.

---

## Incident Response

1. Detect (automated or human)
2. Contain (kill switch)
3. Diagnose (logs, provenance)
4. Remediate
5. Postmortem (blameless, artifact update)

---

## Failure Modes

- Kill switch **too slow** in gap events
- Limits calibrated on calm-period vol
- **Alert fatigue** — ignored stale warnings
- Manual override without documentation
- Single point of failure in limits server

---

## Robber Baron Integration (PLANNED)

- Control plane spec in architecture ADRs
- Simulated kill-switch tests in backtest stress
- Never bypass controls in "research mode" on production feeds

---

## References

- SEC / exchange market access rule concepts (**EXTERNAL**, jurisdictional)
- Companion: [`institutional-research-lifecycle.md`](institutional-research-lifecycle)
