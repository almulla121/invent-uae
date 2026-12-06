# INVENT UAE — going live (Step 1: accounts, database, hosting)

This folder is the live-ready version of the app. With `config.js` empty it runs in **demo mode**
(everything stays in the browser). Once you add your Supabase keys, users get **real accounts**
and their inventions are **saved to the cloud** and available on any device.

```
index.html            the app
config.js             your Supabase keys go here
supabase/schema.sql   database tables + security rules (run once)
```

---

## 1. Create the Supabase project (5 min)
1. Sign up at **supabase.com** → **New project**. Pick a strong database password and save it somewhere safe.
2. Wait until the project finishes setting up.

## 2. Create the database (1 min)
1. In the project: **SQL Editor → New query**.
2. Open `supabase/schema.sql`, copy everything, paste, press **Run**. It should say *Success*.

This creates:
- `profiles` — name, date of birth, language (one row per user)
- `projects` — one row per invention
- Security rules (RLS): **each user can only see and change their own data**
- An age check: sign-up is blocked for users under 13 (they can still use guest mode)
- `delete_my_account()` — lets a user delete their account and all their data

## 3. Configure sign-in emails (3 min)
In **Authentication**:
- **URL Configuration → Site URL**: your live website address (from step 5). Also add it under **Redirect URLs**.
- **Sign In / Providers → Email**: keep *Confirm email* **on**. Set the minimum password length to **8**.
- Before real launch, set up **custom SMTP** (Authentication → Emails). The built-in email sender is only meant for testing and sends very few emails per hour.

## 4. Add your keys (1 min)
**Project Settings → API**, copy into `config.js`:
- **Project URL** → `supabaseUrl`
- **anon / publishable key** → `supabaseAnonKey`

> ⚠️ Never use the **service_role / secret** key in `config.js`. It bypasses all security.

## 5. Put it online (2 min)
Easiest: go to **app.netlify.com/drop** and drag this whole folder onto the page. You get a live link
immediately (you can connect your own domain later). Vercel and Cloudflare Pages also work — it is a
static site, no build step.

Then go back to step 3 and paste that link as the Site URL.

## 6. Test it
- [ ] Create an account → confirmation email arrives → link opens the app signed in
- [ ] Create an invention → the top bar shows **Saved**
- [ ] Open the site on another device/browser, sign in → the invention is there
- [ ] Date of birth under 13 → blocked, guest mode offered
- [ ] *Forgot password?* → email → set a new password
- [ ] Settings → **Delete my account** → account and data are gone

## How saving works
- The app saves locally first, then syncs to the cloud about a second later.
- If the internet drops, the badge shows *Offline — kept on device* and it retries automatically.
- If someone used guest mode first and then creates an account, their guest inventions are moved into the account.

---

## Not included yet (next steps)
- **Step 2 — real AI assistant**: a Supabase Edge Function that calls the Claude API (key kept on the server).
- **Step 3 — real patent search** (EPO OPS / USPTO PatentsView), an admin view, and a **guardian-consent flow**
  so under-13s can have accounts.
- **Legal**: a privacy policy (set its link as `privacyUrl` in `config.js`) and a review by a UAE lawyer
  against the PDPL (Federal Decree-Law No. 45 of 2021) and the Child Digital Safety Law
  (Federal Decree-Law No. 26 of 2025), especially if schools are involved.
