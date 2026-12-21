import type { Qualification } from './leadScoring';
import type { DeliveryResult } from './webhook';

export type ConfirmationStatus = 'received' | 'partial_only' | 'queued' | 'failed';

export type Confirmation = {
  is_meta_ad_lead?: boolean;
  status: ConfirmationStatus;
  full_name: string;
  phone_e164: string;
  qualification: Qualification;
};

export function confirmationStatus(stepOne: DeliveryResult, stepTwo: DeliveryResult): ConfirmationStatus {
  if (stepTwo.delivered) return 'received';
  if (stepOne.delivered) return 'partial_only';
  if (stepOne.queued || stepTwo.queued) return 'queued';
  return 'failed';
}

export function redirectToThankYou(confirmation: Confirmation): void {
  try {
    sessionStorage.setItem('aarambh_form_confirmation', JSON.stringify(confirmation));
    const nameParts = confirmation.full_name.trim().toLowerCase().split(/\s+/);
    sessionStorage.setItem('aarambh_am', JSON.stringify({
      ph: confirmation.phone_e164,
      fn: nameParts[0] || '',
      ln: nameParts.length > 1 ? nameParts[nameParts.length - 1] : ''
    }));
  } catch { /* The status remains available in the URL. */ }
  window.location.assign(`thank-you.html?delivery=${confirmation.status}${confirmation.is_meta_ad_lead ? '&meta_ad=1' : ''}`);
}
