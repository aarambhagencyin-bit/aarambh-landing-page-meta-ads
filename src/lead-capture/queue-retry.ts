import { flushPendingWebhooks } from './webhook';

void flushPendingWebhooks();
window.addEventListener('online', () => { void flushPendingWebhooks(); });
