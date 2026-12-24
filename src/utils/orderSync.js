// True real-time two-way WebSocket sync via MQTT over WSS (broker.emqx.io)
// Zero API keys, zero accounts, zero HTTP 429 rate limits, retained messages
// so late-joining devices ALWAYS receive active orders and latest status updates.
import mqtt from 'mqtt';

export const SYNC_CHANNEL = 'saladsquare/cdm/v3';
const BROKER_URL = 'wss://broker.emqx.io:8084/mqtt';

let client = null;
let listeners = new Set();

function getBC(name) {
  try {
    return typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(name) : null;
  } catch {
    return null;
  }
}

function getClient() {
  if (client) return client;
  const clientId = `ss_cust_${Math.random().toString(16).slice(2, 10)}`;
  client = mqtt.connect(BROKER_URL, {
    clientId,
    clean: true,
    reconnectPeriod: 2000,
    connectTimeout: 8000,
  });

  client.on('connect', () => {
    client.subscribe(`${SYNC_CHANNEL}/updates/#`, { qos: 1 });
    client.subscribe(`${SYNC_CHANNEL}/messages/#`, { qos: 1 });
  });

  client.on('message', (topic, message) => {
    try {
      const data = JSON.parse(message.toString());
      listeners.forEach((fn) => fn(data));
    } catch {
      // ignore malformed messages
    }
  });

  return client;
}

export async function sendOrderToStore(order) {
  const payload = { type: 'NEW_ORDER', order };
  const bc = getBC('ss-v3-orders');
  if (bc) {
    bc.postMessage(payload);
    bc.close();
  }
  const c = getClient();
  c.publish(`${SYNC_CHANNEL}/orders/${order.id}`, JSON.stringify(payload), { qos: 1, retain: true });
  return true;
}

export async function sendCustomerMessage(orderId, customerName, message) {
  const sentAt = new Date().toISOString();
  const payload = {
    type: 'CUSTOMER_MESSAGE',
    orderId,
    customerName,
    message,
    sentAt,
  };
  const bc = getBC('ss-v3-orders');
  if (bc) {
    bc.postMessage(payload);
    bc.close();
  }
  const c = getClient();
  c.publish(
    `${SYNC_CHANNEL}/messages/${orderId}/${Date.now()}`,
    JSON.stringify(payload),
    { qos: 1, retain: true }
  );
  return true;
}

export function subscribeStoreUpdates(onUpdate) {
  const seen = new Set();
  const dispatch = (data) => {
    if (!data) return;
    const key = `${data.type}:${data.orderId}:${data.status || ''}:${data.sentAt || ''}`;
    if (seen.has(key)) return;
    seen.add(key);
    onUpdate(data);
  };

  listeners.add(dispatch);
  getClient();

  const bc = getBC('ss-v3-updates');
  if (bc) bc.onmessage = (e) => dispatch(e.data);

  return () => {
    listeners.delete(dispatch);
    if (bc) bc.close();
  };
}
