# Aarambh Agency landing page

## Brand and page scrolling

The landing, thank-you and privacy pages use the 2026 parchment/ink/Neel identity. The original Hindi logos, आ favicons, sharing preview and paper textures are supplied by `Aarambh-Web-Kit.zip` and integrated into the pages. See [brand implementation and PDF rule checklist](docs/brand-implementation.md) for asset integration and review details.

`npm run build` builds both the form and the independent Lenis scrolling bundle. With `npm run dev` running, `npm run test:browser` verifies responsive layouts, navigation, scrolling and mocked form submissions. Review screenshots are saved to `output/brand-review/`.

A static landing page for Meta ads. The two-step lead form is mounted inside the existing hero and lower-page form cards. The surrounding page layout and styles stay in `index.html` and `style.css`.

## Existing Google Sheets connection

The deployed Google Sheets integration continues to use the existing server-side `APPS_SCRIPT_URL`. Keep that hosting setting in place. The relay translates the new form into the same flat `lead_id`, `lead_stage`, `full_name`, `whatsapp_number` and attribution fields and sends both contact and completed revisions to Apps Script. Cached older forms are supported too. A success requires Apps Script's existing `ok` or `ignored` acknowledgement; failures remain queued for retry.

Routing precedence is explicit CRM upsert, then the existing Apps Script connection, then the separate CRM create/update routes. No endpoint, token or Google Sheet identifier is shipped in browser assets.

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

**For deployments using the separate CRM create route only:** The supplied webhook creates leads but treats a repeated submission as a duplicate. The new versioned JSON contract is ready; set `CRM_LEAD_UPSERT_URL` when the CRM implements the single upsert endpoint. Until then, `/api/lead` converts revision 1 to the old create payload. It sends revision 2 only if the old `CRM_STEP2_UPDATE_URL` is configured; otherwise the browser queues it for retry. The thank-you page reports that contact was received but optional answers are unconfirmed.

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

The browser sends JSON to the same-origin `/api/lead` route. That route sends JSON to the CRM with `Authorization: Bearer <token>` and a stable `Idempotency-Key` for each form, lead session, and revision. The URL and token live only in server environment variables:

```text
CRM_LEAD_UPSERT_URL=your-new-single-upsert-url
CRM_CREATE_WEBHOOK_URL=your-create-webhook-url
CRM_STEP2_UPDATE_URL=your-step-2-update-url
CRM_WEBHOOK_TOKEN=your-private-token
```

The latest create URL and token are in an ignored, owner-readable `.env.local` file for local use. `CRM_LEAD_UPSERT_URL` is intentionally unset until the CRM provides an endpoint that returns the required JSON receipt. When it is set, the relay sends every revision there and checks its receipt. Set the same variables in the hosting provider before deployment. Do not put the token in browser JavaScript. A static-only host cannot run `/api/lead`; use Vercel or an equivalent serverless host.

On a network failure or missing Step 2 update route, the form retries once and then stores the payload in the browser's `localStorage` queue. It retries queued records on the landing and thank-you pages when they load or the browser comes back online, and offers a WhatsApp fallback. Browser storage can be cleared or unavailable, so delivery is only confirmed after the CRM returns 2xx. The form validates names and phone format. A client-only hidden-field redirect was removed because browser autofill could silently discard real enquiries. Server honeypot checks remain for legacy requests. The form does not verify phone ownership; an OTP or follow-up call would be needed for that.

The form captures Meta cookies and URL attribution parameters in `sessionStorage`. It requests public IP data from [ipify](https://www.ipify.org/) using `https://api.ipify.org?format=json`; if that request fails, the IP field is `null`.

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
