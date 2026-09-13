# Expiration

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Expiration** (expiry) is when the option’s life ends. Time remaining \(\tau = T - t\) drives theta, total variance \(\sigma^2\tau\), and whether path features (barriers, averages) still have room to matter.

Listed markets also have **settlement conventions**: morning vs afternoon, cash vs physical, special opens (e.g. some index settlements).

---

## Practical View

### Clocks that matter

| Clock | Issue |
|-------|-------|
| Calendar date \(T\) | Which day is expiry? |
| Session / cutoff | When does trading stop? |
| Settlement print | Which price fixes \(S_T\)? |
| Exercise decision window | Especially American / automatic exercise thresholds |
| Corporate actions | Deliverable changes before \(T\) |

```mermaid
flowchart LR
  t[Now t] -->|tau = T - t| T[Expiry T]
  T --> Set[Settlement convention]
  Set --> Pay[Payoff resolved]
```

### Lab checklist

1. Convert exchange calendars to a single research clock (timezone explicit).  
2. Distinguish **last trade time** from **settlement determination**.  
3. Near expiry: pin risk, gamma explosion, discrete hedging fiction.  
4. Weeklies vs monthlies: liquidity and term-structure resolution differ.

> **WARNING**
> Treating \(\tau\) as “year fraction = calendar days / 365” without stating day-count and business-day rules makes surface and Greek comparisons non-reproducible.

---

## Mathematical View

### Year fraction

Research must fix a map \(\tau = \delta(t,T)\) (ACT/365, business/252, etc.). Black–Scholes and trees consume \(\tau\), not “dates” abstractly.

### Time value and expiry limit

As \(\tau \downarrow 0\), European vanilla prices approach intrinsic (in discounted sense under continuity assumptions):

\[
C(t,S;K,T) \xrightarrow[\tau\to 0]{} (S-K)^+
\]

(with appropriate adjustments for dividends/rates). Jumps and settlement basis can invalidate naive limits.

### Term structure of total variance

\[
w(T) = \sigma_{\mathrm{imp}}^2(T)\,T
\]

should be nondecreasing in \(T\) for fixed strike in arbitrage-free settings (calendar arb). Robber Baron data QC (**PLANNED**) should flag violations.

> **RESEARCH NOTE**
> Strategy evaluation near expiry is a different research regime than 6-month options: discrete moves dominate continuous Greek stories.

---

## Related

- [theta.md](09-options/theta)  
- [american-options.md](09-options/american-options)  
- [moneyness.md](09-options/moneyness)  
