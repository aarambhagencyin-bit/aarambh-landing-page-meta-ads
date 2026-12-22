# Aarambh Agency landing page

## Brand and page scrolling

The landing, thank-you and privacy pages use the 2026 parchment/ink/Neel identity. The original Hindi logos, आ favicons, sharing preview and paper textures are supplied by `Aarambh-Web-Kit.zip` and integrated into the pages. See [brand implementation and PDF rule checklist](docs/brand-implementation.md) for asset integration and review details.

`npm run build` builds both the form and the independent Lenis scrolling bundle. With `npm run dev` running, `npm run test:browser` verifies responsive layouts, navigation, scrolling and mocked form submissions. Review screenshots are saved to `output/brand-review/`.

A static landing page for Meta ads. The two-step lead form is mounted inside the existing hero and lower-page form cards. The surrounding page layout and styles stay in `index.html` and `style.css`.

## Existing Google Sheets connection

The final submission goes to the CRM when `CRM_LEAD_UPSERT_URL` is configured. If the existing server-side `APPS_SCRIPT_URL` is also configured, the relay then saves the same completed enquiry to Sheets and preserves its owner notification. Both destinations must acknowledge delivery. Sheets receives `send_meta_events: false` in this mode so the CRM owns the server Meta event. Retries use the same CRM key and Sheet lead ID.

A Sheets-only deployment still works. The relay rejects partial requests, including those from older cached forms. No webhook token, private endpoint setting or Google Sheet identifier is included in browser assets.

## Count only Meta ad leads

See [Meta diagnostics, rollout and verification](docs/meta-events-rollout.md) for the new paired PageView route, shared visitor IDs, screenshot interpretation, deployment order and Test Events checks.

The supplied ad URL uses `utm_source=MetaAds&utm_medium=MetaAds`. Those labels are case-insensitive; `utm_campaign` can be any name. Standard Meta/Facebook/Instagram sources paired with a paid medium (`paid_social`, `paid`, `cpc`, etc.) are supported too. Plain URLs, Google campaigns, organic social links and `fbclid` alone do not qualify. The current URL is used; prior session UTMs or old Meta cookies do not qualify a new plain visit.

Meta Pixel loads only for qualifying visits. The form sends one browser Lead after confirmed final submission only for these visits. The thank-you PageView requires the current paid submission context. Every completed enquiry submits one full snapshot to the configured Sheets/CRM route. Non-ad records carry `is_meta_ad_lead: false`, `send_meta_events: false`, and empty/null Meta event IDs. The relay recomputes eligibility rather than trusting the flags. Cached older forms are filtered too.

**Apps Script rollout is required:** The supplied script can also send server Lead events and qualified events from the sheet dropdown. The complete updated replacement is [Code.gs](integrations/google-apps-script/Code.gs). Replace the existing project's Code.gs with that file, retain existing Script Properties/triggers, then update the **existing** web app deployment to a new version. Keep the same deployment URL and `APPS_SCRIPT_URL`. Both CAPI sending functions now check attribution; direct leads still save, update, deduplicate and send owner notifications normally. Older rows lacking Meta ad UTMs are conservatively excluded from new qualified events. The provided test helpers require a Meta test-event code before sending a test CAPI request.

These checks control emitted events; UTMs are labels, not proof that a click was purchased. Existing Meta reports/events are not retroactively removed.

## Lead form

**Step 1** requires a full name and a 10-digit Indian mobile number. Continue validates them, creates an in-memory submission ID and opens the optional questions. It sends no contact details to the server or CRM and fires no Lead event.

The progress bar starts at 0% and counts seven valid details, with answered and remaining counts in step two. It stays in normal flow, with one introduction per step and generous field spacing. Opening step 2 does not falsely imply 100% completion. Completion messaging explains the benefit of preparing specific advice; optional answers remain optional.

**Step 2** keeps all five qualification fields visible: business category, main pain point and start timeline using three native dropdowns, then website and Instagram handle. Dropdowns use concise display labels while preserving the original answer values. **Book My Free Call** or **Skip & Finish** sends revision 1 with `status: "complete"` and the same `lead_session_id`, then redirects to `thank-you.html`. Skipping preserves valid answers already entered and ignores unfinished optional links. A qualifying ad visit fires one browser `Lead` only after the completed submission is acknowledged. A failed submission stays visible with retry and WhatsApp options. Progress describes details added, with no requirement to reach 100% to submit.

The updated Apps Script stores canonical answers, separate profile links, numeric score/tier and explicit Meta eligibility alongside existing legacy columns. A new completed submission sends one enquiry alert to both owners; successful retries do not repeat it. Paid UTM events retain campaign/match identifiers and deduplicated IDs; direct enquiries send no Meta events, including later manual qualification. See the [Apps Script update and deployment notes](integrations/google-apps-script/README.md).

The CRM upsert accepts the completed revision as the first snapshot. This page sends `revision: 1`, `status: complete` and `step_id: qualification` as its first and only CRM snapshot. Completed snapshots queued by older page versions are translated to that same first CRM revision and stable key. Abandoning the form before finishing creates no lead.

The page's booking CTAs link to `#form-top`, which contains the new form. The CTA scroll handler focuses its `fullName` field.

The version 2 JSON contract is documented in [docs/crm-lead-contract.md](docs/crm-lead-contract.md). It uses `form_id`, `form_version`, `lead_session_id`, `revision`, `status`, `step_id`, `contact`, and a flexible `answers` array. The CRM can use `meta_capi_data.step2_qualified_event_id` for a server-side `QualifiedLead` event when the score is at least 80; this site does not send that server event.

### Score rules

| Answer | Points |
|---|---:|
| Valid name and phone | 15 |
| Start within 7 days / this month / 1–3 months | 30 / 20 / 10 |
| Poor lead quality or poor ROI / inconsistent leads / exploring | 25 / 15 / 0 |
| Healthcare, real estate, e-commerce, or coaching / local service or retail | 15 / 5 |
| Website and Instagram / either one | 15 / 10 |

Scores of 80+ are **Tier A - Hot SQL**, 50–79 are **Tier B - Warm MQL**, and below 50 are **Tier C - Low Intent**. `calculateLeadScore` is a pure TypeScript helper in `src/lead-capture/leadScoring.ts`.

## Connect the CRM webhook

The production origin is **`https://go.aarambhagency.in`**. Add that exact origin to the CRM source's **Approved website domains**. The default form ID is `meta_ads_landing`. If the CRM Browser form snippet specifies a different `form_id`, set server-only `CRM_FORM_ID` to that exact value; local validation and scoring remain the same.

Set these variables in the website's server environment and redeploy:

```text
CRM_LEAD_UPSERT_URL=https://crm.keepitimportant.com/api/webhooks/lead-submissions
CRM_WEBHOOK_TOKEN=<private-source-token>
CRM_WEBSITE_ORIGIN=https://go.aarambhagency.in
CRM_FORM_ID=<exact-form-id-from-the-CRM-source>
```

For local development only, use the ignored, owner-readable `.env.local`. Never commit the token or use a `VITE_`/public environment variable for it. Retain the existing `APPS_SCRIPT_URL` if the Sheets copy and owner notifications are needed. A static-only host cannot run `/api/lead`; this project uses Vercel functions.

The browser posts JSON only to same-origin `/api/lead`. The server adds `Authorization: Bearer <token>`, the server-derived `X-Form-Origin` and `Origin`, and `Idempotency-Key: SESSION_ID:REVISION`. The final payload includes the name, E.164 phone, all supplied answers, current URL `utm_*` parameters, ad IDs, `fbclid`, the available `_fbc`/`_fbp` values as `fbc`/`fbp`, landing URL, referrer and browser user agent. This form does not collect email. Missing identifiers remain null. Cookies do not change the existing paid-ad eligibility rule.

A same-origin visitor-context request records IP and user agent on the server. The final JSON, timestamp, event IDs, context and idempotency key are frozen for retries, including browser queue replay after reload. The form retries transient failures once, keeps the completed submission in local storage when available and offers a manual retry. It does not show success without a valid receipt. Inputs are locked after submission so retries cannot change the body under the same key. Old queued partial snapshots are never replayed. Idempotency deduplicates retries of a submission; it does not promise to merge a person's separate future enquiries.

Check `/api/lead?action=health` after deployment: `destination: crm_upsert`, `submission_policy: completed_only`, and `completion_route_configured: true`. `contact_route_configured` is false intentionally. `google_sheets_also_configured` reports whether the existing Sheet copy is enabled. Health checks do not create leads or prove upstream delivery.

For a live check, submit one clearly labelled test through the production page and record its name, local time and timezone, CRM lead ID, and receipt. Continue must send no lead. Completion must return one complete receipt; an identical retry must return the same CRM lead ID. Use the site's real contact number for the test and a non-ad test URL to avoid campaign conversions. Check all supplied answers and attribution in the CRM. Do not claim this test passed from mocked tests or health status alone.

## Build and preview locally

```bash
npm ci
npm run typecheck
npm test
npm run build
npm run dev
```

Open `http://127.0.0.1:3000`. The build writes `assets/lead-form.js`, `assets/lead-form.css`, and `assets/lead-queue.js`; it also builds `server/lead-scoring.cjs` from the TypeScript scoring helper. Rebuild after changing the form source. `npm run dev` serves the page and `/api/lead` locally using `.env.local`.

The form source is in `src/lead-capture/LeadCaptureForm.tsx`, `leadScoring.ts`, `metaTracking.ts`, and `webhook.ts`. The secure forwarding route is `api/lead.js`; the unrelated `/api/recent` route remains in the repository.

Vercel is explicitly configured as a static site with the existing `/api` functions. It runs `npm run build` and serves the project root, preserving current asset URLs. The generated scoring helper lives under `server/` and is included in the lead function.
