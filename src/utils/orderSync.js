// Free zero-setup cross-device real-time sync with Salad Square Management

export const SYNC_CHANNEL = 'salad-square-live-sync-2026-cdm';

export async function sendOrderToStore(order) {
  try {
    await fetch(`https://ntfy.sh/${SYNC_CHANNEL}-orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ type: 'NEW_ORDER', order }),
    });
    return true;
  } catch {
    return false;
  }
}

export async function sendCustomerMessage(orderId, customerName, message) {
  try {
    await fetch(`https://ntfy.sh/${SYNC_CHANNEL}-orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({
        type: 'CUSTOMER_MESSAGE',
        orderId,
        customerName,
        message,
        sentAt: new Date().toISOString(),
      }),
    });
    return true;
  } catch {
    return false;
  }
}

export function subscribeStoreUpdates(onUpdate) {
  if (typeof EventSource === 'undefined') return () => {};
  const es = new EventSource(`https://ntfy.sh/${SYNC_CHANNEL}-updates/sse?since=12h`);
  es.onmessage = (evt) => {
    try {
      const wrapper = JSON.parse(evt.data);
      if (wrapper?.event === 'message' && wrapper?.message) {
        const data = JSON.parse(wrapper.message);
        onUpdate(data);
      }
    } catch {
      // ignore keepalive frames
    }
  };
  return () => es.close();
}
