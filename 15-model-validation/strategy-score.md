# Strategy Score

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../10-strategies/objective-functions.md`](../10-strategies/objective-functions.md), [`economic-validation.md`](15-model-validation/economic-validation), [`verification.md`](15-model-validation/verification)

---

## Simple View

A **strategy score** is a versioned functional that summarizes evaluation evidence for ranking and research triage. It is explicitly **not** a predicted return and **not** a guarantee.

> **IMPORTANT**
> Robber Baron will not publish a fake universal formula with pretend weights as if it were physics. When a score exists, its version, inputs, and limitations will be documented.

---

## Practical View — Design principles (intent)

1. **Multi-input** — skill vs baseline, risk, cost stress, complexity, multiplicity haircut.  
2. **Versioned** — `strategy_score@vN`.  
3. **Protocol-bound** — incomparable across different assumption sets without bridge.  
4. **Uncertainty-aware** — prefer intervals or fold distributions over one glamorous scalar.  
5. **Disclaimer-coupled** — display beside verification tier and non-profitability notice.

### Illustrative decomposition (NOT implemented; NOT calibrated numbers)

```text
Score_vN ~ f(
  economic_delta_vs_baseline,
  risk_penalties,
  robustness_terms,
  complexity_tax,
  search_haircut
)
```

No coefficients are asserted here. Any future coefficients are policy artifacts subject to change and scrutiny.

> **WARNING**
> Optimizing directly for the score without understanding components recreates overfitting with a new objective.

---

## Mathematical View

\(\mathrm{Score}_v(\pi; E) = f_v(\Phi_1,\ldots,\Phi_m, \mathfrak{C}, M, \ldots)\) where \(E\) is evidence. Monotonicity and units must be defined per version. Cross-version numerical equality is not assumed.

---

## Robber Baron use case (PLANNED)

**Intent:** Marketplace ranking may use scores only with tier filters and disclaimers; low tiers may omit scores entirely.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`strategy-card-template.md`](15-model-validation/strategy-card-template)  
- [`../17-strategy-marketplace/marketplace-economics.md`](../17-strategy-marketplace/marketplace-economics.md)  

---

*A score is a lens—not an oracle.*
