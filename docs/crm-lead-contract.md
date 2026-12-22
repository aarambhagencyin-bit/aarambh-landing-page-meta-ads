# CRM lead submission contract (version 2)

Each landing page owns its questions and layout. This landing page sends a single full snapshot only when the visitor finishes the form. Every form requires a phone number. The CRM exposes one authenticated create-or-update endpoint, configured locally as `CRM_LEAD_UPSERT_URL` (suggested CRM path: `POST /api/webhooks/lead-submissions`). The browser calls only the same-origin `/api/lead` relay; the Bearer token is server-side.

## Request

```http
POST /api/webhooks/lead-submissions
Authorization: Bearer <server-side-token>
Idempotency-Key: <lead_session_id>:<revision>
Content-Type: application/json
```

```json
{
  "schema_version": 2,
  "form_id": "meta_ads_landing",
  "form_version": "1",
  "lead_session_id": "11111111-1111-4111-8111-111111111111",
  "revision": 1,
  "status": "complete",
  "step_id": "qualification",
  "submitted_at": "2026-12-19T00:00:00.000Z",
  "contact": {
    "full_name": "Ramesh Patel",
    "phone_e164": "+919876543210"
  },
  "answers": [
    {
      "question_id": "business_category",
      "label": "Business category",
      "type": "single_select",
      "value": "healthcare",
      "display_value": "Clinic / Doctor / Healthcare"
    }
  ],
  "scoring": {
    "lead_score": 30,
    "lead_tier": "Tier C - Low Intent",
    "is_qualified": false
  },
  "meta_capi_data": {
    "step1_lead_event_id": "22222222-2222-4222-8222-222222222222",
    "step2_qualified_event_id": null,
    "fbclid": null,
    "fbc": null,
    "fbp": null,
    "client_ip_address": null,
    "client_user_agent": "browser user agent",
    "event_source_url": "https://example.com/landing"
  },
  "utms": {
    "utm_source": null,
    "utm_medium": null,
    "utm_campaign": null,
    "utm_content": null,
    "utm_term": null,
    "ad_id": null,
    "adset_id": null,
    "campaign_id": null
  }
}
```

This page sends `revision: 1`, `status: "complete"`, and `step_id: "qualification"` as its first and only snapshot. The CRM requires revision 1 for the first snapshot; it can already have complete status and all answers. Continue does not submit, and the server rejects partial requests from old cached clients. A retry preserves the exact original body and `SESSION_ID:REVISION` key. One key identifies one submission, not every future enquiry from the same person.

The browser uses `meta_ads_landing` for local question validation and scoring. The server replaces the outgoing `form_id` with `CRM_FORM_ID` when configured, matching the CRM source token. Retries retain the same session and revision.

`form_id` and `question_id` are stable IDs; `form_version` identifies the question set. Labels make answers readable. The optional answers array contains all supplied values. `contact.phone_e164` carries the phone; this form does not collect email. `landing_page_url` repeats the event source URL, and `referrer_url` is included when available. The server checks the browser Origin against the website origin, then sends the server-derived `X-Form-Origin` and `Origin` for the approved-domain check. `CRM_WEBSITE_ORIGIN` supplies the origin only when a non-browser caller has no host URL.

The landing page has two UI steps but sends only the completed revision, with its score calculated in the trusted relay. Other form IDs are accepted with `scoring: null` until their own scoring rules are added to the relay. The CRM must save every score tier, including unqualified leads.

## Response

Return **201** when creating a lead and **200** when updating or safely replaying a request. Only return success after the submission is saved.

```json
{
  "lead_id": "crm_123",
  "lead_session_id": "11111111-1111-4111-8111-111111111111",
  "saved_revision": 1,
  "status": "complete"
}
```

For errors, return JSON with an HTTP 4xx or 5xx status:

```json
{"error":{"code":"INVALID_PHONE","message":"A valid phone is required"}}
```

## CRM save rules

- Use `(form_id, lead_session_id)` as the unique lead identity. Store the latest full answer snapshot and each processed idempotency key.
- A retry with the same key and body returns the same receipt without creating another lead. The same revision with changed content returns **409**.
- An older revision must not overwrite a newer snapshot. A completed lead must not revert to partial. If an older request arrives after a newer one, return the current receipt with its `saved_revision`.
- Treat `Idempotency-Key` as opaque. The relay generates one stable key for each `(form_id, lead_session_id, revision)`; retries reuse it.
- Validate the common envelope and phone number. The page relay validates its own question choices and recalculates its score before forwarding.

Use `CRM_LEAD_UPSERT_URL` for this form. The server token is `CRM_WEBHOOK_TOKEN`; both belong in hosting environment settings. The public browser bundle calls only `/api/lead`. The verified production origin for Approved website domains is `https://go.aarambhagency.in`.


## Ad attribution versus lead storage

All enquiries are stored regardless of their marketing source. `is_meta_ad_lead` and `send_meta_events` are computed from current-visit UTM source and medium. The owner's current ad links use `utm_source=MetaAds&utm_medium=MetaAds`; the campaign name is unrestricted. Standard Meta paid UTMs are supported too. `fbclid` or a Meta cookie alone never enables conversion events.

For non-ad leads, `meta_capi_data.step1_lead_event_id` and `step2_qualified_event_id` are null. Attribution is retained regardless of event eligibility: URL `fbclid`, cookie `_fbc` as `fbc`, cookie `_fbp` as `fbp`, all bounded `utm_*` parameters, the page URL and browser user agent. Missing identifiers are null. The relay validates and stores completed contact/qualification data, and does not require Meta event IDs on non-ad submissions. CRM integrations **must honor `send_meta_events: false`** before sending any Meta Lead or QualifiedLead; do not generate replacement event IDs for excluded records. Apps Script receives the same flags and an empty flat `event_id` for non-ad leads. The updated Apps Script in `integrations/google-apps-script/Code.gs` also filters the manual qualified-lead dropdown by the row's source/medium.


Cached completed snapshots using the previous UI-step revision 2 are forwarded as CRM revision 1 with the same stable `<session>:1` key. The relay acknowledges their local revision 2 only after the CRM confirms the complete revision 1, so older browser queues can clear. New browsers use revision 1 end to end. Partial snapshots remain rejected.
