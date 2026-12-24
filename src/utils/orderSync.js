// Real-time two-way WebSocket sync via HiveMQ MQTT over WSS
// Verified retain: true support, zero accounts, zero API keys, zero rate limits.
import mqtt from 'mqtt';

export const SYNC_CHANNEL = 'saladsquare/cdm/v4';
const BROKER_URL = 'wss://broker.hivemq.com:8884/mqtt';

let client = null;
let listeners = new Set();
let statusListeners = new Set();
let syncReqListeners = new Set();
let pendingQueue = [];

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
    statusListeners.forEach((fn) => fn('live'));
    client.subscribe(`${SYNC_CHANNEL}/updates/#`, { qos: 1 });
    client.subscribe(`${SYNC_CHANNEL}/messages/#`, { qos: 1 });
    client.subscribe(`${SYNC_CHANNEL}/sync`, { qos: 1 });

    // Flush queued publishes
    while (pendingQueue.length > 0) {
      const { topic, body, retain } = pendingQueue.shift();
      client.publish(topic, body, { qos: 1, retain });
    }
  });

  client.on('reconnect', () => statusListeners.forEach((fn) => fn('reconnecting')));
  client.on('offline', () => statusListeners.forEach((fn) => fn('reconnecting')));
  client.on('error', () => statusListeners.forEach((fn) => fn('reconnecting')));

  client.on('message', (topic, message) => {
    const raw = message.toString();
    if (!raw) return;
    try {
      const data = JSON.parse(raw);
      if (data?.type === 'SYNC_REQUEST') {
        syncReqListeners.forEach((fn) => fn());
        return;
      }
      listeners.forEach((fn) => fn(data));
    } catch {
      // ignore malformed messages
    }
  });

  return client;
}

function publishSafe(topic, payload, retain = true) {
  const body = JSON.stringify(payload);
  const c = getClient();
  if (c.connected) {
    c.publish(topic, body, { qos: 1, retain });
  } else {
    pendingQueue.push({ topic, body, retain });
  }
}

export function sendOrderToStore(order) {
  const payload = { type: 'NEW_ORDER', order };
  const bc = getBC('ss-v4-orders');
  if (bc) {
    bc.postMessage(payload);
    bc.close();
  }
  publishSafe(`${SYNC_CHANNEL}/orders/${order.id}`, payload, true);
  return true;
}

export function sendCustomerMessage(orderId, customerName, message) {
  const sentAt = new Date().toISOString();
  const payload = {
    type: 'CUSTOMER_MESSAGE',
    orderId,
    customerName,
    message,
    sentAt,
  };
  const bc = getBC('ss-v4-orders');
  if (bc) {
    bc.postMessage(payload);
    bc.close();
  }
  publishSafe(`${SYNC_CHANNEL}/messages/${orderId}/${Date.now()}`, payload, true);
  return true;
}

export function subscribeStoreUpdates(onUpdate, onSyncRequest, onStatusChange) {
  const seen = new Set();
  const dispatch = (data) => {
    if (!data) return;
    const key = `${data.type}:${data.orderId}:${data.status || ''}:${data.sentAt || ''}`;
    if (seen.has(key)) return;
    seen.add(key);
    onUpdate(data);
  };

  listeners.add(dispatch);
  if (onSyncRequest) syncReqListeners.add(onSyncRequest);
  if (onStatusChange) statusListeners.add(onStatusChange);

  const c = getClient();
  if (c.connected && onStatusChange) onStatusChange('live');

  const bc = getBC('ss-v4-updates');
  if (bc) bc.onmessage = (e) => dispatch(e.data);

  return () => {
    listeners.delete(dispatch);
    if (onSyncRequest) syncReqListeners.delete(onSyncRequest);
    if (onStatusChange) statusListeners.delete(onStatusChange);
    if (bc) bc.close();
  };
}
