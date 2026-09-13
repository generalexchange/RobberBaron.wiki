# Stress Testing

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Stress tests explore severe what-ifs under modeling assumptions—they are not certifications of survival.

---

## Simple View

**Stress testing** pushes portfolios and strategies into harsh regimes: market crashes, liquidity droughts, vol storms, rate spikes—often beyond recent experience. It is deliberately adversarial. Where VaR summarizes a law you believe, stress asks whether you survive laws you fear.

Robber Baron research uses stress to puncture complacent short-premium and leverage narratives.

> **IMPORTANT**
> Severity without a clear shock definition is theater. Severity with fantasy liquidity is worse.

---

## Practical View

### Design choices

| Choice | Questions |
|--------|-----------|
| Scope | Single name, book, multi-asset |
| Mechanism | Factor shocks, path replay, param stress |
| Revaluation | Full vs approximate |
| Second-round | Margin, assignment, forced de-lever |
| Output | P&amp;L, ES, breach flags, time-to-ruin |

```mermaid
flowchart TB
  Base[Base book] --> Stress[Apply stress set]
  Stress --> Reval[Revalue]
  Reval --> Second[Optional second-round effects]
  Second --> Report[Stress report]
```

### Lab pack (PLANNED)

1. Maintain versioned stress libraries.  
2. Run stresses on every candidate strategy template.  
3. Include vol-up/down and spot crash/melt-up for options.  
4. Apply spread widening overlays.  
5. Refuse to average stress P&amp;L into “expected return.”

> **WARNING**
> Passing yesterday’s stress after fitting to it is not resilience.

> **RESEARCH NOTE**
> Distinguish **parametric stress** (inflate \(\sigma\)) from **scenario stress** (set spot to \(X\)). Both useful; don’t conflate.

---

## Mathematical View

Stress map \(\mathcal{S}\) sends model parameters or states \((\theta,X)\mapsto(\theta',X')\). Loss \(L_{\mathcal{S}}=-\Delta\Pi\). A stress battery \(\{\mathcal{S}_j\}\) induces a set of losses; research summaries use maxima, counts of breaches, or worst-\(k\) averages—without pretending they are probabilistic ES unless probabilities are assigned.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Too mild | False comfort |
| Too arbitrary | Unactionable |
| No second-round | Missed cascades |
| Greeks-only | Nonlinear miss |
| Training on the stress | Overfit resilience |

---

## How Robber Baron Might Use This (PLANNED)

- Gate strategy research reports on completing a minimum stress pack.  
- Combine with [scenario-analysis.md](12-risk/scenario-analysis) and [liquidity-risk.md](12-risk/liquidity-risk).  
- Feed stressed generators into MC for hybrid probabilistic stress.  
- Status remains RESEARCH / PLANNED—not a broker risk system claim.

Surviving model stress ≠ profitability.

---

## Related

- [scenario-analysis.md](12-risk/scenario-analysis)  
- [tail-risk.md](12-risk/tail-risk)  
- [liquidity-risk.md](12-risk/liquidity-risk)  
- [model-risk.md](12-risk/model-risk)  
- [risk-overview.md](12-risk/risk-overview)  
