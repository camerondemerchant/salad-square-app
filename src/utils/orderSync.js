// Bulletproof free real-time sync between Salad Square Customer & Management apps
// Combines EventSource (instant SSE), 3s HTTPS poll fallback (mobile-reliable),
// and BroadcastChannel (0ms same-browser sync).

export const SYNC_CHANNEL = 'salad-square-live-v2-cdm';
const ORDERS_URL = `https://ntfy.sh/${SYNC_CHANNEL}-orders`;
const UPDATES_URL = `https://ntfy.sh/${SYNC_CHANNEL}-updates`;

function getBC(name) {
  try {
    return typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(name) : null;
  } catch {
    return null;
  }
}

export async function sendOrderToStore(order) {
  const payload = { type: 'NEW_ORDER', order };
  const bc = getBC(`${SYNC_CHANNEL}-orders`);
  if (bc) {
    bc.postMessage(payload);
    bc.close();
  }
  try {
    const res = await fetch(ORDERS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function sendCustomerMessage(orderId, customerName, message) {
  const payload = {
    type: 'CUSTOMER_MESSAGE',
    orderId,
    customerName,
    message,
    sentAt: new Date().toISOString(),
  };
  const bc = getBC(`${SYNC_CHANNEL}-orders`);
  if (bc) {
    bc.postMessage(payload);
    bc.close();
  }
  try {
    const res = await fetch(ORDERS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function parseNtfyLines(text, onMessage) {
  if (!text) return;
  const lines = text.split('\n');
  for (const line of lines) {
    if (!line.trim()) continue;
    try {
      const wrapper = JSON.parse(line);
      if (wrapper?.event === 'message' && wrapper?.message) {
        const data = JSON.parse(wrapper.message);
        onMessage(data);
      }
    } catch {
      // ignore non-JSON frames
    }
  }
}

export function subscribeStoreUpdates(onUpdate) {
  let active = true;
  const seen = new Set();

  const dispatch = (data) => {
    if (!active || !data) return;
    const key = `${data.type}:${data.orderId}:${data.status || ''}:${data.sentAt || ''}`;
    if (seen.has(key)) return;
    seen.add(key);
    onUpdate(data);
  };

  // 1. Same-browser instant sync
  const bc = getBC(`${SYNC_CHANNEL}-updates`);
  if (bc) bc.onmessage = (e) => dispatch(e.data);

  // 2. HTTPS SSE live stream with since=all
  let es = null;
  if (typeof EventSource !== 'undefined') {
    es = new EventSource(`${UPDATES_URL}/sse?since=all`);
    es.onmessage = (evt) => {
      try {
        const wrapper = JSON.parse(evt.data);
        if (wrapper?.event === 'message' && wrapper?.message) {
          dispatch(JSON.parse(wrapper.message));
        }
      } catch {
        // ignore keepalives
      }
    };
  }

  // 3. Reliable 3-second polling fallback (guarantees mobile Pixel wakes up with latest status)
  const poll = async () => {
    try {
      const res = await fetch(`${UPDATES_URL}/json?poll=1&since=all`, { cache: 'no-store' });
      if (res.ok) parseNtfyLines(await res.text(), dispatch);
    } catch {
      // ignore offline blips
    }
  };
  poll();
  const timer = setInterval(poll, 3000);

  return () => {
    active = false;
    clearInterval(timer);
    if (es) es.close();
    if (bc) bc.close();
  };
}
