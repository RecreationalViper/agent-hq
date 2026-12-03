# Daily Focus - 2026-12-03

## 🎯 One 30‑minute task for 2026‑12‑03  
**Renew the Pinterest API token (PIN​TEREST_TOKEN) so you can schedule the Hanukkah / Longest‑Night pins that are due this week.**

### Why it matters
- The seasonal planner (see `content/seasonal.md`) calls for **2 posts + 1 pin set** to be created **today** and scheduled for the next few days.  
- Pinterest is the only channel currently set up for automated publishing; without a valid token the pins can’t be saved or scheduled, and you’ll miss the early‑December search window (Pinterest “saves 30–60 days early”).  
- Fixing the token now lets you finish the content creation (which you can do later) and guarantees the pins will go live on time, driving traffic to the free checklist and the **Longest Night** suite.

### How to do it (iPhone‑friendly, < 30 min)

| Step | What to do | How you’ll know it’s done |
|------|------------|---------------------------|
| **1️⃣ Open the Pinterest developer portal** | In Safari (or your preferred browser) go to `https://developers.pinterest.com/apps/`. Log in with the account that owns the Forever Held business page. | You see the list of your apps; the one used for Forever Held is named something like “ForeverHeld Scheduler”. |
| **2️⃣ Generate a new Access Token** | Tap the app → **“Generate token”** (or “Regenerate”). Choose the scopes **ads:read, pins:read, pins:write** (the minimal ones you need). Copy the new token (long alphanumeric string). | The screen shows the fresh token and a “Copy” button. |
| **3️⃣ Save the token to the repo** | Open the **Files** app → navigate to your local copy of the repo (or use a code‑editing app like *iA Writer*). Open `pinterest/stats.md` and replace the line after `PIN​TEREST_TOKEN=` with the new token (keep the same format). Save the file. | `pinterest/stats.md` now contains a line like `PIN​TEREST_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`. |
| **4️⃣ Verify the token works** | In the same browser tab, go to the **Pinterest API Test Console** (`https://developers.pinterest.com/tools/api-explorer/`). Paste the new token, select **GET /v5/me/pins** and run it. You should get a JSON response (even if empty). | A JSON payload appears (e.g., `{ "items": [] }`). No “401 Unauthorized” error. |
| **5️⃣ Commit the change** (optional, if you use a Git client on iPhone) | Open your Git client (e.g., *Working Copy*). Stage `pinterest/stats.md`, write a short commit message “Refresh Pinterest token”, and push to the remote. | The push succeeds; you can check the remote repo (e.g., on GitHub) later and see the new commit. |
| **6️⃣ Quick sanity check** | Return to the automation script you use for scheduling pins (if any) and run a **single test** (e.g., schedule a dummy pin for tomorrow). | The script reports “Pin scheduled” without errors. |

### Done! ✅
When you see the successful API call (step 4) and the test pin is queued, the token renewal is complete. You can now move on to **creating the Hanukkah/Longest‑Night content** (the next 30‑minute task) knowing the publishing pipeline is live.
