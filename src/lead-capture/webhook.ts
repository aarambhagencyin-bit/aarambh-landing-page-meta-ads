import type { FormSubmission } from './payload';

export type LeadReceipt = {
  lead_id: string;
  lead_session_id: string;
  saved_revision: number;
  status: 'partial' | 'complete';
};
export type DeliveryError = { status: number; code: string; message: string };
export type DeliveryResult = { delivered: boolean; queued: boolean; receipt?: LeadReceipt; error?: DeliveryError };

class WebhookError extends Error {
  constructor(readonly detail: DeliveryError) { super(detail.message); }
}

const QUEUE_KEY = 'aarambh_pending_crm_webhooks';
const LEAD_ENDPOINT = '/api/lead';
let flushing: Promise<void> | null = null;

function webhookUrl(): string {
  return LEAD_ENDPOINT;
}

function readQueue(): FormSubmission[] {
  try {
    const value = JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]');
    return Array.isArray(value) ? value.filter((item): item is FormSubmission =>
      item?.schema_version === 2 && typeof item.form_id === 'string' &&
      item.status === 'complete' &&
      typeof item.lead_session_id === 'string' && Number.isInteger(item.revision)) : [];
  } catch { return []; }
}

function writeQueue(queue: FormSubmission[]): boolean {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    return true;
  } catch { return false; }
}

function withoutContext(payload: FormSubmission): string {
  const { visitor_context: _context, ...submission } = payload;
  return JSON.stringify(submission);
}

function enqueue(payload: FormSubmission): { queued: boolean; conflict: boolean; payload: FormSubmission } {
  const queue = readQueue();
  const existing = queue.find((item) =>
    item.form_id === payload.form_id && item.lead_session_id === payload.lead_session_id &&
    item.revision === payload.revision);
  if (existing) return { queued: true, conflict: withoutContext(existing) !== withoutContext(payload), payload: existing };
  queue.push(payload);
  return { queued: writeQueue(queue), conflict: false, payload };
}

async function withVisitorContext(payload: FormSubmission): Promise<FormSubmission> {
  if (payload.visitor_context) return payload;
  const response = await fetch('/api/lead?action=visitor-context', {
    mode: 'same-origin', signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error('Visitor context unavailable');
  const result: unknown = await response.json();
  if (!result || typeof result !== 'object') throw new Error('Invalid visitor context');
  if ('required' in result && result.required === false) return payload;
  if (!('context' in result) || !result.context || typeof result.context !== 'object' ||
      !('signature' in result.context) || typeof result.context.signature !== 'string') {
    throw new Error('Invalid visitor context');
  }
  const enriched = { ...payload, visitor_context: result.context as FormSubmission['visitor_context'] };
  const queue = readQueue();
  const index = queue.findIndex((item) => item.form_id === payload.form_id &&
    item.lead_session_id === payload.lead_session_id && item.revision === payload.revision);
  if (index >= 0) {
    queue[index] = enriched;
    if (!writeQueue(queue)) throw new Error('Could not preserve visitor context');
  }
  return enriched;
}

function clearDelivered(payload: FormSubmission): void {
  const queue = readQueue().filter((item) =>
    item.form_id !== payload.form_id || item.lead_session_id !== payload.lead_session_id ||
    item.revision > payload.revision);
  writeQueue(queue);
}

async function post(payload: FormSubmission): Promise<LeadReceipt | undefined> {
  const response = await fetch(webhookUrl(), {
    method: 'POST',
    mode: 'same-origin',
    keepalive: true,
    headers: { 'Content-Type': 'application/json',
      'Idempotency-Key': `${payload.lead_session_id}:${payload.revision}` },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(25000)
  });
  if (!response.ok) {
    let detail: unknown;
    try { detail = await response.json(); } catch { /* Keep a safe fallback. */ }
    const error = detail && typeof detail === 'object' && 'error' in detail
      ? (detail.error as Partial<DeliveryError>) : null;
    throw new WebhookError({
      status: response.status,
      code: typeof error?.code === 'string' ? error.code : 'LEAD_DELIVERY_FAILED',
      message: typeof error?.message === 'string' ? error.message : 'We could not save your details. Please retry.'
    });
  }
  const body: unknown = await response.json();
  if (typeof body !== 'object' || body === null) throw new Error('Invalid CRM receipt');
  if ('legacy' in body && body.legacy === true) return undefined;
  const receipt = body as Partial<LeadReceipt>;
  if (typeof receipt.lead_id !== 'string' || !receipt.lead_id ||
      receipt.lead_session_id !== payload.lead_session_id ||
      typeof receipt.saved_revision !== 'number' || receipt.saved_revision < payload.revision ||
      !['partial', 'complete'].includes(receipt.status || '') ||
      (payload.status === 'complete' && receipt.status !== 'complete')) {
    throw new Error('Invalid CRM receipt');
  }
  return receipt as LeadReceipt;
}

export async function sendWebhook(payload: FormSubmission): Promise<DeliveryResult> {
  if (payload.status !== 'complete') return { delivered: false, queued: false, error: {
    status: 422, code: 'FINAL_SUBMISSION_REQUIRED', message: 'Please finish the form before submitting.'
  } };
  // Persist before the request so an interrupted page can retry on the next visit.
  const entry = enqueue(payload);
  if (entry.conflict) return { delivered: false, queued: true, error: {
    status: 409, code: 'LOCAL_REVISION_CONFLICT',
    message: 'This form step was already saved with different details. Please contact us on WhatsApp.'
  } };
  let submission = entry.payload;
  try { submission = await withVisitorContext(submission); }
  catch { return { delivered: false, queued: entry.queued }; }
  if (webhookUrl()) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const receipt = await post(submission);
        clearDelivered(submission);
        return receipt ? { delivered: true, queued: false, receipt } : { delivered: true, queued: false };
      } catch (error) {
        if (error instanceof WebhookError && error.detail.status >= 400 && error.detail.status < 500 &&
          error.detail.status !== 429) {
          return { delivered: false, queued: entry.queued, error: error.detail };
        }
      }
    }
  }
  return { delivered: false, queued: entry.queued };
}

export function flushPendingWebhooks(): Promise<void> {
  if (!flushing) {
    flushing = (async () => {
      if (!webhookUrl()) return;
      const queue = readQueue();
      for (const payload of queue) {
        try {
          const submission = await withVisitorContext(payload);
          await post(submission);
          clearDelivered(submission);
        } catch {
          break;
        }
      }
    })().finally(() => { flushing = null; });
  }
  return flushing;
}
