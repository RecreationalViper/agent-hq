# Head Trader - 2026-12-25

> Weekly supervisor review of the paper-trading desk (day-trader skill). Practice money only. Not investment advice.

**## Summary**  
The desk is modestly up (+0.38%) versus a –1.68% SPY benchmark, but the underlying momentum rule is deeply negative (‑1.01% vs SPY +24.6%) and the portfolio is heavily weighted to a few large‑cap stocks with thin stops.

**## Strengths**  
- **Process adherence:** All entries used a pre‑defined stop‑pct and invalidation rule; no trades were taken without a stop.  
- **Risk caps respected:** No single trade exceeded the $10 max‑trade limit or the 2 % max‑risk per idea.  
- **Position trimming:** The $1 AMZN trim was executed cleanly to rebalance toward the 30 % stock target.  
- **Compliance enforcement:** The Risk Manager correctly vetoed the $5 DBC commodity addition in a risk‑off regime.

**## Weaknesses / Leaks**  
1. **Edge erosion:** The back‑tested momentum rule is ‑1.01% vs SPY +24.6% (win‑rate 46 %). The rule is not delivering a statistical edge; continuing to allocate 30 % to equities on this rule is a leak.  
2. **Over‑concentration:** AMZN (14 % of budget) and META (17 %) together hold 31 % of the portfolio, violating the “maxStockPct = 40 %” only at the portfolio level but exposing the desk to idiosyncratic risk.  
3. **Stop‑distance too wide:** Many stops sit at 5‑8 % (e.g., AMZN 5 % stop, META 5 % stop) while the maxStopPct config allows up to 15 %. In a volatile, flattening‑curve environment, these stops are too loose and increase expected loss.  
4. **Invalidation inconsistency:** QQQ’s invalidation mixes a moving‑average breach with an RSI condition (“price falls below the 20‑day moving average” *and* “RSI > 70”). This creates ambiguity and may delay exits.  
5. **Regime filter not applied:** The prior priority to block equity buys when VIX > 25 never triggered because VIX is 15.7, but the macro shows a flattening yield curve and rising rates—still a moderate‑risk regime. No filter is checking yield‑curve inversion or credit‑spread widening.  
6. **No profit‑taking:** All winners (AMZN, META, PLD, QQQ) sit with only stop‑loss exits; no trailing‑stop or partial‑exit rules to lock in gains.

**## Specific Fixes**  

| Area | Change | Minimal JSON / Prompt edit |
|------|--------|----------------------------|
| **Edge filter** | Add a minimum expectancy threshold for the momentum rule (e.g., `minExpectancyR = 0.05`). If the rule’s back‑test expectancy falls below this, suspend new entries. | `"momentumRule": { "minExpectancyR": 0.05, "status": "active" }` |
| **Concentration limit** | Enforce per‑ticker max = 10 % of budget (instead of 40 % aggregate). | `"maxStockPct": 10` |
| **Stop tightening** | Reduce default stop range to 3‑5 % for high‑vol stocks; enforce `minStopPct = 3`. | `"minStopPct": 3` |
| **QQQ invalidation** | Replace mixed rule with a single price‑level: “price closes below its 20‑day SMA”. Remove RSI clause. | `"QQQ": { "invalidation": "price closes below its 20‑day SMA" }` |
| **Regime filter** | Add a “yield‑curve inversion” filter: block new equity/index buys when 10y‑2y spread ≤ 0.25 % **or** credit spread > 3.6 %. | `"regimeFilter": { "maxYieldSpread": 0.25, "maxCreditSpread": 3.6 }` |
| **Profit‑taking** | Implement a trailing‑stop of 4 % once a position is +8 % in profit, and a partial‑exit of 50 % at +6 % profit. | `"trailingStopPct": 4, "partialExit": { "profitPct": 6, "sizePct": 50 }` |
| **Stop‑loss breach handling** | Auto‑close position when invalidation triggers *or* price hits stop % **whichever is first**; ensure execution code respects this order. | `"stopLogic": "stopFirstThenInvalidation"` |

**## Priority**  
1. **Edge filter & concentration cap** – stop feeding new trades into a losing rule and prevent single‑ticker blow‑ups.  
2. **Regime filter** – add yield‑curve/credit‑spread guard to keep the desk out of tightening monetary conditions.  
3. **Stop tightening & QQQ invalidation** – tighten risk per trade and remove ambiguous exit criteria.  

Implement these three changes immediately; the remaining profit‑taking and trailing‑stop tweaks can follow once the core risk framework is solid.
