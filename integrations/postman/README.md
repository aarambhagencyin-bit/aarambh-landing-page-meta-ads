# Reusable CRM form connection

Use this once for each **form**, inside the **client workspace that owns its leads**. A client can have several forms. Each form gets a source token; each submission gets its own `lead_session_id`.

1. In the CRM, select the client workspace, open **Lead sources**, and create a form source. Choose a stable `form_id` such as `meta_ads_landing`. The CRM shows the private token once.
2. Import [CRM-dynamic-form.postman_collection.json](CRM-dynamic-form.postman_collection.json) into Postman. Set `source_token` in a private Postman environment, not in the collection. Set the collection's `form_id` to the exact value shown by the CRM, and enter a consented test `full_name` and `phone_e164` such as `+919123456789`.
3. Send **1. Contact snapshot**. Expect `201`, a `lead_id`, and `saved_revision: 1`. Send it again unchanged to verify a safe `200` replay.
4. Edit **2. Complete snapshot** to use this form's actual question IDs, readable labels, types and values. Include **all** answers collected so far. Send it and expect `200` with the same `lead_id`, `saved_revision: 2`, and `status: complete`. Send it again unchanged to verify a safe replay.
5. Open the lead in the CRM. Its answers and available attribution should appear without manual field mapping. The CRM creates form answer fields from stable `question_id` values for the first 64 questions; all answers remain in the saved JSON.
6. Configure the landing page's **server** to send every real visitor snapshot to the same webhook URL with `Authorization: Bearer SOURCE_TOKEN` and `Idempotency-Key: LEAD_SESSION_ID:REVISION`. Keep the token out of browser code. Postman verifies the connection; the landing page server sends ongoing entries.

For production submissions, include the current landing URL, referrer, UTMs, `fbclid`, `_fbc`, `_fbp`, and the visitor IP and user agent obtained by the form server when available. When the page fires a browser Pixel `Lead` event, set `meta_capi_data.step1_lead_event_id` to that same event ID. The Postman sample intentionally omits Meta identifiers because it is a connection test, not a real ad click.

For another visitor, clear the collection variables `lead_session_id`, `revision_1_submitted_at`, `revision_2_submitted_at`, and `crm_lead_id`. The collection generates a new session and timestamps on the next run. For a retry, leave them unchanged so the body and idempotency key stay identical.

For forms with more than two steps, duplicate the completion request for each later step, increase `revision`, use the actual `step_id`, include every answer collected so far, and set `status: partial` until the final step. The source token and `form_id` remain the same for that form.

The Aarambh landing page uses `form_id: meta_ads_landing` and its own server relay. Other clients' landing pages use their own source tokens and form IDs; their CRM answer fields do not require edits to this Aarambh project.
