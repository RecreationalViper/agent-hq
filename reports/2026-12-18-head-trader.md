# Head Trader - 2026-12-18

> Weekly supervisor review of the paper-trading desk (day-trader skill). Practice money only. Not investment advice.

**## Summary**  
The desk is modestly ahead of the SPY benchmark (‑0.89% vs ‑3.41%) but has leaked edge through inconsistent stop‑loss definitions and a growing allocation drift toward equities.

**## Strengths**  
- **Process adherence:** All trades were entered with a pre‑defined stop‑loss and an explicit invalidation rule.  
- **Regime awareness:** The team trimmed GLD when commodity weight exceeded target and avoided new equity entries while VIX was still elevated (≈20).  
- **Diversification:** Re‑balancing on 12‑17 added REIT, emerging‑market, and short‑duration Treasury exposure to hit the 20/10/10/30/30 target mix.  
- **Risk limits:** No single trade exceeded the $10 max‑trade limit or the 2 % max‑risk per idea.

**## Weaknesses / Leaks**  
1. **Stop‑loss inconsistency:** Several positions (e.g., QQQ, META) use *price‑based* invalidations that conflict with the 5 % stop‑pct rule, creating ambiguous exit triggers.  
2. **Allocation drift:** After 12‑18 the equity weight rose to 30 % (stocks + indexes) while the overall budget usage sits at 80 %; cash sits idle, reducing R‑multiple opportunities.  
3. **Rule redundancy:** The “RSI > 70” clause for QQQ exit duplicates the 5 % stop‑pct and adds discretionary judgment.  
4. **Risk‑off filter not enforced:** VIX is now 20.4 (still above the 18‑level historically associated with higher volatility) but new equity buys proceeded, exposing the desk to regime risk.  
5. **No breakeven moves:** The prior priority to move the COST stop to breakeven was never executed; the loss remained unmitigated.

**## Specific Fixes**  
- **trading.json → stopRule:** Replace all “price‑based invalidation” entries with a single field `stopPct` and enforce `invalidation = "price falls X% below entry"`; remove RSI clauses.  
- **trading.json → riskOffFilter:** Add `"maxVIX":18` and `"maxCreditSpread":4.0` to block any new equity or index buys when either metric is breached.  
- **trading.json → stopAdjustment:** Implement an automatic `moveStopToBreakeven` trigger when a position reaches +5 % P&L; apply to all positions (including COST).  
- **allocation.json → cashTargetPct:** Set `"minCashPct":10` to keep at least 10 % of the budget in cash, forcing the system to wait for higher‑R setups.  
- **stopRule → consistencyCheck:** Add a validation step that raises an alert if `stopPct` ≠ `invalidationPct` for any trade.

**## Priority**  
1. **Enforce a unified stop rule** – update `trading.json` to use a single `stopPct` field and drop all RSI‑based exit conditions.  
2. **Activate the risk‑off filter** – set `maxVIX` = 18 and `maxCreditSpread` = 4.0 to prevent equity entries in elevated‑risk regimes.  
3. **Implement automatic breakeven stops** – add `moveStopToBreakeven` at +5 % P&L for all positions, ensuring losses like COST are capped.
