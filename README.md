# Aarambh Agency landing page

## Brand and page scrolling

The landing, thank-you and privacy pages use the 2026 parchment/ink/Neel identity. The original Hindi logos, आ favicons, sharing preview and paper textures are supplied by `Aarambh-Web-Kit.zip` and integrated into the pages. See [brand implementation and PDF rule checklist](docs/brand-implementation.md) for asset integration and review details.

`npm run build` builds both the form and the independent Lenis scrolling bundle. With `npm run dev` running, `npm run test:browser` verifies responsive layouts, navigation, scrolling and mocked form submissions. Review screenshots are saved to `output/brand-review/`.

A static landing page for Meta ads. The two-step lead form is mounted inside the existing hero and lower-page form cards. The surrounding page layout and styles stay in `index.html` and `style.css`.

## Existing Google Sheets connection

The existing deployment uses the server-side `APPS_SCRIPT_URL`. The relay translates the form into the same flat `lead_id`, `lead_stage`, `full_name`, `whatsapp_number` and attribution fields and sends both revisions to Apps Script. Cached older forms are supported too. A success requires Apps Script's `ok` or `ignored` acknowledgement; failures remain queued for retry. With `CRM_LEAD_UPSERT_URL` also configured, the relay sends each revision to **both** the CRM and Apps Script. It confirms delivery only after both destinations acknowledge it. The existing Sheets email notifications continue. The Sheets copy has `send_meta_events: false` in dual mode, so the CRM source is the single server sender for Meta Lead events.

New versioned submissions use the CRM upsert plus Apps Script when both are configured. With only Apps Script configured, they continue to use Sheets. The separate CRM create/update routes remain a legacy fallback. No endpoint, token or Google Sheet identifier is shipped in browser assets.

## Count only Meta ad leads

See [Meta diagnostics, rollout and verification](docs/meta-events-rollout.md) for the new paired PageView route, shared visitor IDs, screenshot interpretation, deployment order and Test Events checks.

The supplied ad URL uses `utm_source=MetaAds&utm_medium=MetaAds`. Those labels are case-insensitive; `utm_campaign` can be any name. Standard Meta/Facebook/Instagram sources paired with a paid medium (`paid_social`, `paid`, `cpc`, etc.) are supported too. Plain URLs, Google campaigns, organic social links and `fbclid` alone do not qualify. The current URL is used; prior session UTMs or old Meta cookies do not qualify a new plain visit.

Meta Pixel loads only for qualifying visits. The form sends one browser Lead at contact capture only for these visits. The thank-you PageView requires the current paid submission context. Every lead still submits both revisions to the configured Sheets/CRM route. Non-ad records carry `is_meta_ad_lead: false`, `send_meta_events: false`, and empty/null Meta event IDs. The relay recomputes eligibility rather than trusting the flags. Cached older forms are filtered too.

**Apps Script rollout is required:** The supplied script can also send server Lead events and qualified events from the sheet dropdown. The complete updated replacement is [Code.gs](integrations/google-apps-script/Code.gs). Replace the existing project's Code.gs with that file, retain existing Script Properties/triggers, then update the **existing** web app deployment to a new version. Keep the same deployment URL and `APPS_SCRIPT_URL`. Both CAPI sending functions now check attribution; direct leads still save, update, deduplicate and send owner notifications normally. Older rows lacking Meta ad UTMs are conservatively excluded from new qualified events. The provided test helpers require a Meta test-event code before sending a test CAPI request.

These checks control emitted events; UTMs are labels, not proof that a click was purchased. Existing Meta reports/events are not retroactively removed.

## Lead form

**Step 1** requires a full name and a 10-digit Indian mobile number. Continuing creates a `lead_session_id` and `step1_lead_event_id`, sends revision 1 with `status: "partial"` to `/api/lead`. The server route forwards it through the configured Apps Script or CRM connection immediately. One browser Meta Pixel `Lead` fires after confirmed delivery for an eligible Meta ad visit, using the same event ID as the server. Retries and completion cannot fire a second browser Lead.

The progress bar starts at 0% and counts seven valid details, with answered and remaining counts in step two. It stays in normal flow, with one introduction per step and generous field spacing. Opening step 2 does not falsely imply 100% completion. Completion messaging explains the benefit of preparing specific advice; optional answers remain optional.

**Step 2** keeps all five qualification fields visible: business category, main pain point and start timeline using three native dropdowns, then website and Instagram handle. Dropdowns use concise display labels while preserving the original answer values. **Book My Free Call** or **Skip & Finish** sends revision 2 with `status: "complete"` and the same `lead_session_id`, then redirects to `thank-you.html`. Skipping preserves valid answers already entered and ignores unfinished optional links. The form does not fire a second browser `Lead` event. Progress describes details added, with no requirement to reach 100% to submit.

The updated Apps Script stores canonical answers, separate profile links, numeric score/tier and explicit Meta eligibility alongside existing legacy columns. It sends one contact alert and one completion alert to both owners. Paid UTM events retain campaign/match identifiers and deduplicated IDs; direct enquiries send no Meta events, including later manual qualification. See the [Apps Script update and deployment notes](integrations/google-apps-script/README.md).

**For deployments using the separate legacy CRM create route only:** `/api/lead` converts revision 1 to the old create payload. It sends revision 2 only if the old `CRM_STEP2_UPDATE_URL` is configured; otherwise the browser queues it for retry. The versioned CRM upsert endpoint is the intended route for this form.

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

For reusable setup across client workspaces and custom forms, use the [Postman collection and guide](integrations/postman/README.md). CRM answer fields are created from stable `question_id` values; each client's landing page sends its own form snapshots without adding mappings to this Aarambh project.

Create a webhook lead source in the **Aarambh client workspace** under **Lead sources**. Its `form_id` must be exactly `meta_ads_landing`. Copy that source's private token into the server environment. The browser sends JSON to same-origin `/api/lead`; the relay sends it to the CRM with `Authorization: Bearer <token>` and `Idempotency-Key: LEAD_SESSION_ID:REVISION`. For this two-step form, revision 1 is the partial contact snapshot (`step_id: contact`) and revision 2 is the complete contact and qualification snapshot (`step_id: qualification`). The server calculates scoring. Use these server-only variables:

```text
CRM_LEAD_UPSERT_URL=https://crm.keepitimportant.com/api/webhooks/lead-submissions
CRM_WEBHOOK_TOKEN=the-source-token-from-the-Aarambh-workspace
```

Put those variables in ignored `.env.local` for local testing, then set the same values in the hosting provider and redeploy. Retain the existing `APPS_SCRIPT_URL` server variable to save every revision to Google Sheets and keep its email notifications. The relay sends to the CRM first, then Apps Script; if Sheets fails, the browser retains the same revision for a safe retry. The private token must never go in browser JavaScript or the repository. A static-only host cannot run `/api/lead`; use Vercel or an equivalent serverless host. Check `/api/lead?action=health` after deployment: `destination` should be `crm_upsert`, `google_sheets_also_configured` should be `true`, and both routes configured.

On a network failure, the form retries once and then stores the original payload in the browser's `localStorage` queue. It retries queued records on page load or when the browser comes back online. The original `submitted_at`, revision, idempotency key and signed server visitor context stay fixed on retry, so the CRM receives identical JSON. CRM validation errors and `409` conflicts appear in the form, with a WhatsApp fallback; they are not silently treated as delivered. Browser storage can be cleared or unavailable, so delivery is confirmed only after a valid CRM receipt. The form validates names and phone format. The form does not verify phone ownership; an OTP or follow-up call would be needed for that.

The form captures current URL UTMs, `fbclid`, `_fbc`, `_fbp`, landing URL and referrer. A same-origin server call signs the visitor IP and user agent from the incoming request before sending; the relay verifies them and forwards them to the CRM. The browser Pixel `Lead` event and `meta_capi_data.step1_lead_event_id` use the same ID for Meta deduplication. The CRM source must have the correct workspace Meta connection for server events. Meta match quality also depends on data the form actually collects; it does not collect email, so no email match value is sent.

For a live check, submit a consented test contact through the page. Confirm revision 1 returns `201` with one CRM lead, revision 2 returns `200` with the same `lead_id`, and a retry of either exact revision returns `200` without creating a second lead. Open that lead in the CRM to confirm the five answers and attribution fields. Test with a real paid click when validating Meta click IDs and browser/server event deduplication.

If the CRM returns `403 FORM_MISMATCH`, the token belongs to a source with another `form_id`; create or update the Aarambh source to `meta_ads_landing` and use its matching token before deploying. No lead is saved on that response.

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
