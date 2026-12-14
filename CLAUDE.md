# Moving a site to GitHub Pages + Render + MongoDB Atlas

A playbook for a React (CRA/craco) frontend with a FastAPI + MongoDB backend, built on
Emergent, with its domain at GoDaddy. Written after moving this repo (`appface.in`).

## Rules

- Never print, commit or paste secrets. The user enters passwords, API keys and
  connection strings themselves, in the provider's own page. Don't open files such as
  `passwords.txt` or `.env` to copy values out.
- Ask before: creating a public repo, creating accounts or database users, changing DNS
  or network access, pushing, and deleting anything.
- Check each step from outside (HTTP status, DNS lookup) before reporting it done.

## Target layout

| Part | Host | Source |
|---|---|---|
| Frontend | GitHub Pages | new **public** repo, frontend only, no history |
| Backend | Render web service | original **private** repo, `render-deploy` branch |
| Database | MongoDB Atlas free cluster | its own Atlas project per site |
| Domain and email | GoDaddy DNS, unchanged registrar | |

For this site: `abrahame4111/appface-site`, `abrahame4111/Appface`,
`https://appface-api.onrender.com`, Atlas project and cluster `Appface` / `appface`
(Singapore).

## 1. Audit first

1. Record current DNS: NS, A, AAAA, CNAME (including `www`), MX, TXT.
2. Check whether the live site and API still respond.
3. Search git history for secrets, listing file and variable **names** only:
   ```bash
   git log --all --name-only --format= -- '*.env' '**/.env' | sort -u
   git log --all -p --format= -- '*.env' '**/.env' | grep -oE '^\+[A-Z_]+=' | sort -u
   ```
   Any real key found: the user revokes it, and that history never goes public.
4. List API routes with no authentication, especially ones returning user data
   (here `GET /api/contact` was public).
5. Find which account manages the domain. It may not be the one first signed in to.

## 2. Fix the backend

- Protect admin routes with a key header (`X-Admin-Key` against `ADMIN_API_KEY`,
  `secrets.compare_digest`, deny if unset). Test: no key, wrong key, right key.
- Add `backend/requirements-render.txt` with only what `server.py` imports. The Emergent
  `requirements.txt` includes `emergentintegrations`, which likely won't install on Render.
- Commit on a `render-deploy` branch and push.
- Known gap: contact form text goes into the notification email as unescaped HTML.

## 3. Publish the frontend

1. Export without history into an empty folder outside the repo:
   `git archive HEAD:frontend | tar -x -C <folder>`
2. Remove builder code:
   - `public/index.html`: `emergent-main.js`, `debug-monitor.js`, the Tailwind CDN iframe
     block, and the PostHog snippet (session recording). Keep the site's own analytics.
   - `src/index.css`: the `#emergent-badge` rule.
   - `plugins/`, and reduce `craco.config.js` to the `@` alias and ESLint rules.
3. Add `.env` to `.gitignore`. Scan for keys and connection strings again.
4. Build with `yarn@1.22.22`; commit `yarn.lock`.
5. Add `.github/workflows/pages.yml`: on push to `main` and manual dispatch;
   `yarn install --frozen-lockfile`; `yarn build` with `CI=false` and
   `REACT_APP_BACKEND_URL: ${{ vars.REACT_APP_BACKEND_URL }}`;
   `cp build/index.html build/404.html`; upload `build`; `actions/deploy-pages`.
   Copy the working file from the public repo.
6. Commit using the GitHub noreply email, then:
   ```bash
   gh repo create <owner>/<site> --public
   gh api -X POST repos/<owner>/<site>/pages -f build_type=workflow
   git push -u origin main
   ```

## 4. Domain

Order matters: deploy, then set the custom domain, then change DNS. Pointing DNS first
leaves the domain open for someone else to claim on Pages.

1. User verifies the domain at <https://github.com/settings/pages> (TXT record).
2. `gh api -X PUT repos/<owner>/<site>/pages -f cname=<domain>`
3. User edits DNS in GoDaddy:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153`, `.109.153`, `.110.153`, `.111.153` (four records) |
   | CNAME | `www` | `<owner>.github.io` |

   Delete the old `@` A records. Leave MX, TXT, NS and other subdomains alone.
4. Wait for the certificate (`gh api repos/<owner>/<site>/pages` shows
   `https_certificate.state: approved`), then
   `gh api -X PUT repos/<owner>/<site>/pages -F https_enforced=true`.

No registrar transfer is needed. GitHub is not a registrar.

## 5. Database

1. New Atlas project and free cluster, in the same region as the Render service.
2. User creates a database user: `readWrite` on the site's database only. They generate
   and keep the password.
3. User copies the connection string (Connect → Drivers) and replaces the whole
   `<db_password>`, including `<` and `>`.

## 6. Render

The user creates the service in the dashboard, so secrets go straight in.

| Setting | Value |
|---|---|
| Language | **Python 3** (check it: ours was first created as Node) |
| Branch | `render-deploy` (the default is `main`) |
| Root Directory | empty |
| Build | `pip install -r backend/requirements-render.txt` (replace any prefilled `yarn`) |
| Start | `cd backend && uvicorn server:app --host 0.0.0.0 --port $PORT` |

Environment variables: `MONGO_URL`, `DB_NAME`, `CORS_ORIGINS`
(`https://<domain>,https://www.<domain>`), `PYTHON_VERSION=3.11.9`, `RESEND_API_KEY`,
`ADMIN_API_KEY`, and optionally `SENDER_EMAIL`, `RECIPIENT_EMAIL`.

Then add the service's outbound ranges (Connect → Outbound) to the Atlas project's IP
access list. Don't use `0.0.0.0/0`.

## 7. Connect and verify

```bash
gh variable set REACT_APP_BACKEND_URL -R <owner>/<site> --body https://<service>.onrender.com
gh workflow run pages.yml -R <owner>/<site>
```

The value has no `/api` suffix. Then check:

| Check | Expected |
|---|---|
| `http://<domain>/` | 301 to HTTPS |
| `https://<domain>/` | 200 |
| `https://www.<domain>/` | 301 to the apex |
| Live JS bundle | contains the backend address |
| `GET <api>/api/contact` without key | 401 |
| `GET <api>/api/status` | 200 (proves database access) |
| One labelled test `POST <api>/api/contact` | 201, and the user confirms the email |

## Troubleshooting

| Symptom | Cause |
|---|---|
| Cloudflare "error 1001" on the old domain | Old host no longer serves the site |
| Old address still resolves locally | DNS cache; test with `curl --resolve` |
| Certificate name mismatch just after approval | Still spreading; retry later |
| Render can't fetch a private repo via connector | Create the service in the dashboard |
| `yarnpip: command not found` | Prefilled build command not replaced |
| Database request fails after about 30 s | Atlas IP access list is missing Render |
| Database request fails after about 5 s | Check `MONGO_URL`, often `<db_password>` left in |
| First request takes about a minute | Render free plan was asleep |
| Email not delivered, submission saved | `onboarding@resend.dev` only reaches the Resend account owner; verify the domain |
| `/contact` returns 404 status but displays | Expected from the `404.html` fallback; affects SEO |
