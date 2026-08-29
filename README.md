# DAILIES — Site + CMS

Next.js frontend, Sanity Studio admin panel (embedded at `/studio`),
Mux for video hosting, Resend for contact-form email.

## Stack

- **Next.js 14** (App Router) — frontend + API routes, deploy on Vercel
- **Sanity** — headless CMS, gives the client a real admin panel with
  no code required to add/edit case studies
- **Mux** (via `sanity-plugin-mux-input`) — video upload/hosting/streaming,
  uploaded directly from inside the Sanity Studio
- **Resend** — contact form email notifications

## First-time setup

1. `npm install`
2. Create a free Sanity project at sanity.io/manage, grab the **Project ID**
3. Create a Mux account, grab an **API token ID + secret** (Settings → API Access Tokens)
4. Create a Resend account, verify a sending domain, grab an **API key**
5. Copy `.env.example` → `.env.local` and fill in the real values
6. In `sanity.io/manage` → your project → **API → Tokens**, create:
   - a **write** token → `SANITY_WRITE_TOKEN`
   - (only if you make the dataset private) a **read** token → `SANITY_READ_TOKEN`
7. In `sanity.io/manage` → your project → **Members**, invite the client's
   email so they can log into `/studio` with their own Sanity account
8. `npm run dev` — site at `localhost:3000`, admin panel at `localhost:3000/studio`

## Where things live

| What | Where |
|---|---|
| Content model (what fields a case study has) | `sanity/schemaTypes/` |
| Admin panel | `/studio` route, no separate app to deploy |
| Contact form handler | `src/app/api/contact/route.ts` |
| Public (read-only) Sanity client | `src/lib/sanity.client.ts` |
| Server-only (write) Sanity client | `src/lib/sanity.write.ts` — **only ever import this from `src/app/api/**`** |
| Homepage / case-study data queries | `src/lib/queries.ts` |

## Security checklist before handing this to the client

- [ ] `.env.local` is filled in locally and **never committed** — `.gitignore` already excludes it
- [ ] No secret value anywhere is prefixed `NEXT_PUBLIC_` except project ID/dataset name
- [ ] Sanity write token is only referenced from `sanity.write.ts` / API routes
- [ ] Contact form honeypot field (`company`) is present in the frontend form and visually hidden (not `display:none` — use an off-screen absolute position, since some bots skip `display:none` fields)
- [ ] Rate limiter is upgraded to a shared store (Upstash Redis) if deploying across multiple server regions/instances
- [ ] Mux webhook endpoint (if you add one) verifies `MUX_WEBHOOK_SIGNING_SECRET`
- [ ] Client's Sanity login is invited via Members, not a shared password
- [ ] Run `npm audit` before launch and periodically after

## Deploying

- Push to GitHub, connect the repo to Vercel
- Add every variable from `.env.local` into Vercel's Project Settings → Environment Variables (never paste them into a commit)
- Vercel builds and deploys both the site and the `/studio` route automatically — no separate hosting needed for the CMS
