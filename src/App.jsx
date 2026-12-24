import React, { useEffect, useState } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { BRAND } from './data/menuData';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ScanQrPage from './pages/ScanQrPage';
import OrdersPage from './pages/OrdersPage';
import RewardsPage from './pages/RewardsPage';
import { sendOrderToStore, sendCustomerMessage, subscribeStoreUpdates } from './utils/orderSync';

const STORAGE_KEY = 'salad_square_state_v1';

const DEFAULT_STATE = {
  userName: 'Liliana',
  points: 14,
  orderMode: 'personal',
  stationNumber: '',
  targets: { cal: 580, fat: 18, pro: 45, carb: 40 },
  cart: [],
  orders: [],
  vouchers: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [activeTab, setActiveTab] = useState('home');
  const [showSettings, setShowSettings] = useState(false);
  const [syncStatus, setSyncStatus] = useState('connecting');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  // Listen live for status updates & store messages + re-sync active orders on request
  useEffect(() => {
    const unsub = subscribeStoreUpdates(
      (payload) => {
        if (!payload?.orderId) return;
        setState((prev) => ({
          ...prev,
          orders: prev.orders.map((ord) => {
            if (ord.id !== payload.orderId) return ord;
            if (payload.type === 'STATUS_UPDATE' && payload.status) {
              return { ...ord, status: payload.status };
            }
            if (payload.type === 'STORE_MESSAGE' && payload.message) {
              const exists = (ord.messages || []).some((m) => m.sentAt === payload.sentAt);
              if (exists) return ord;
              return {
                ...ord,
                messages: [...(ord.messages || []), { sender: 'store', text: payload.message, sentAt: payload.sentAt }],
              };
            }
            return ord;
          }),
        }));
      },
      () => {
        // Management requested a sync — re-broadcast all active orders immediately!
        setState((prev) => {
          prev.orders
            .filter((o) => (o.status || 'Received') !== 'Finished')
            .forEach((o) => sendOrderToStore(o));
          return prev;
        });
      },
      setSyncStatus
    );
    return unsub;
  }, []);

  const update = (patch) => setState((prev) => ({ ...prev, ...patch }));

  const addToCart = (item) => {
    setState((prev) => {
      const existing = prev.cart.find((c) => c.id === item.id);
      const cart = existing
        ? prev.cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
        : [...prev.cart, { ...item, qty: 1 }];
      return { ...prev, cart };
    });
  };

  const updateQty = (id, delta) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    }));
  };

  const removeItem = (id) => {
    setState((prev) => ({ ...prev, cart: prev.cart.filter((c) => c.id !== id) }));
  };

  const placeOrder = (orderDetails) => {
    const newOrder = {
      id: `SS${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'Received',
      messages: [],
      customerName: state.userName || 'Guest',
      ...orderDetails,
    };
    setState((prev) => ({
      ...prev,
      cart: [],
      orders: [newOrder, ...prev.orders],
      points: prev.points + orderDetails.pointsEarned,
    }));
    // Broadcast live to Salad Square Management app
    sendOrderToStore(newOrder);
    return newOrder;
  };

  const reorder = (items) => {
    setState((prev) => {
      let nextCart = [...prev.cart];
      for (const item of items) {
        const existing = nextCart.find((c) => c.id === item.id);
        if (existing) {
          nextCart = nextCart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + item.qty } : c));
        } else {
          nextCart.push({ ...item });
        }
      }
      return { ...prev, cart: nextCart };
    });
  };

  const redeemReward = (reward) => {
    if (state.points < reward.cost) return null;
    const code = `SQ-${reward.id.split('-')[1].toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setState((prev) => ({
      ...prev,
      points: prev.points - reward.cost,
      vouchers: [{ code, name: reward.name }, ...prev.vouchers],
    }));
    return code;
  };

  const messageStore = (orderId, text) => {
    const sentAt = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) =>
        ord.id === orderId
          ? { ...ord, messages: [...(ord.messages || []), { sender: 'customer', text, sentAt }] }
          : ord
      ),
    }));
    sendCustomerMessage(orderId, state.userName || 'Customer', text);
  };

  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#EFEAD9] flex justify-center">
      {/* Google Pixel mobile-first shell; looks great both on phone and desktop PC */}
      <div className="w-full max-w-[430px] min-h-screen bg-[#F7F3E9] flex flex-col shadow-[0_0_50px_rgba(27,94,58,0.12)] relative">
        <main className="flex-1 overflow-y-auto">
          {activeTab === 'home' && (
            <HomePage
              userName={state.userName}
              points={state.points}
              targets={state.targets}
              setTargets={(targets) => update({ targets })}
              onAddToCart={addToCart}
              onNavigate={setActiveTab}
              onOpenSettings={() => setShowSettings(true)}
            />
          )}
          {activeTab === 'menu' && (
            <MenuPage onAddToCart={addToCart} />
          )}
          {activeTab === 'qr' && (
            <ScanQrPage
              userName={state.userName}
              points={state.points}
              onEarnPoints={(pts) => update({ points: state.points + pts })}
            />
          )}
          {activeTab === 'orders' && (
            <OrdersPage
              cart={state.cart}
              onUpdateQty={updateQty}
              onRemoveItem={removeItem}
              onClearCart={() => update({ cart: [] })}
              orderMode={state.orderMode}
              setOrderMode={(orderMode) => update({ orderMode })}
              stationNumber={state.stationNumber}
              setStationNumber={(stationNumber) => update({ stationNumber })}
              orders={state.orders}
              onPlaceOrder={placeOrder}
              onMessageStore={messageStore}
              onReorder={reorder}
              onNavigate={setActiveTab}
              syncStatus={syncStatus}
            />
          )}
          {activeTab === 'rewards' && (
            <RewardsPage
              points={state.points}
              vouchers={state.vouchers}
              onRedeem={redeemReward}
              onNavigate={setActiveTab}
            />
          )}
        </main>

        <BottomNav activeTab={activeTab} onChange={setActiveTab} cartCount={cartCount} />

        {/* Settings & Brand About Modal */}
        {showSettings && (
          <div className="fixed inset-0 z-50 bg-black/45 flex items-end sm:items-center justify-center p-4">
            <div className="w-full max-w-[390px] bg-[#F7F3E9] rounded-3xl p-5 space-y-4 shadow-2xl border border-[#1B5E3A]/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img src="./logo.png" alt="Salad Square" className="w-11 h-11 rounded-2xl object-cover shadow-md ring-1 ring-[#1B5E3A]/10" />
                  <div>
                    <h2 className="text-base font-extrabold text-[#1B5E3A]">Salad Square</h2>
                    <p className="text-[11px] italic text-[#526458]">{BRAND.slogans[0]}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSettings(false)}
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1E2B22]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#2F3F34]">Greeting Name</label>
                <input
                  type="text"
                  value={state.userName}
                  onChange={(e) => update({ userName: e.target.value })}
                  className="w-full bg-white border border-[#DED8C7] rounded-xl px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#1B5E3A]"
                />
              </div>

              <div className="bg-[#DCE8D6] rounded-2xl p-3.5 text-xs text-[#1D3B27] space-y-1">
                <div className="font-extrabold">About Salad Square</div>
                <p><strong>“{BRAND.slogans[0]}”</strong> — {BRAND.oneLiners[0]}</p>
                <p>{BRAND.oneLiners[1]} Every salad is packed fresh to order in our signature square bowl for easy drive-thru pickup, delivery, or workplace salad stations.</p>
              </div>

              <button
                onClick={() => {
                  setState(DEFAULT_STATE);
                  setShowSettings(false);
                }}
                className="w-full py-2.5 rounded-xl bg-white border border-[#DED8C7] text-xs font-bold text-[#1E2B22] flex items-center justify-center gap-1.5 hover:bg-[#EFEAD9]"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data (14 pts)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
