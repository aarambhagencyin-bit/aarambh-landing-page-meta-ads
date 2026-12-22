> Current CRM form behavior (22 December 2026): the landing page submits only when finished. Continue sends no lead and fires no browser Lead. The CRM receives one completed snapshot and available attribution; a paid browser Lead follows confirmed delivery. Earlier partial/contact-capture checks below describe the previous rollout. Use [the current CRM contract](crm-lead-contract.md) for the final-only flow.

# Deploy and verify Meta tracking

The December 21 screenshots show several different event/report windows. They do not establish that every Lead has a 6.1 match score or that all current submissions are duplicated.

| Screenshot | What it means and what changes |
| --- | --- |
| Total deduplication coverage 29.75% | IDs being present on both channels is insufficient: the same event needs the same ID **and** event name in the same dataset. New eligible browser PageViews have unique IDs; the optional `/api/meta-pageview` → Apps Script → CAPI route carries the same ID. Lead already shares its contact-capture ID; completion and retries retain it. |
| PageView coverage 47% | This is a seven-day average. The supplied graph already shows 100% on the most recent days. Do not recreate old PageViews to repair the historical average. Pairing future real visits addresses the code gap found here; other senders in this dataset still need checking. |
| Match quality 6.1; phone/email 1.87% | Check this per event. Anonymous PageViews do not have a submitted phone or email. Lead sends the supplied phone/name, real browser identifiers and server-observed IP. The browser visitor ID now reaches Sheets/CAPI, and form submission refreshes late cookies. This form does not collect email; it cannot provide email for every event. |
| Data freshness “Hourly” | When the new relay is enabled, PageViews are forwarded at SDK load or after a 1.5-second fallback; lead capture forwards immediately. Original event times are retained for retries. Inspect current individual server event times and Apps Script failures; a dashboard summary alone does not identify the source of delay. |
| Order ID missing | This funnel sends enquiries, not purchases. An order ID or fake conversion value should not be added to resolve this panel. |

## Publish in this order

1. Open the Google Sheet → **Extensions → Apps Script**. Back up the current script, then replace its existing `Code.gs` with [the complete replacement](../integrations/google-apps-script/Code.gs). Do not create a second file containing duplicate functions.
2. Keep the existing Script Properties: `CAPI_TOKEN`, `PIXEL_ID`, and the optional test code. **PIXEL_ID must be `1740121744339013`**, matching the site's Pixel. Keep the existing qualified-lead edit trigger. New storage columns are appended automatically; existing data and your custom columns remain.
3. Save, then **Deploy → Manage deployments → existing web app → Edit (pencil) → Version: New version → Deploy**. Set **Execute as: Me** and **Who has access: Anyone**, including unsigned-in visitors. Vercel's server cannot sign into Google; restricting the web app to Google-account users returns a sign-in page instead of saving the lead. Keep the existing deployment URL. [Google deployment instructions](https://developers.google.com/apps-script/concepts/deployments).
4. In Events Manager, inspect the existing server PageView connection **before enabling an additional sender**. Your screenshots already show server PageViews and recent 100% coverage, although the supplied original Apps Script only sends Lead/QualifiedLead. That existing PageView connection is outside the provided code. If it can use the new Pixel event IDs correctly, keep it and leave `META_PAGEVIEW_RELAY_ENABLED` unset. If replacing its PageViews for this landing page, disable/exclude only that overlapping sender for this site, then set Vercel's server-side `META_PAGEVIEW_RELAY_ENABLED=true` to activate the new relay. Do not run two CAPI PageView senders with unrelated IDs.
5. Publish this repository's website changes on Vercel. Retain its server-side `APPS_SCRIPT_URL` pointing to that web app's `/exec` URL. The new route reuses this connection and its existing CAPI properties; no token belongs in browser code. Apps Script must be updated first, since the old version rejects PageView messages. With the relay toggle absent, `/api/meta-pageview` returns `skipped` and sends no event; shared browser event IDs and Lead improvements still apply.
6. Check that the existing explicit `CRM_LEAD_UPSERT_URL` setting is not unintentionally selecting a different lead destination. Routing precedence remains CRM upsert → Apps Script → separate CRM routes. Do not remove a deliberately configured CRM integration.

Saving the Apps Script file alone does not change the deployed version. Preparing local website files alone does not publish the site. The existing GitHub repository is connected to Vercel; pushes to `main` trigger deployment.

For connection debugging, `/api/lead?action=health` reports configured routing without making upstream requests. `/api/lead?action=health&verify=1` additionally performs a read-only GET to the configured Google web app and reports a safe classification and deployment-ID suffix, without exposing URLs or credentials. An unsigned-in request should return `Aarambh Meta Ads lead endpoint is live`; a Google sign-in page means the access settings still need updating. This verifies access, not row or email delivery. A live save test is a separate action that can create a row and send normal owner notifications.

## Verify without inflating live results

Current-form updates add separate qualification/profile columns, numeric scores and tiers, campaign/ad IDs, and stored Meta eligibility. Replace and redeploy `Code.gs` to enable them. Both owner inboxes remain recipients; the actual sender follows the deployment's Google execution account. Display name/reply-to do not change that account. Completion messages omit the old unanswered budget/goal/decision questions. Direct/other website alerts carry `[Website]`, which is an email label rather than a Meta event.

Direct enquiries send neither browser Meta events nor Apps Script Lead, qualified, or PageView events. Explicit false eligibility is also retained in the Sheet for later manual qualification. Meta partial events use real contact/cookie/visitor data and attribution, while qualification scores are withheld until answers exist. Completion updates the row and emails without a second Lead; updated scoring is available in the separate manual qualified event. Live paid testing must use Meta Test Events / `CAPI_TEST_CODE`; automated regression tests mock Meta and do not add campaign conversions.

Use Events Manager → the matching dataset → **Test events**. Copy its server test-event code into Apps Script **Project Settings → Script Properties → `CAPI_TEST_CODE`**. Use the Test Events browser-opening flow for the browser signal. Merely setting the server property does not place ordinary browser visits in test mode. Test using your own valid contact information and label the name as a test, since a test submission still writes to Sheets and can send the normal alert emails. [Meta test-event instructions](https://developers.facebook.com/documentation/ads-commerce/conversions-api/using-the-api).

| Action | Expected result |
| --- | --- |
| Open a plain URL in a fresh visit | No Meta Pixel or server PageView from this implementation. A submitted enquiry still reaches Sheets. |
| Open `https://go.aarambhagency.in/?utm_source=MetaAds&utm_medium=MetaAds&utm_campaign=tracking-check` | With the new relay enabled (or a correctly paired existing server connection), one PageView action with browser/server copies sharing `event_name=PageView` and the same event ID. This visit creates no lead row and no lead email. |
| Submit name + valid WhatsApp | One Sheet enquiry row and one Lead action, with browser/server copies using the same event ID. Inspect available server matching fields: hashed phone/name, user agent, IP, and available `_fbp`/`_fbc`. |
| Finish the rest of the form | The same row becomes Complete; no second standard Lead is sent. A completion notification is a separate message, not another conversion. |
| Retry the same delivery | The stored enquiry/event IDs remain the same. Successful Meta sends and notifications are not repeated. |
| Mark a paid row qualified twice | One separate `QualifiedLead_MetaAds` event. This is a qualification signal, not an additional standard Lead. Direct rows send no qualification event. |

Your ad URL with UTMs alone qualifies as a paid visit but does not supply a real Meta click ID. `_fbc` is included only when an actual current `fbclid` exists; do not invent one to reach 100% coverage. `_fbp` also depends on browser storage and Pixel availability. Browser/server raw received counts may differ; the paired copies represent one action after Meta deduplication. [Meta deduplication rules](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events).

Pixel receives an explicitly SHA-256 hashed visitor ID; the form/Sheet retain the underlying opaque UUID and Apps Script hashes that same value before CAPI delivery. Meta receives the same representation on both channels. Meta notes that external IDs are not displayed in Test Events; verify their presence through its Advanced Matching parameter diagnostics and compare the browser payload / stored Sheet ID during debugging. [Meta external ID guidance](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/external-id).

Check **Apps Script → Executions** for failures, and Vercel function logs / browser Network for `/api/meta-pageview` and `/api/lead`. PageView failures never block form submission. PageViews do not use the lead queue or replay historical events; the script suppresses immediate repeated IDs and Meta receives the same ID if a delivery is repeated.

After testing, remove `CAPI_TEST_CODE` from Script Properties so real CAPI events resume normal processing. No redeploy is needed for a property-only change. Do not use `testCapi()` without a test code; the helper rejects this.

## Check other senders and reassess

In Events Manager, inspect the **Lead** and **PageView** event details separately, with the same date range and website filter. Confirm browser and server send to the same dataset. Review any existing Event Setup Tool rules, GTM tags, Conversions API Gateway or partner integrations: another Lead fired on button click / thank-you URL, or a second PageView sender with unrelated IDs, can still create duplicates. Remove only overlapping rules for this landing page after confirming their source; this repository cannot edit those account settings.

New events should show the shared IDs in Test Events first. Reassess deduplication over the following 48 hours and coverage across the next seven-day window shown in the screenshots. Historical events cannot be rewritten. The recent 100% points are encouraging but do not by themselves verify the new code. Neither a 10/10 score nor a specific reporting threshold is guaranteed. [Meta verification and freshness guidance](https://developers.facebook.com/documentation/ads-commerce/conversions-api/verifying-setup).

Local unit/browser checks mock Meta, Sheets and the form endpoint; they do not send live test conversions or prove account-side deduplication.
