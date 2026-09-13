# Probability

> **Status:** RESEARCH foundations / PLANNED probabilistic forecast contracts. No runtime probability engine is implemented in this repository.
>
> Brand: **Robber Baron**. Companions: [`distributions.md`](04-statistics/distributions), [`conditional-probability.md`](04-statistics/conditional-probability), [`bayesian-statistics.md`](04-statistics/bayesian-statistics), [`../00-overview/philosophy.md`](../00-overview/philosophy.md).

---

## Simple View

Probability is disciplined uncertainty.

A **random experiment** has outcomes; a **probability** assigns weight to events built from those outcomes. A **random variable** turns outcomes into numbers we can compute with. A **distribution** says how those numbers tend to fall.

In Robber Baron language: a forecast is not a single price. It is—when the stack is honest—a **probability law over future observables** given an information set \(\mathcal{I}_t\).

> **IMPORTANT**
> “80% confident” in product copy is meaningless unless it maps to a calibrated probability or a clearly defined interval procedure. See [`../07-financial-machine-learning/calibration.md`](../07-financial-machine-learning/calibration.md) (PLANNED).

---

## Practical View

### Objects a researcher must name

| Object | Plain meaning | Finance example |
|--------|---------------|-----------------|
| Outcome \(\omega\) | One realized world | One path of prices |
| Event \(A\) | Set of outcomes | “Daily return < −2%” |
| \(P(A)\) | Weight of that set | Historical frequency *or* model probability |
| Random variable \(X\) | Numeric summary of \(\omega\) | Log return, volume, IV |
| Expectation \(\mathbb{E}[X]\) | Probability-weighted average | Mean of predictive distribution |
| Conditional law | Law given information | \(P(R_{t+1}\le r \mid \mathcal{I}_t)\) |

### Two cultures (both needed)

1. **Frequentist operationalism** — probability as long-run frequency under a stable mechanism; intervals and tests control error rates ([`confidence-intervals.md`](04-statistics/confidence-intervals), [`hypothesis-testing.md`](04-statistics/hypothesis-testing)).  
2. **Bayesian belief updating** — probability as coherent degrees of belief updated by data ([`bayesian-statistics.md`](04-statistics/bayesian-statistics)).

Robber Baron does not pick a religion. It picks **contracts**: every numeric claim must declare which culture produced it and what would falsify it.

> **WARNING**
> Mixing “Bayesian posterior probability of up-move” with “frequentist 95% confidence that the mean is positive” in one dashboard without labels is how teams confuse themselves into overtrading.

### Random variables in market work

- Discrete: up/down labels, count of limit-order arrivals  
- Continuous: returns, spreads, durations  
- Mixed: zero-inflated volumes, jumps with continuous diffusion between  

Always state the **clock**: calendar time, event time, volume time ([`../03-market-data/bars.md`](../03-market-data/bars.md)).

---

## Mathematical View

### Probability space

A probability space is a triple \((\Omega, \mathcal{F}, P)\) where:

- \(\Omega\) is the sample space  
- \(\mathcal{F}\) is a \(\sigma\)-algebra of events  
- \(P: \mathcal{F}\to[0,1]\) is countably additive with \(P(\Omega)=1\)

For discrete teaching examples, \(\Omega\) is finite and \(\mathcal{F}=2^\Omega\). For continuous returns, we work on Borel sets of \(\mathbb{R}\) (or \(\mathbb{R}^d\)).

### Random variables and laws

A random variable \(X: \Omega \to \mathbb{R}\) (measurable) induces a law \(P_X\) on \(\mathbb{R}\):

\[
P_X(B) = P(X^{-1}(B)).
\]

CDF: \(F_X(x) = P(X \le x)\). If absolutely continuous, density \(f_X\) satisfies \(F_X(x)=\int_{-\infty}^x f_X(t)\,dt\).

### Expectation

For non-negative \(X\), \(\mathbb{E}[X] = \int_\Omega X\,dP\) (Lebesgue). For integrable \(X\), same with decomposition into positive/negative parts.

Linearity always: \(\mathbb{E}[aX+bY]=a\mathbb{E}[X]+b\mathbb{E}[Y]\) when defined—**no independence required**.

Independence of \(X,Y\): \(P(X\in A, Y\in B)=P(X\in A)P(Y\in B)\) for measurable \(A,B\). Then \(\mathbb{E}[XY]=\mathbb{E}[X]\mathbb{E}[Y]\) when expectations exist.

### Variance and moments

\[
\mathrm{Var}(X)=\mathbb{E}[(X-\mathbb{E}[X])^2]=\mathbb{E}[X^2]-(\mathbb{E}[X])^2
\]

when second moments exist. Financial returns often strain higher-moment existence—see Cont (2001) stylized facts discussion in the literature.

### Convergence modes (names you will need)

- **In probability:** \(X_n \xrightarrow{P} X\)  
- **Almost surely:** \(X_n \xrightarrow{a.s.} X\)  
- **In distribution:** \(X_n \Rightarrow X\) (weak convergence)  
- **In \(L^p\):** \(\mathbb{E}|X_n-X|^p\to 0\)

Central limit theorems speak in distributional convergence of normalized sums; bootstrap validity theorems do too ([`bootstrap.md`](04-statistics/bootstrap)).

### Conditional expectation (preview)

\(\mathbb{E}[Y\mid \mathcal{G}]\) is the \(\mathcal{G}\)-measurable random variable that best approximates \(Y\) in \(L^2\) (when square-integrable). Regression is estimation of \(\mathbb{E}[Y\mid X=x]\) under modeling assumptions ([`regression.md`](04-statistics/regression), [`conditional-probability.md`](04-statistics/conditional-probability)).

---

## Financial applications

| Application | Probability object |
|-------------|-------------------|
| Directional forecast | \(P(R_{t+h}>0\mid\mathcal{I}_t)\) |
| Distributional forecast | Full predictive CDF / quantiles |
| Risk | Tail probabilities, expected shortfall under a measure |
| Monte Carlo | Sampling from a specified measure (model risk remains) |
| Strategy | Decision rules as functionals of predictive laws |

Architecture intent: ML produces forecast structure, not trade oracles—see [`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md).

---

## Failure modes

1. Treating historical frequency as the physical measure forever (non-stationarity).  
2. Confusing subjective probability with calibrated frequency without checking.  
3. Writing \(P(\text{profit})\) without defining costs, fills, and horizon.  
4. Assuming independence across days because formulas are prettier that way.  
5. Infinite-moment folklore—using variance-based tools when variance may be unstable.

---

## Robber Baron use case (PLANNED)

**Intent:** All forecast APIs speak in random-variable / distribution contracts: named target, horizon, conditioning information, measure type (predictive posterior vs plug-in frequentist).

**Implementation status:** **PLANNED**.

---

## Computational cost

Representing laws: parametric \(O(1)\) summaries; empirical measures \(O(n)\); particle / MC approximations scale with particles × path cost. Cost is dominated by *what* you sample, not by Kolmogorov axioms.

---

## Related pages

- [`distributions.md`](04-statistics/distributions)  
- [`conditional-probability.md`](04-statistics/conditional-probability)  
- [`bayesian-statistics.md`](04-statistics/bayesian-statistics)  
- [`../07-financial-machine-learning/probability-forecasting.md`](../07-financial-machine-learning/probability-forecasting.md)  

---

*Name the space. Name the measure. Name what you do not know.*
