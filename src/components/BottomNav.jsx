import React from 'react';
import { Home, BookOpen, QrCode, ClipboardList, Gift } from 'lucide-react';

export default function BottomNav({ activeTab, onChange, cartCount }) {
  const items = [
    { id: 'home', label: 'HOME', icon: Home },
    { id: 'menu', label: 'MENU', icon: BookOpen },
    { id: 'qr', label: 'QR', icon: QrCode, center: true },
    { id: 'orders', label: 'ORDERS', icon: ClipboardList, badge: cartCount },
    { id: 'rewards', label: 'REWARDS', icon: Gift },
  ];

  return (
    <nav className="sticky bottom-0 z-30 px-3 pb-3 pt-1 pointer-events-none">
      <div className="pointer-events-auto bg-[#1B5E3A] text-white rounded-2xl px-2 py-2 shadow-[0_10px_28px_rgba(20,71,44,0.35)] flex items-center justify-around relative">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          if (item.center) {
            return (
              <button
                key={item.id}
                onClick={() => onChange(item.id)}
                className="flex flex-col items-center -mt-6 focus:outline-none group"
                aria-label="Scan QR to Earn Points"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg border-[3px] transition-transform active:scale-95 ${
                    active
                      ? 'bg-[#DCE8D6] text-[#14472C] border-white scale-105'
                      : 'bg-white text-[#1B5E3A] border-[#1B5E3A]'
                  }`}
                >
                  <Icon className="w-6 h-6" strokeWidth={2.2} />
                </div>
                <span className={`text-[10px] font-bold tracking-wide mt-0.5 ${active ? 'text-[#DCE8D6]' : 'text-white/85'}`}>
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`relative flex flex-col items-center justify-center px-2.5 py-1 rounded-xl transition-all ${
                active ? 'bg-white/15 text-[#DCE8D6]' : 'text-white/75 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
              <span className="text-[10px] font-bold tracking-wide mt-0.5">{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute -top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#DCE8D6] text-[#14472C] text-[10px] font-extrabold flex items-center justify-center shadow">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
