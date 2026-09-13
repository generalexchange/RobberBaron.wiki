# Payoff Functions

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

A **payoff function** maps the underlying’s terminal level (or path) to cash at exercise/settlement. Plotting payoff vs \(S_T\) is the first lab diagram for any structure. Premium paid/received shifts the plot vertically; financing and dividends shift economics further.

Robber Baron’s strategy layer (**PLANNED**) is essentially: compose payoff functions, then push a forecast measure through them with Monte Carlo.

---

## Practical View

### Taxonomy

| Type | Depends on | Examples |
|------|------------|----------|
| European vanilla | \(S_T\) only | Call, put |
| American | Stopping time + \(S_\tau\) | Equity listed options |
| Path-dependent | \(S_{[0,T]}\) | Barriers, Asians, lookbacks |
| Multi-asset | \((S^{(1)},\ldots,S^{(d)})\) | Baskets, spreads |

```mermaid
flowchart TB
  g[Payoff g] --> E[European g of S_T]
  g --> A[American optimal stop]
  g --> P[Path g of trajectory]
  g --> M[Multi-asset g]
```

### Lab: building a payoff diagram

1. Fix legs: \(\pm\) calls/puts at strikes \(K_i\), quantities \(q_i\), premiums \(p_i\).  
2. Terminal payoff (European): \(\sum_i q_i\,g_i(S_T)\).  
3. Net P&amp;L: terminal payoff minus compounded net premium (state convention).  
4. Mark breakevens where net P&amp;L = 0.  
5. Annotate max profit / max loss **under the assumed payoff model** (assignment, pin risk, and gaps can break textbook maxes).

> **IMPORTANT**
> Textbook payoff diagrams assume held to expiry with no early assignment and no corporate actions. Robber Baron research protocols must label those assumptions.

---

## Mathematical View

### Linear combination of vanillas

\[
g(S_T) = \sum_{i=1}^{n} q_i\,\psi_i(S_T; K_i),\qquad
\psi_i \in \{(S_T-K)^+,(K-S_T)^+\}.
\]

Cash settlement at \(T\): \(\Pi = g(S_T) - \sum_i q_i\,p_i\,e^{rT}\) (one financing convention among many).

### Path functionals (examples)

- **Asian (arithmetic):** \(g = \bigl(\tfrac{1}{m}\sum_{j=1}^{m} S_{t_j} - K\bigr)^+\).  
- **Up-and-out call:** \(g = (S_T-K)^+\mathbf{1}_{\{\sup_t S_t < B\}}\).  
- **Lookback:** depends on \(\sup\) or \(\inf\) of path.

### Expectation under a research measure

If \(\hat{\mathbb{P}}\) is a forecast measure over paths:

\[
\mathbb{E}^{\hat{\mathbb{P}}}[\Pi] = \int \Pi(\omega)\,\hat{\mathbb{P}}(d\omega),
\]

estimated by Monte Carlo:

\[
\hat{\mu}_K = \frac{1}{K}\sum_{k=1}^{K}\Pi(\omega^{(k)}).
\]

This is **not** a Black–Scholes price unless \(\hat{\mathbb{P}}\) is replaced by the pricing measure and discounting is applied correctly.

> **RESEARCH NOTE**
> Separating *pricing payoff expectations* from *strategy P&amp;L expectations under forecasts* is mandatory in Robber Baron result objects (**PLANNED** schema).

---

## Related

- [calls-and-puts.md](09-options/calls-and-puts)  
- [barrier-options.md](09-options/barrier-options)  
- [exotic-options.md](09-options/exotic-options)  
- [../11-monte-carlo/ml-monte-carlo.md](../11-monte-carlo/ml-monte-carlo.md)  
