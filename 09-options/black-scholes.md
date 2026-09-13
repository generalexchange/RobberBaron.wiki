# Black–Scholes

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Note:** Original exposition for this repo—assumptions, formula, limitations. Not a substitute for primary literature.

---

## Simple View

The **Black–Scholes–Merton** framework gives a closed-form price for European calls and puts when the underlying follows geometric Brownian motion with constant volatility, markets are frictionless, and continuous hedging is possible. It is the **lingua franca** for quoting via implied vol—and a **wrong-but-useful** baseline for research.

Robber Baron may implement BS as a marking/IV engine (**PLANNED**). BS is not the claim that markets are lognormal.

---

## Practical View

### Assumption checklist (lab)

| Assumption | Reality check |
|------------|---------------|
| Lognormal diffusion, constant \(\sigma\) | Smiles, jumps, stochastic vol |
| Continuous trading, no frictions | Spreads, impact, gaps |
| Constant \(r,q\) | Curves, borrow, discrete dividends |
| European exercise | Many listed options are American |
| No arb, complete market | Incomplete in practice |

```mermaid
flowchart TB
  Assum[BS assumptions] --> PDE[BS PDE]
  PDE --> Formula[Closed form C,P]
  Formula --> IV[Invert to IV]
  Reality[Market reality] --> Limits[Known limitations]
  Limits --> Alts[SV / jumps / trees / MC]
```

> **WARNING**
> Teaching BS Greeks as “the” risk of an American single-name option with discrete dividends is a category error unless adjusted.

---

## Mathematical View

### Dynamics (risk-neutral)

\[
dS_t = (r-q)S_t\,dt + \sigma S_t\,dW_t^{\mathbb{Q}}.
\]

### Call formula

\[
C = S e^{-q\tau} N(d_1) - K e^{-r\tau} N(d_2),
\]

where

\[
\begin{aligned}
d_1 &= \frac{\ln(S/K)+(r-q+\tfrac{1}{2}\sigma^2)\tau}{\sigma\sqrt{\tau}},\\
d_2 &= d_1 - \sigma\sqrt{\tau},
\end{aligned}
\]

and \(N\) is the standard normal CDF. Put via parity:

\[
P = K e^{-r\tau} N(-d_2) - S e^{-q\tau} N(-d_1).
\]

### PDE

\[
\frac{\partial V}{\partial t} + (r-q)S\frac{\partial V}{\partial S} + \tfrac{1}{2}\sigma^2 S^2\frac{\partial^2 V}{\partial S^2} - rV = 0,
\]

with terminal \(V(T,S)=g(S)\).

### Limitations (research language)

1. **Distributional:** Real returns exhibit fat tails, skewness, heteroskedasticity.  
2. **Hedging:** Continuous delta hedging is an idealization; discrete hedging leaves error proportional to gamma and realized variance path.  
3. **Vol:** Constant \(\sigma\) cannot generate observed smiles without making \(\sigma=\sigma(K,T)\) an inconsistent “constant.”  
4. **Rates/dividends:** Discrete dividends break the simple formula; escrowed/implied dividend methods are approximations.  
5. **American feature:** BS European formula is not the American value.  
6. **Epistemic:** A perfect BS fit to one option says nothing about forecast skill under \(\mathbb{P}\).

> **RESEARCH NOTE**
> In Robber Baron, BS is a **tool in a toolbox**. Strategy scores must not assume BS dynamics unless that assumption is explicit in the research result.

---

## Related

- [implied-volatility.md](09-options/implied-volatility)  
- [binomial-trees.md](09-options/binomial-trees)  
- [greeks.md](09-options/greeks)  
- [risk-neutral-vs-real-world.md](09-options/risk-neutral-vs-real-world)  
