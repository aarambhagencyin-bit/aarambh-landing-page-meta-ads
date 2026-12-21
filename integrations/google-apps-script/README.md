# Apply the Meta attribution filter to the existing Sheets script

## Match the deployed website route

The December 21 owner-pasted variant containing `SEND_LEAD_CAPI_FROM_SHEET = false` and `SEND_SHEET_QUALIFIED_EVENT = false` assumes an external CRM owns conversions. Production health currently reports `destination: google_sheets`, and this repository's `/api/lead` forwards to Apps Script without calling Meta. Using that variant on this route disables the server Lead and manual qualified signals. It also predates the current qualification columns and email formatting. Use this complete `Code.gs`, identified by the header `Sheets deployment: 2026-12-21-current-form`, and redeploy the existing Google web app. Its durable stamps and shared browser event ID prevent a second standard Lead on completion. No Vercel URL change is needed.

This version retains the two previously configured owner recipients. The pasted variant's `NOTIFY_EMAILS = [NOTIFY_EMAIL]` alerts only the agency inbox. Recipient selection does not change the Google account used as the sender.

After deployment, open the existing `/exec` URL with `?action=health` appended. It should return `script_version: "2026-12-21-current-form"` and `meta_lead_sender: "apps_script"`. This read-only check exposes no credentials/contact data and creates no Sheet row, email or Meta event. The normal URL without parameters retains its existing greeting for website connectivity checks.

## Current-form email and qualification update

Both owner recipients remain `aarambhagency.in@gmail.com` and `daxjoshi4@gmail.com`. Alerts use display name **Aarambh Agency** and reply-to `aarambhagency.in@gmail.com`. The actual From account is the Google identity executing the deployment; these options do not impersonate another Gmail address. [MailApp options](https://developers.google.com/apps-script/reference/mail/mail-app), [web-app execution identity](https://developers.google.com/apps-script/guides/web).

The updated replacement appends current-form columns (`business_category`, `pain_point`, `start_timeline`, `website`, `instagram`, `lead_score`, `lead_tier`, `is_qualified`), ad IDs and explicit Meta eligibility flags. Existing legacy columns and the manual `lead` dropdown are retained. Website/Instagram also remain in the combined legacy column, with enough space for the accepted URL length. Missing headers are added in one batch.

The website's server-recomputed numeric score now drives the corresponding tier and rating for current submissions. Legacy requests without that score retain the original budget/timing/decision-maker calculation. Completion emails list submitted answers and the current score/tier, omitting unanswered legacy fields instead of showing empty budget/goal/decision rows. Direct/other website alerts use `[Website]`; eligible paid alerts use `[Meta Ads]`. Partial and completion alerts are still stamped separately and sent once per phase.

New stored eligibility flags prevent direct or explicitly opted-out leads from later sending a qualified Meta event. An eligible partial generates one standard Lead with its browser event ID, real available match identifiers and campaign labels. It does not assign a quality tier to a contact-only Meta event. Completing the form does not resend Lead. Selecting the existing qualified dropdown sends the separate qualified event with updated score/category/campaign data. The derived `is_qualified` column is informational; `AUTO_SEND_QUALIFIED_EVENT` remains false.

These email and server-event enhancements require replacing **and redeploying** the existing external Apps Script project. A GitHub push alone cannot update that project. Keep its working public access settings and existing URL.

For the screenshots about match quality, deduplication and PageView coverage, follow the [deployment and Events Manager verification guide](../../docs/meta-events-rollout.md). Update this script before publishing the accompanying website PageView route.

`Code.gs` is a complete replacement of the script supplied by the owner. It keeps the same tab, headers, owner notifications, confirmation emails, partial-to-complete row updates, qualified-lead trigger, and recent-activity functions. Tokens remain in existing Script Properties, not in this file.

The conversion rule accepts the owner's current `utm_source=MetaAds&utm_medium=MetaAds` link, case-insensitively, with any campaign name. Standard Meta paid UTM combinations are also accepted. Plain/organic links, Google ad links, old cookies, or `fbclid` alone cannot qualify. Both `Lead` and `QualifiedLead_MetaAds` send functions check the rule. The manual dropdown reads the source/medium from the saved row. Saving a lead or sending owner notifications does not depend on eligibility.

## One enquiry, one lead

- The shared `lead_id` identifies an enquiry. Partial, complete, retries, and later richer answers update one row. A late partial cannot downgrade a completed enquiry. A genuinely new enquiry with a new ID can create another row even if the phone number is the same.
- Legacy requests without `lead_id` use `lead_session_id`, then `event_id`, then a deterministic phone fallback. The current website already supplies the same ID for both stages.
- Durable timestamps and event IDs are stored in new columns appended automatically to the existing Sheet. Duplicate protection does not expire with CacheService. Existing `meta_lead_sent_at` and `qualified_sent_at` values are respected.
- Meta Lead uses the initial browser event ID, and retries reuse the same ID and event time. Completion never creates another standard Lead after success. Only a response confirming `events_received > 0` marks a Meta delivery successful.
- Both submission and qualified-edit processing acquire the same script lock. Manual/automatic qualification shares one stored qualified event ID and success timestamp per enquiry.
- Paid PageViews can take a separate path that never opens Sheets or sends lead emails. Set the website server's `META_PAGEVIEW_RELAY_ENABLED=true` only after excluding/replacing any overlapping PageView integration; the screenshots already show an existing server sender. The new relay shares browser/server PageView IDs/times and visitor IDs using the same `CAPI_TOKEN` and `PIXEL_ID` properties. Anonymous visitors are not assigned invented phone/email/country data.
- Lead sends the real shared visitor ID, current available Meta cookies and original event time. The visitor IP is retained for a later qualification signal. Contact names are normalized before hashing.
- Owner alerts remain one partial notification and one completion update. Retries do not resend those notifications or the lead's confirmation email once their successful delivery is stamped. These two stage messages do not represent two leads.
- Unknown Meta delivery is retried only within 47 hours of the first attempt, conservatively inside Meta's 48-hour browser/server deduplication window. After that, the lead stays in Sheets and the script logs the unresolved delivery instead of sending a new potentially duplicate event. It does not promise third-party exactly-once delivery across arbitrary outages.

References: [Apps Script shared locks](https://developers.google.com/apps-script/reference/lock/lock-service), [Meta event ID deduplication](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events).

## Install

1. In the **existing** bound Apps Script project, replace the contents of its `Code.gs` with this complete file. Keep a copy of the old script for rollback. Do not add a second file with duplicate functions.
2. Save. Keep existing Script Properties (`CAPI_TOKEN`, `PIXEL_ID`, optional `CAPI_TEST_CODE`) and the installed `onSheetEdit` trigger.
3. Choose **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy** on the existing web-app deployment. Use **Execute as: Me** and **Who has access: Anyone**, including unsigned-in visitors, so Vercel can reach it without Google login. Keep the same URL. No change to `APPS_SCRIPT_URL` is needed.
4. Deploy accompanying website changes through the existing repository's `main` branch, which is connected to Vercel.

Local regression tests mock Google services, email, and Meta. They cover repeated partial/full submissions, fresh executions with an empty cache, out-of-order delivery, later richer answers, missing legacy IDs, uncertain Meta responses, expiry of the safe retry window, distinct later enquiries, and once-per-stage notifications. No real Sheets rows or Meta events were created during these tests. `testCapi()` requires `CAPI_TEST_CODE` before sending a test event.

This does not remove events already recorded by Meta. The external Apps Script project has not been changed automatically by preparing this file.
