# Conditional Probability

> **Status:** RESEARCH / PLANNED conditioning contracts in forecast APIs. Not implemented as code in this repository.
>
> Brand: **Robber Baron**. Companions: [`probability.md`](04-statistics/probability), [`bayesian-statistics.md`](04-statistics/bayesian-statistics), [`regression.md`](04-statistics/regression), [`../07-financial-machine-learning/leakage.md`](../07-financial-machine-learning/leakage.md).

---

## Simple View

Unconditional probability answers: “How often does \(A\) happen?”  
Conditional probability answers: “How often does \(A\) happen **when we already know \(B\)**?”

Almost every trading claim is conditional: given today’s vol, today’s news embedding, today’s order-flow imbalance—*then* what about tomorrow’s return?

> **IMPORTANT**
> Conditioning is only valid on information that was **available** at decision time. Conditioning on tomorrow’s newspaper is not forecasting; it is leakage. See point-in-time rules in Floppydisk docs and [`../07-financial-machine-learning/leakage.md`](../07-financial-machine-learning/leakage.md).

---

## Practical View

### Language that forces honesty

Write forecasts as:

\[
P\big(Y_{t+h}\in \cdot \,\big|\, \mathcal{I}_t\big)
\]

and **enumerate** what sits in \(\mathcal{I}_t\): lags of returns, features with publication lags, model states.

### Common finance conditionings

| Conditioning event / σ-field | Typical target |
|------------------------------|----------------|
| Past returns / vol | Next return or vol |
| Regime proxy | Conditional Sharpe folklore |
| Earnings date proximity | Jump risk |
| Market open/close auction flags | Intraday patterns |
| “Similar historical states” (RAG) | Analog forecasts—see [`../08-rag-cag/similarity-search.md`](../08-rag-cag/similarity-search.md) |

### Pitfalls in practice

- **Confounding:** \(P(Y\mid X)\) is not causal \(P(Y\mid do(X))\)—see [`../07-financial-machine-learning/causality-vs-prediction.md`](../07-financial-machine-learning/causality-vs-prediction.md).  
- **Sparse bins:** Conditioning on rare events → noisy empirical conditionals.  
- **Selection:** Estimating \(P(\text{success}\mid \text{published strategy})\) is not \(P(\text{success})\).  

---

## Mathematical View

### Definition

For \(P(B)>0\),

\[
P(A\mid B) = \frac{P(A\cap B)}{P(B)}.
\]

### Bayes’ rule (bookkeeping form)

\[
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}.
\]

With a partition \(\{A_i\}\):

\[
P(B)=\sum_i P(B\mid A_i)P(A_i).
\]

This is not magic—it is rearranging joint probability. Bayesian statistics elevates the same identity to belief updating ([`bayesian-statistics.md`](04-statistics/bayesian-statistics)).

### Conditional density

For continuous pair \((X,Y)\) with joint density \(f_{X,Y}\),

\[
f_{Y\mid X}(y\mid x)=\frac{f_{X,Y}(x,y)}{f_X(x)}, \quad f_X(x)>0.
\]

Regression functions:

\[
m(x)=\mathbb{E}[Y\mid X=x]=\int y\, f_{Y\mid X}(y\mid x)\,dy.
\]

### Filtrations

In discrete time, information grows: \(\mathcal{F}_t \subset \mathcal{F}_{t+1}\). A process adapted to \(\{\mathcal{F}_t\}\) does not see the future. Martingales formalize “fair game given current info.” Forecasting ethics is filtration ethics.

### Conditional independence

\(X \perp Y \mid Z\) means \(P(X\in\cdot\mid Y,Z)=P(X\in\cdot\mid Z)\). Graphical models and many ML assumptions lean on this—rarely literally true in markets, sometimes useful as approximation.

---

## Financial applications

- Feature-defined conditionals for ML inputs  
- Regime-conditional performance reporting (with honesty about regime labels)  
- Bayesian updating of thesis probabilities when news arrives  
- Similarity search as nonparametric conditional memory  

---

## Failure modes

1. Conditioning on labels built with future barriers incorrectly timestamped.  
2. Stacking so many conditions that each bucket has five observations.  
3. Reporting only the conditional mean that looks best after searching many \(B\)'s (multiple testing—[`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md)).  
4. Treating \(P(A\mid B)\) as stable across decades.

---

## Robber Baron use case (PLANNED)

**Intent:** Forecast objects carry an explicit \(\mathcal{I}_t\) manifest (feature set id + dataset version). Evaluation refuses results that condition on unavailable fields.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`bayesian-statistics.md`](04-statistics/bayesian-statistics)  
- [`regression.md`](04-statistics/regression)  
- [`../02-floppydisk/point-in-time-data.md`](../02-floppydisk/point-in-time-data.md)  
- [`../08-rag-cag/similarity-search.md`](../08-rag-cag/similarity-search.md)  

---

*Condition on what you knew. Not on what you wish you had known.*
