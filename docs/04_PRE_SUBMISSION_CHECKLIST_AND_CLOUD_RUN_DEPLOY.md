# Eventalogy — Pre-Submission Action Plan & Deployment Guide
## Deadline: **4 January 2027, 11:59 PM GST (Dubai)** (`1:29 AM IST on 5 Jan 2027` — aim to submit by **3 Jan 2027**!)

---

## 1. CRITICAL: MilesWeb vs. Google Cloud Run (Where Your Backend Really Runs)

We checked live DNS for `eventalogy.com`:
- **Domain & DNS (`mydnsvault.com`):** Hosted on **MilesWeb** (`neon / odin / luna.mydnsvault.com`).
- **Website (`eventalogy.com`):** Hosted on **Vercel** (`ui/website-redesign` — PR #8 & PR #12 already LIVE; **PR #14 `/brand-deck`** awaiting merge).
- **Backend API (`api.eventalogy.com`):** CNAME points to **`ghs.googlehosted.com`** → **Google Cloud Run** (Docker container: `node:22-slim` + Python 3 + `numpy` + `opencv-python-headless` + LangGraph worker).

### Can you deploy the un-deployed PR #9 / PR #13 backend fixes from MilesWeb?
- **NO** *(unless you have a separate MilesWeb VPS running Docker and change the `api` CNAME)*. Shared MilesWeb hosting cannot run a long-running Node 22 + OpenCV Docker container cleanly.
- **YES via Google Cloud Run (recommended — 2 minutes):**
  1. Ask your senior (or log into **Google Cloud Console → Cloud Run** for project **`eventalogy-p1`**).
  2. Redeploy the `api.eventalogy.com` service from latest **`DeepannkarGupta0/Eventalogy:main`** (commit **`bac94bc`** or newer) using `eventology_backend/Dockerfile`.
  3. **Immediately verify all 3 endpoints after redeploy:**
     - `https://api.eventalogy.com/robots.txt` → should return **`HTTP 200`** (`Disallow: /`) instead of `404`!
     - `https://api.eventalogy.com/api/public/categories` → should return **`HTTP 200`** with 22 categories instead of `404`!
     - `https://api.eventalogy.com/api/metrics` → should return **`HTTP 401` / `503`** instead of `200` unauthenticated!
- **What you CAN do in MilesWeb DNS:** Optional CNAME `brand.eventalogy.com` → `cname.vercel-dns.com` if you want a custom brand subdomain before PR #14 merges.

---

## 2. CRITICAL: Team Registration & Awards Force Rules
1. **Individual DCDE Registration:** **EVERY team member (up to 6)** must register individually on the Dubai Chamber of Digital Economy portal.
2. **Youth Check (`<$150K` track edge!):** If your **lead applicant is under 21 years old**, evaluate entering **Best Youth AI Agent** instead of (or alongside a unique second concept in) **Best Business AI Agent**.
3. **One Submitter on Awards Force:** Only **one designated team member** submits at:
   `https://create-ai-agents-championship.awardsplatform.com/auth/login/yAPxvKdo`
4. **NO Edits After Submit:** Awards Force locks entries upon submission — triple-check every link, video privacy setting, and credential **before** clicking Submit!

---

## 3. Judge Test Access Kit (MUST Stay Active Until **6 May 2027**!)
Create **two clean, dedicated judge accounts** in Firebase Auth (never share your personal admin account!):
- **Client / Planner Account:** e.g. `judge-client@eventalogy.com` (role: `user`, pre-seeded with 1 sample event plan so judges see instant value!)
- **Verified Partner Account:** e.g. `judge-partner@eventalogy.com` (role: `vendor`, linked to an active verified demo vendor profile so judges can inspect Quotes/RFQ/Availability/Gear!)
- **Mandatory Disclosure note to paste into Awards Force:**
  > *"Live LangGraph agents and real Firestore catalog (32,292 venues, 9,257 vendors, 212 cities (238 active locations)) are active. Payments/escrow settlements operate in test mode for judging. Please allow up to 80–120s for full multi-agent runs while latency optimization completes."*
- **Security reminder:** Remember to **delete local `eventology_backend/serviceAccountKey.json`** and revoke that temporary key in Firebase Console once testing wraps up!

---

## 4. 5-Day Countdown Checklist (30 Dec 2026 → 4 Jan 2027)

### Day 1 — Dec 30 *(Infrastructure & Facts)*
- [ ] Senior redeploys **`api.eventalogy.com`** on Google Cloud Run (`bac94bc`+) → verify `/robots.txt`, `/api/public/categories`, `/api/metrics`.
- [ ] Senior merges **PR #14** (`/brand-deck`) so `https://eventalogy.com/brand-deck` goes live.
- [ ] Verify every team member (max 6) is registered on the official DCDE portal.
- [ ] Decide exact track: **Best Business AI Agent** vs. **Best Youth AI Agent** (<21).
- [ ] Create dedicated **Awards Force** account and read every single exact field/limit inside the form.

### Day 2 — Dec 31 *(Prototype Reliability & Judge Accounts)*
- [ ] Confirm live AI Planner & Stud end-to-end run succeeds cleanly from `eventalogy.com` / `/studio/index.html`.
- [ ] Create & verify dedicated **Judge Client** (+ optional Partner) test login accounts (active through **6 May 2027**).
- [ ] Gather **real user/venue quotes or pilot feedback** (even 2–3 short interviews dramatically boost the 20% Problem Validation score!).
- [ ] Add cited **TAM / SAM / SOM** numbers (India + UAE events/MICE reports) to Slide 3.

### Day 3 — Jan 1 *(Pitch Deck)*
- [ ] Review & finalize the **14-slide Canva Pitch Deck** (add team headshots, real citations, architecture diagram, `262/262` Jest screenshot, Brand Kit visuals).
- [ ] Verify copy covers **UAE / Dubai** benefit & scalability explicitly (per rubric!).

### Day 4 — Jan 2 *(Record Both Videos)*
- [ ] Record **≤ 2:00 Demo Video** (`1080p`, `16:9`, English, label any sped-up wait times!).
- [ ] **Embed Demo Video directly on Slide 4** of the Pitch Deck!
- [ ] Record **≤ 6:00 Pitch Video** (`4:00` deck + `2:00` embedded demo, **face visible the ENTIRE time**, crisp audio, `1080p`).
- [ ] Upload as **Unlisted** (YouTube / Vimeo / Canva) — **test link in an Incognito browser!**

### Day 5 — Jan 3 *(Final Audit & Submit 24h Early!)*
- [ ] Test every URL + Judge login credentials in **Incognito**.
- [ ] Check Pitch Deck PDF/link opens cleanly and **Slide 4 video plays**.
- [ ] Paste completed **Business Canvas + Agent Card** answers into Awards Force.
- [ ] Submit **before 4 January 2027** (leaves full 24h buffer before **11:59 PM GST**!).
