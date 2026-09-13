# Sensitivity Analysis

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`robustness.md`](15-model-validation/robustness), [`../12-risk/sensitivity-analysis.md`](../12-risk/sensitivity-analysis.md), [`../14-backtesting/execution-assumptions.md`](../14-backtesting/execution-assumptions.md)

---

## Simple View

**Sensitivity analysis** systematically varies inputs—parameters, assumptions, data slices—and records how outputs move. It is how Robber Baron intends to expose knife-edge results.

---

## Practical View

### Targets to vary

| Class | Examples |
|-------|----------|
| Model | Depth, regularization, horizons |
| Strategy | Thresholds, rebalance cadence |
| Execution | Spread multiples, latency |
| Data | Start date, winsorization |
| Risk | Vol looksbacks, caps |

### Methods

- One-at-a-time (OAT) grids  
- Morris / elementary effects screening  
- Sobol indices when compute allows  
- Scenario toggles for discrete assumptions  

> **WARNING**
> Sensitivity that is explored until a stable region is *found* and then pre-registered retroactively is snooping. Declare the grid first when claiming confirmatory sensitivity.

---

## Mathematical View

For output \(Y = f(\mathbf{x})\), local sensitivity \(\partial f / \partial x_i\) or finite differences; global sensitivity partitions variance \(\mathrm{Var}(Y)\) among factors. Finance paths are dependent and costly—prefer structured designs over naive huge grids without budget accounting.

---

## Robber Baron use case (PLANNED)

**Intent:** Sensitivity artifacts linked from experiment cards; required for higher tiers when claims depend on contested assumptions (costs, latency).

**Implementation status:** **PLANNED**.

---

## Related pages

- [`stress-testing.md`](15-model-validation/stress-testing)  
- [`uncertainty.md`](15-model-validation/uncertainty)  

---

*Turn the knobs on purpose—before the market turns them for you.*
