# Daily Focus - 2026-12-05

## 📌 TODAY’S QUICK TASK (≈ 15‑30 min on your iPhone)

**Refresh the Pinterest authentication token** so you can start scheduling the Hanukkah / Longest‑Night pins that the seasonal planner is asking for.

### Why it matters
- **Pinterest is your main discovery channel right now** (the planner expects pins to be posted 30‑60 days in advance).  
- The current token is expired (`401: Authentication failed`), so any attempt to create or schedule pins will fail.  
- Getting a new token now lets you **publish the three pins** (Hanukkah remembrance, Longest Night “what to prepare”, candle‑lighting carousel) by the end of the day, keeping the content calendar on track.

### Step‑by‑step instructions (iPhone)

1. **Open the Pinterest app** (or the web version in Safari if you use the app’s login).  
2. **Tap your profile icon → Settings → Account settings → Security.**  
3. Find the **“Authorized apps” / “Connected apps”** section.  
4. Locate the entry that says **“Forever Held – API token”** (or similar).  
5. **Tap “Revoke”** or “Remove access”. Confirm the removal.  
6. **Return to the “Security” page** and tap **“Generate new token”** (or “Create new app token”).  
   - Give it a recognizable name, e.g., **“ForeverHeld‑Dec2026”**.  
   - Set the scope to **“pins + boards”** (full write access).  
7. **Copy the new token** (long string of letters/numbers).  
8. Open the **“Pin Scheduler”** tool you use (e.g., Tailwind, Buffer, or the built‑in Pinterest Scheduler).  
   - In the tool’s **settings → Pinterest integration**, paste the new token and **save**.  
9. **Test it:** create a quick draft pin (any image, any title) and hit **“Save as draft”**. If it appears in the scheduler without error, the token works.
10. **Mark it done** in your to‑do list (e.g., add a ✅ next to “Refresh Pinterest token”).

### How to know it’s finished
- The scheduler shows the draft pin **without any error message**.  
- When you open the Pinterest app → “Saved” → “Drafts”, you can see the pin you just saved.  
- You’ll no longer see the “401: Authentication failed” line in `pinterest/stats.md` after the next run (you can quickly re‑run the stats script later to confirm).

---

### Next step (once the token is live)
When you have the token working, you can move on to the **30‑minute content creation** the planner lists (2 short posts + 1 pin carousel). That will be tomorrow’s task – just let me know when you’re ready!
