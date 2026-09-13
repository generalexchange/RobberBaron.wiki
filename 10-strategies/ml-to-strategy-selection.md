# ML → Strategy Selection

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Critical architecture page** — aligns with [ADR-008](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md).

---

## Simple View

Machine learning in Robber Baron answers: **“Given what we know, what is the distribution of future quantities?”**  
It does **not** answer: **“Buy or sell?”**

The only sanctioned pipeline is:

```text
ML → forecast distribution → strategy candidates → Monte Carlo → risk → score
```

Any shortcut that maps model logits directly to orders is an architectural defect.

---

## Practical View

### Allowed pipeline

```mermaid
flowchart TB
  X[Features / context] --> ML[Model]
  ML --> F[Forecast distribution F-hat]
  F --> Cand[Candidate strategies]
  Cand --> MC[Monte Carlo paths]
  MC --> Risk[Risk metrics]
  Risk --> Score[Research score]
  Score --> Result[ResearchResult artifact]
```

### Forbidden pipeline

```mermaid
flowchart LR
  ML[Model] -->|FORBIDDEN| BS[Buy / Sell]
```

### Why the long path exists

| Step | What it preserves |
|------|-------------------|
| Forecast distribution | Uncertainty, horizons, multi-asset structure |
| Candidates | Explicit payoff hypotheses |
| Monte Carlo | Nonlinear pathwise outcomes |
| Risk | Tails, constraints, drawdowns |
| Score | Comparable research ranking under a stated \(\Phi\) |

> **IMPORTANT**
> A high score under \(\Phi\) is **not** profitability. It is “preferred under this objective, data, and protocol.” Verification of engineering correctness ≠ economic edge.

### Lab acceptance tests for research results (PLANNED)

1. Forecast object present and versioned.  
2. At least one alternative strategy or baseline.  
3. MC metadata: seeds, \(K\), dynamics assumptions.  
4. Risk section with tail metrics—not only mean P&amp;L.  
5. No claim of live performance from docs alone.

---

## Mathematical View

Let \(f_\theta\) produce a predictive object \(\hat{F}_{t,h}\). Candidate set \(\mathcal{C}(\hat{F}, \mathcal{I}_t)\). For each \(\pi\in\mathcal{C}\),

\[
\{\Pi^{(k)}(\pi)\}_{k=1}^{K} \sim \mathrm{MC}(\hat{F},\pi),
\qquad
s(\pi)=\Phi\big(\{\Pi^{(k)}\}\big).
\]

Selection:

\[
\pi^\star \in \arg\max_{\pi\in\mathcal{C}} s(\pi)
\quad\text{subject to risk constraints } R(\pi)\in\mathcal{A}.
\]

\(\pi^\star\) is a **research choice under \(\Phi\)**, not a trading instruction.

> **RESEARCH NOTE**
> If a product UI needs a simple action, General.exchange (**EXTERNAL**) may map scores to UX—but Robber Baron’s native object remains the scored research artifact.

---

## Related

- [forecast-distributions.md](10-strategies/forecast-distributions)  
- [strategy-selection-engine.md](10-strategies/strategy-selection-engine)  
- [objective-functions.md](10-strategies/objective-functions)  
- [../11-monte-carlo/ml-monte-carlo.md](../11-monte-carlo/ml-monte-carlo.md)  
