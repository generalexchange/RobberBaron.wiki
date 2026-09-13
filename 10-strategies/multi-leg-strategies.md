# Multi-Leg Strategies

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Composition for evaluation research—not trade advice. Verification ≠ profitability.

---

## Simple View

**Multi-leg strategies** combine multiple options (and possibly underlying/cash) into one payoff recipe. Complexity grows faster than intuition: margin, assignment, partial fills, and Greek aggregation all become research hazards.

---

## Practical View

### Composition principles (lab)

1. Every leg has PIT identity and ratio.  
2. Net premium and max loss computed under stated exercise assumptions.  
3. Operational policy: what if one leg fills?  
4. Risk: package Greeks ≠ risk under jumps.  
5. Prefer defined-risk packages when evaluating short convexity—still not “safe.”

```mermaid
flowchart TB
  Atoms[Calls / puts / stock / cash] --> Package[Multi-leg π]
  Package --> Rules[Entry / exit / roll / exercise]
  Rules --> MC[Monte Carlo]
  MC --> Risk[Package risk]
```

### Failure modes unique to multi-leg

| Failure | Why |
|---------|-----|
| Legging risk | Partial fills create unintended naked risk |
| Assignment asymmetry | One short leg assigned |
| Margin models differ | Broker vs research engine |
| Overfitting strike grids | Multiple testing |

> **WARNING**
> A beautiful payoff cartoon with four legs can hide unbounded interim risk under American assignment.

### How Robber Baron might evaluate (PLANNED)

- Strategy schema with leg atomicity flags.  
- Stress partial assignment and mid-structure marks.  
- Rank packages with cost models that charge per leg.  
- Require baselines (fewer legs) before accepting complexity.

---

## Mathematical View

\[
\Pi = \sum_{\ell=1}^{L} q_\ell\,\mathrm{CF}_\ell - \mathrm{Costs}(\mathbf{q}).
\]

Constraints \(\mathbf{q}\in\mathcal{Q}\) (integer contracts, margin). Search over \(\mathcal{Q}\) is combinatorial—regularize.

---

## Related

- [strategy-engine.md](10-strategies/strategy-engine)  
- [vertical-spreads.md](10-strategies/vertical-spreads)  
- [iron-condor.md](10-strategies/iron-condor)  
- [objective-functions.md](10-strategies/objective-functions)  
