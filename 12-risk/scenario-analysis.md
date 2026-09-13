# Scenario Analysis

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Scenarios are structured stories about shocks—not forecasts with probabilities unless you assign them explicitly.

---

## Simple View

**Scenario analysis** asks “what if?” in deliberate prose: equities −20%, IV +15 points, rates +50bp, liquidity haircut doubles. Unlike pure Monte Carlo clouds, scenarios are **hand-crafted or historically replayed** probes that stress specific failure modes.

Robber Baron uses scenarios to audit strategies where narrative risk matters—earnings gaps, policy shocks, correlation one—as complements to probabilistic ensembles.

> **IMPORTANT**
> A scenario without a portfolio revaluation rule (greeks bump vs full reprice) is incomplete.

---

## Practical View

### Scenario types

| Type | Description |
|------|-------------|
| Historical replay | Apply a past window’s returns/vol path |
| Hypothetical | Stylized shocks to risk factors |
| Reverse stress | Search shocks that breach a limit |
| Narrative | Qualitative → quantified mapping |

```mermaid
flowchart LR
  Shock[Factor shocks] --> Reval[Revalue Π]
  Reval --> Table[Scenario P&L table]
  Table --> Review[Research review]
```

### Lab discipline (PLANNED)

1. Catalog named scenarios with versions.  
2. State which underlyings, vols, rates move—and what is held fixed.  
3. Full revaluation for options when feasible.  
4. Separate scenario P&amp;L from probabilistic ES—don’t average apples into oranges silently.  
5. No fake “probability of scenario” unless modeled.

> **WARNING**
> Cherry-picking the one historical week that flatters a strategy is advocacy, not analysis.

> **RESEARCH NOTE**
> Pair each major strategy template with a **minimum scenario pack** (crash, melt-up, vol crush, vol spike).

---

## Mathematical View

Let risk factors \(X\), portfolio map \(\Pi(X)\). A scenario is \(X\mapsto X+\Delta\) or \(X\mapsto \phi(X)\). Loss \(L=-\big(\Pi(X+\Delta)-\Pi(X)\big)\) (mark-to-model).

Probabilistic scenario mixtures \(\sum_j p_j L^{(j)}\) become discrete risk measures—then they are Monte Carlo with a sparse support. Keep the epistemology clear.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Greeks-only for huge moves | Nonlinear error |
| Unstated fixed smile | Wrong options P&amp;L |
| Scenario shopping | Bias |
| No liquidity overlay | Fantasy exits |
| Treating scenarios as MC tails | Category mix |

---

## How Robber Baron Might Use This (PLANNED)

- Scenario packs attached to strategy evaluation reports.  
- Reverse-stress search as research tooling.  
- Cross-link [stress-testing.md](12-risk/stress-testing) and [sensitivity-analysis.md](12-risk/sensitivity-analysis).  
- Keep PLANNED: no live trading directives from scenario tables.

Scenario literacy ≠ profitability.

---

## Related

- [stress-testing.md](12-risk/stress-testing)  
- [sensitivity-analysis.md](12-risk/sensitivity-analysis)  
- [factor-risk.md](12-risk/factor-risk)  
- [../11-monte-carlo/monte-carlo-overview.md](../11-monte-carlo/monte-carlo-overview.md)  
- [risk-overview.md](12-risk/risk-overview)  
