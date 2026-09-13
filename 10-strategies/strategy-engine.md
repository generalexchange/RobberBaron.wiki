# Strategy Engine

> **Status:** PLANNED (conceptual schema only)  
> **Brand:** Robber Baron  
> **Code:** None. This documents intended interfaces for future implementation.

---

## Simple View

A **Strategy** in Robber Baron is a **decision rule + payoff recipe** under constraints—not a marketing name and not a guaranteed edge. The strategy engine (**PLANNED**) instantiates candidates, binds them to market contracts, and emits objects consumable by Monte Carlo and risk.

> **IMPORTANT**
> Strategies are for **evaluation research**. Listing a structure here does not recommend trading it.

---

## Practical View

### Conceptual schema (ILLUSTRATIVE)

```text
Strategy {
  id, name, version,
  underliers[],          # what it references
  legs[],                # option/stock/cash legs
  entry_rules,           # when a candidate is eligible
  exit_rules,            # time, stop, roll, exercise policy
  constraints,           # capital, margin, liquidity, greek caps
  cost_model_ref,        # fees, spread, borrow
  forecast_binding,      # which forecast object drives evaluation
  metadata               # research tags, not performance claims
}

Leg {
  instrument_ref | template,  # PIT contract or strike rule
  qty, side,                  # +1 long / -1 short
  ratio
}
```

```mermaid
flowchart TB
  F[Forecast distribution] --> Gen[Candidate generator]
  Chain[PIT chain] --> Gen
  Gen --> Strat[Strategy instances]
  Strat --> MC[Monte Carlo]
  MC --> Risk[Risk functionals]
  Risk --> Score[Score / rank ILLUSTRATIVE]
```

### Engine responsibilities (PLANNED)

1. Validate leg completeness and contract identity.  
2. Expand templates (e.g. “45Δ call”) into PIT strikes.  
3. Attach cost and assignment models.  
4. Hand off pathwise P&amp;L functions to MC.  
5. Refuse to emit buy/sell without forecast + MC + risk sections in research results.

> **WARNING**
> Do not invent LIVE/DEMO/RESEARCH runtime modes in code docs unless proposed as design—and labeled as such. Prefer a single research evaluation pipeline first.

---

## Mathematical View

A strategy \(\pi\) maps information and paths to holdings and cashflows:

\[
\Pi(\omega;\pi) = \sum_{\ell} q_\ell\,\mathrm{CF}_\ell(\omega) - \mathrm{Costs}(\omega;\pi).
\]

Evaluation studies the law of \(\Pi\) under a forecast measure \(\hat{\mathbb{P}}\):

\[
\mathcal{L}_{\hat{\mathbb{P}}}(\Pi(\cdot;\pi)).
\]

Scores \(\Phi(\mathcal{L})\) are research functionals—see [objective-functions.md](10-strategies/objective-functions).

---

## Related

- [ml-to-strategy-selection.md](10-strategies/ml-to-strategy-selection)  
- [strategy-selection-engine.md](10-strategies/strategy-selection-engine)  
- [../11-monte-carlo/ml-monte-carlo.md](../11-monte-carlo/ml-monte-carlo.md)  
