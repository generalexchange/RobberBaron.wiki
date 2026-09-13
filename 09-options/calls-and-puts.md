# Calls and Puts

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

A **call** gives the holder the right to **buy** the underlying at strike \(K\) (European: only at expiry \(T\); American: on or before \(T\)).  
A **put** gives the holder the right to **sell** the underlying at strike \(K\).

- **Long** option: pay premium; limited downside (premium); asymmetric upside (call) or downside protection (put).  
- **Short** (written) option: receive premium; take on obligation; risk can be large or theoretically unlimited (naked short call).

Robber Baron treats long/short calls and puts as **atomic payoff atoms** for strategy construction—not as advice.

---

## Practical View

### Contract checklist (lab)

| Field | Why it matters |
|-------|----------------|
| Put/call | Payoff direction |
| Strike \(K\) | Exercise price |
| Expiry \(T\) | Horizon |
| Style | American vs European vs Bermudan |
| Multiplier | Cash P&amp;L scale (e.g. 100 for equity options) |
| Deliverable | Physical vs cash; CA-adjusted |
| Underlying | Equity, ETF, future, FX, etc. |

```mermaid
flowchart LR
  LC[Long call] -->|bullish convexity| U[Underlying up]
  LP[Long put] -->|bearish convexity| D[Underlying down]
  SC[Short call] -->|premium + obligation| O1[Upside risk]
  SP[Short put] -->|premium + obligation| O2[Downside risk]
```

### Put–call parity (European, non-dividend for intuition)

For European options on a non-dividend-paying underlying:

\[
C - P = S - Ke^{-rT}
\]

(with continuous compounding). With continuous dividend yield \(q\):

\[
C - P = Se^{-qT} - Ke^{-rT}.
\]

> **WARNING**
> American options break simple parity into inequalities. Using European parity on American equity options without care is a research bug.

### How Robber Baron might use calls/puts (PLANNED)

1. Enumerate candidate structures from atoms (spreads, condors, hedges).  
2. Attach forecast distribution over \(S_T\) or path space.  
3. Monte Carlo the combined P&amp;L including premium, costs, assignment rules.  
4. Score risk—not “signal strength.”

---

## Mathematical View

### European terminal payoffs

\[
\begin{aligned}
\text{Call:}&\quad (S_T - K)^+ = \max(S_T - K, 0), \\
\text{Put:}&\quad (K - S_T)^+ = \max(K - S_T, 0).
\end{aligned}
\]

### Cash P&amp;L for one contract (conceptual)

Ignoring multipliers and early exercise for a moment, long European call P&amp;L at expiry:

\[
\Pi_{\text{long call}} = (S_T - K)^+ - C_0 e^{rT}
\]

(if financing of premium is marked at rate \(r\); research protocols must state financing conventions).

### Model-free bounds (sketch)

Under no-arbitrage, European call prices are decreasing and convex in \(K\), and satisfy \(C \ge (F - K)^+\) discounted appropriately, where \(F\) is the forward. Robber Baron’s future data-quality layer should flag chain violations of these shape constraints (**PLANNED**).

> **RESEARCH NOTE**
> Intrinsic value \(\max(\pm(S-K),0)\) is not the same as market price. Deep ITM options can trade above intrinsic for carry and early-exercise premia; deep OTM can look “cheap” and still be fair under fat tails.

---

## Related

- [payoff-functions.md](09-options/payoff-functions)  
- [american-options.md](09-options/american-options)  
- [european-options.md](09-options/european-options)  
- [early-exercise.md](09-options/early-exercise)  
