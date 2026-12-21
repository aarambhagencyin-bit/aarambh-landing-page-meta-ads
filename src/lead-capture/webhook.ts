import type { FormSubmission } from './payload';

export type LeadReceipt = {
  lead_id: string;
  lead_session_id: string;
  saved_revision: number;
  status: 'partial' | 'complete';
};
export type DeliveryResult = { delivered: boolean; queued: boolean; receipt?: LeadReceipt };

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
      typeof item.lead_session_id === 'string' && Number.isInteger(item.revision)) : [];
  } catch { return []; }
}

function writeQueue(queue: FormSubmission[]): boolean {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    return true;
  } catch { return false; }
}

function enqueue(payload: FormSubmission): boolean {
  const queue = readQueue().filter((item) =>
    !(item.form_id === payload.form_id && item.lead_session_id === payload.lead_session_id &&
      item.revision === payload.revision));
  queue.push(payload);
  return writeQueue(queue);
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
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(25000)
  });
  if (!response.ok) throw new Error('CRM webhook rejected the lead');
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
  // Persist before the request so an interrupted page can retry on the next visit.
  const queued = enqueue(payload);
  if (webhookUrl()) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const receipt = await post(payload);
        clearDelivered(payload);
        return receipt ? { delivered: true, queued: false, receipt } : { delivered: true, queued: false };
      } catch { /* retry once */ }
    }
  }
  return { delivered: false, queued };
}

export function flushPendingWebhooks(): Promise<void> {
  if (!flushing) {
    flushing = (async () => {
      if (!webhookUrl()) return;
      const queue = readQueue();
      for (const payload of queue) {
        try {
          await post(payload);
          clearDelivered(payload);
        } catch {
          break;
        }
      }
    })().finally(() => { flushing = null; });
  }
  return flushing;
}
