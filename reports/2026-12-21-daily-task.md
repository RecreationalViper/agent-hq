# Daily Focus - 2026-12-21

**Today’s 30‑minute task (iPhone‑only)**  

### 🔑 Refresh the Pinterest authentication token  

**Why it matters**  
- Your Pinterest pins are the main driver of traffic for the **Evergreen & Candlelight** and **Longest Night** suites right now.  
- The current token is expired (`401 Authentication failed`), so any scheduled pins or new pins you try to publish will fail and you’ll lose saves during the critical holiday window (Dec 7‑21).  
- Getting a fresh token now lets you keep the daily pin schedule running without interruption and ensures the “Longest Night” pins reach families looking for a gentle service option on Dec 21.

**What to do (step‑by‑step on your iPhone)**  

1. **Open the Pinterest app** (or go to [pinterest.com](https://pinterest.com) in Safari).  
2. Tap **Log in** with the account you use for Forever Held.  
3. Once logged in, go to **Settings** → **Account settings** → **Security** → **App permissions** (or “Connected apps”).  
4. Find the entry that says something like **“Forever Held – API token”** (or any app you previously authorized).  
5. Tap it and choose **“Revoke access”** or **“Remove”**. Confirm.  
6. Return to the **Developer** section (you may need to open the Pinterest developer portal: `https://developers.pinterest.com/`).  
7. Click **“Create app”** (or “Generate new token” if the app already exists).  
   - **App name:** *Forever Held*  
   - **Redirect URI:** you can leave the default or use `https://foreverheld.pages.dev/` (just a placeholder).  
   - **Permissions:** enable **“pins:read”** and **“pins:write”** (the minimal scopes needed for scheduling).  
8. After creating the app, **copy the generated access token** (it will be a long string of letters + numbers).  
9. Open the **Forever Held repo** on your iPhone (e.g., via the *Working Copy* app or any file‑manager you use for the project).  
10. Navigate to `pinterest/` and open `token.txt` (or the file the repo uses for the token – check the repo’s README if you’re unsure).  
11. **Replace the old token** with the new one you just copied. Save the file.  
12. (Optional but recommended) **Commit the change** in your repo so the new token is stored safely:  
    - In Working Copy: tap the **Commit** button → add a short message like “Refresh Pinterest token 2026‑12‑21” → **Push**.  
13. **Test it**: In the Pinterest app, create a quick test pin (use any of your own images, not a product image). If it posts successfully, the token is working. Delete the test pin afterward.

**How you’ll know it’s done**  

- ✅ The old “401 Authentication failed” line disappears from `pinterest/stats.md` after the next run (you’ll see a new entry with a successful fetch).  
- ✅ Your scheduled pin queue (the daily pins for Evergreen & Candlelight & Longest Night) can be uploaded without error.  
- ✅ A quick test pin you made manually appears on your Pinterest board and you can delete it.  

**Flag for owner approval**  
- None needed – this is a maintenance step that does **not** cost money or publish any public content.  

Once the token is refreshed, you’ll be set to keep the holiday pin schedule on track and drive gentle traffic to the checkout pages. 🎯
