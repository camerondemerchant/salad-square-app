import React, { useState } from 'react';
import { Minus, Plus, Trash2, Car, Home, Building2, CheckCircle2, RotateCcw, ShoppingBag } from 'lucide-react';
import { BRAND } from '../data/menuData';

export default function OrdersPage({
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  orderMode,
  setOrderMode,
  stationNumber,
  setStationNumber,
  orders,
  onPlaceOrder,
  onReorder,
  onNavigate,
}) {
  const [fulfillment, setFulfillment] = useState(orderMode === 'business' ? 'business' : 'drive-thru');
  const [address, setAddress] = useState('');
  const [pickupWindow, setPickupWindow] = useState('ASAP (8–12 min)');
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState('');
  const [view, setView] = useState('cart');

  const isBusiness = fulfillment === 'business';
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = isBusiness ? subtotal * BRAND.businessDiscountRate : 0;
  const deliveryFee = fulfillment === 'home' ? 2.49 : 0;
  const total = subtotal - discount + deliveryFee;
  const totalMacros = cart.reduce(
    (acc, item) => ({
      cal: acc.cal + (item.cal || 0) * item.qty,
      pro: acc.pro + (item.pro || 0) * item.qty,
    }),
    { cal: 0, pro: 0 }
  );
  const pointsToEarn = Math.max(1, Math.round(total / 4));

  const switchFulfillment = (mode) => {
    setFulfillment(mode);
    setOrderMode(mode === 'business' ? 'business' : 'personal');
    setError('');
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    if (isBusiness && !stationNumber.trim()) {
      setError('Please enter your Workplace Salad Station # to unlock 15% off!');
      return;
    }
    if (fulfillment === 'home' && !address.trim()) {
      setError('Please enter a delivery address.');
      return;
    }
    setError('');
    const newOrder = onPlaceOrder({
      items: cart,
      fulfillment,
      stationNumber: isBusiness ? stationNumber.trim().toUpperCase() : '',
      address: fulfillment === 'home' ? address.trim() : '',
      pickupWindow,
      subtotal,
      discount,
      deliveryFee,
      total,
      pointsEarned: pointsToEarn,
    });
    setReceipt(newOrder);
  };

  return (
    <div className="px-4 pt-4 pb-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-[#1E2B22]">Orders</h1>
          <p className="text-xs text-[#55665B]">Drive-thru, Home Delivery, or Workplace Station</p>
        </div>
        <div className="bg-[#ECE7DA] p-0.5 rounded-full flex text-[11px] font-bold">
          <button
            onClick={() => setView('cart')}
            className={`px-3 py-1 rounded-full ${view === 'cart' ? 'bg-[#1B5E3A] text-white' : 'text-[#1B5E3A]'}`}
          >
            Cart ({cart.reduce((s, i) => s + i.qty, 0)})
          </button>
          <button
            onClick={() => setView('history')}
            className={`px-3 py-1 rounded-full ${view === 'history' ? 'bg-[#1B5E3A] text-white' : 'text-[#1B5E3A]'}`}
          >
            Past ({orders.length})
          </button>
        </div>
      </div>

      {/* Confirmation Receipt */}
      {receipt && (
        <div className="bg-[#1B5E3A] text-white rounded-3xl p-4 space-y-2 shadow-md">
          <div className="flex items-center gap-2 font-extrabold text-sm">
            <CheckCircle2 className="w-5 h-5 text-[#DCE8D6]" /> Order Confirmed! #{receipt.id}
          </div>
          <p className="text-xs text-[#E6F1E2]">
            {receipt.fulfillment === 'business'
              ? `Delivering to Salad Station ${receipt.stationNumber} (15% Business Discount applied!)`
              : receipt.fulfillment === 'home'
              ? `Delivering to ${receipt.address}`
              : `Drive-Thru Pickup · ${receipt.pickupWindow}`}
          </p>
          <div className="text-xs font-bold text-[#DCE8D6]">
            +{receipt.pointsEarned} reward points added · Total ${receipt.total.toFixed(2)}
          </div>
          <div className="text-[10px] italic text-white/80">
            “{BRAND.oneLiners[0]}”
          </div>
          <button
            onClick={() => setReceipt(null)}
            className="text-[11px] font-bold underline text-[#DCE8D6]"
          >
            Dismiss
          </button>
        </div>
      )}

      {view === 'cart' ? (
        cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-[#E5DFD2] text-center space-y-3">
            <ShoppingBag className="w-10 h-10 text-[#1B5E3A]/40 mx-auto" />
            <div className="text-sm font-extrabold text-[#1E2B22]">Your square bag is empty</div>
            <p className="text-xs text-[#55665B]">
              Use the Smart Salad Builder or Interactive Menu to add your fresh square bowl.
            </p>
            <button
              onClick={() => onNavigate('menu')}
              className="px-5 py-2.5 rounded-full bg-[#1B5E3A] text-white text-xs font-bold"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Cart Items */}
            <div className="bg-white rounded-2xl p-3 border border-[#E5DFD2] space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#EFEAD9] last:border-0 last:pb-0">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold text-[#1E2B22]">{item.name}</div>
                    {item.ingredients && (
                      <div className="text-[10px] text-[#55665B] line-clamp-1">{item.ingredients}</div>
                    )}
                    <div className="text-[10px] font-semibold text-[#1B5E3A] tabular-nums mt-0.5">
                      ${(item.price * item.qty).toFixed(2)} · {item.cal * item.qty} kcal
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="w-6 h-6 rounded-full bg-[#EFEAD9] flex items-center justify-center text-[#1E2B22]"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold w-4 text-center tabular-nums">{item.qty}</span>
                    <button
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="w-6 h-6 rounded-full bg-[#1B5E3A] text-white flex items-center justify-center"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1 text-red-500/75 hover:text-red-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              <div className="flex items-center justify-between text-[11px] pt-1 text-[#4A5D50]">
                <span>Order Macros: <strong>{totalMacros.cal} kcal · {totalMacros.pro}g protein</strong></span>
                <button onClick={onClearCart} className="text-red-600 font-bold">Clear</button>
              </div>
            </div>

            {/* Fulfillment Selector */}
            <div className="bg-white rounded-2xl p-3.5 border border-[#E5DFD2] space-y-3">
              <div className="text-xs font-extrabold text-[#1E2B22]">How would you like to get it?</div>
              <div className="grid grid-cols-3 gap-1.5 text-[10px] font-bold">
                {[
                  { id: 'drive-thru', label: 'Drive-Thru', icon: Car },
                  { id: 'home', label: 'Delivery', icon: Home },
                  { id: 'business', label: 'Business -15%', icon: Building2 },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = fulfillment === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => switchFulfillment(opt.id)}
                      className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition ${
                        active
                          ? 'bg-[#1B5E3A] text-white border-[#1B5E3A]'
                          : 'bg-[#F7F3E9] text-[#2F3F34] border-[#DFD8C5]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {fulfillment === 'drive-thru' && (
                <div className="bg-[#EBF2E7] rounded-xl p-2.5 space-y-1.5">
                  <div className="text-[10px] font-bold text-[#1B5E3A]">Car-Friendly Square Box Ready</div>
                  <select
                    value={pickupWindow}
                    onChange={(e) => setPickupWindow(e.target.value)}
                    className="w-full bg-white border border-[#1B5E3A]/25 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <option>ASAP (8–12 min)</option>
                    <option>In 20 minutes</option>
                    <option>In 45 minutes</option>
                  </select>
                </div>
              )}

              {fulfillment === 'home' && (
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter home or workplace delivery address"
                  className="w-full bg-[#F7F3E9] border border-[#DFD8C5] rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#1B5E3A]"
                />
              )}

              {isBusiness && (
                <div className="bg-[#DCE8D6] rounded-xl p-3 space-y-1.5">
                  <div className="text-[11px] font-extrabold text-[#14472C]">
                    Workplace Salad Station # (15% Off!)
                  </div>
                  <input
                    type="text"
                    value={stationNumber}
                    onChange={(e) => setStationNumber(e.target.value.toUpperCase())}
                    placeholder="Enter station # (e.g. SQ-402)"
                    className="w-full bg-white border border-[#1B5E3A]/30 rounded-lg px-3 py-2 text-xs font-bold uppercase focus:outline-none focus:ring-2 focus:ring-[#1B5E3A]"
                  />
                  <div className="flex gap-1.5 flex-wrap pt-0.5">
                    {BRAND.sampleStations.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStationNumber(st)}
                        className="text-[9px] font-bold bg-white/80 text-[#1B5E3A] px-2 py-0.5 rounded-full border border-[#1B5E3A]/20"
                      >
                        Use {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {error && <div className="text-[11px] font-bold text-red-600">{error}</div>}
            </div>

            {/* Totals & Checkout */}
            <div className="bg-white rounded-2xl p-3.5 border border-[#E5DFD2] space-y-2 text-xs">
              <div className="flex justify-between"><span>Subtotal</span><span className="tabular-nums">${subtotal.toFixed(2)}</span></div>
              {isBusiness && (
                <div className="flex justify-between text-[#1B5E3A] font-bold">
                  <span>Business Station Discount (15%)</span>
                  <span className="tabular-nums">-${discount.toFixed(2)}</span>
                </div>
              )}
              {deliveryFee > 0 && (
                <div className="flex justify-between"><span>Delivery Fee</span><span className="tabular-nums">${deliveryFee.toFixed(2)}</span></div>
              )}
              <div className="flex justify-between font-extrabold text-sm pt-2 border-t border-[#EFEAD9]">
                <span>Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <div className="text-[10px] text-[#1B5E3A] font-semibold">
                You’ll earn <strong>+{pointsToEarn} reward pts</strong> with this order!
              </div>
              <button
                onClick={handleCheckout}
                className="w-full py-3 rounded-xl bg-[#1B5E3A] text-white text-xs font-extrabold hover:bg-[#14472C] transition shadow-sm"
              >
                Place Order · ${total.toFixed(2)}
              </button>
            </div>
          </div>
        )
      ) : (
        /* Order History */
        <div className="space-y-2.5">
          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 border border-[#E5DFD2] text-center text-xs text-[#55665B]">
              No past orders yet. Place your first order to see it here!
            </div>
          ) : (
            orders.map((ord) => (
              <div key={ord.id} className="bg-white rounded-2xl p-3.5 border border-[#E5DFD2] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-[#1E2B22]">Order #{ord.id}</span>
                  <span className="text-[10px] font-bold text-[#1B5E3A] bg-[#DCE8D6] px-2 py-0.5 rounded-full">
                    {ord.fulfillment === 'business'
                      ? `Station ${ord.stationNumber} (-15%)`
                      : ord.fulfillment === 'home'
                      ? 'Delivery'
                      : 'Drive-Thru'}
                  </span>
                </div>
                <div className="text-[11px] text-[#55665B]">
                  {ord.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-extrabold tabular-nums">${ord.total.toFixed(2)}</span>
                  <button
                    onClick={() => {
                      onReorder(ord.items);
                      setView('cart');
                    }}
                    className="px-3 py-1 rounded-full bg-[#1B5E3A] text-white text-[10px] font-bold flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" /> Reorder
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
