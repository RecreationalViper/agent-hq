# Daily Focus - 2026-11-30

## One iPhone task (≤30 min): Fix the missing Pinterest token so scheduled pins can track again

### What to do (exactly)
1. Open the repo file: **`pinterest/stats.md`** (or the place you keep your env/config for Pinterest).
2. Find where the app/script reads **`PINTEREST_TOKEN`**.
3. **Generate a new Pinterest token** in your Pinterest developer/account tool (the token expired/revoked).
4. Save the new token as **`PINTEREST_TOKEN`** (the exact key name must match).
5. Re-run/refresh the Pinterest stats pull (or restart the script/check you normally use).
6. Open **`pinterest/stats.md`** again and confirm stats are no longer showing **“Pinterest 401: Authentication failed”**.

### Why it matters
Pinterest is your main “save-and-find” channel for memorial printables, especially seasonal searches. Right now stats are unavailable (401), so you can’t judge what’s working or adjust pins.

### How to know it’s done
- The next time you check **`pinterest/stats.md`**, it **does NOT** contain the 401 error.
- You can see at least basic metrics (e.g., impressions/saves/clicks) updated for today or the last run.

**Owner approval needed?** Yes—**only** for the step where you generate/save the token (because it’s a security/config change). If you want, I can draft a short note for the owner saying exactly what to regenerate and paste.
