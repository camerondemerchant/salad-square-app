import React, { useState } from 'react';
import { Gift, CheckCircle2, Ticket, Sparkles } from 'lucide-react';
import { REWARDS_CATALOG } from '../data/menuData';

export default function RewardsPage({ points, vouchers, onRedeem, onNavigate }) {
  const [message, setMessage] = useState(null);

  const nextTier = REWARDS_CATALOG.find((r) => r.cost > points) || REWARDS_CATALOG[REWARDS_CATALOG.length - 1];
  const progress = Math.min(100, Math.round((points / nextTier.cost) * 100));

  const handleRedeem = (reward) => {
    const code = onRedeem(reward);
    if (code) {
      setMessage(`Unlocked "${reward.name}"! Code: ${code}`);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  return (
    <div className="px-4 pt-4 pb-4 space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-[#1E2B22]">Square Rewards</h1>
        <p className="text-xs text-[#55665B]">Earn points on every order &amp; unlock free food</p>
      </div>

      {/* Points Hero Card */}
      <div className="bg-[#1B5E3A] text-white rounded-3xl p-5 shadow-md space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#DCE8D6]">Available Balance</div>
            <div className="text-3xl font-extrabold tabular-nums">{points} pts</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
            <Gift className="w-6 h-6 text-[#DCE8D6]" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-semibold text-[#DCE8D6]">
            <span>Next: {nextTier.name}</span>
            <span>{Math.min(points, nextTier.cost)} / {nextTier.cost} pts</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
            <div className="h-full bg-[#DCE8D6] rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <button
          onClick={() => onNavigate('qr')}
          className="text-[11px] font-bold bg-white text-[#1B5E3A] px-3.5 py-1.5 rounded-full inline-flex items-center gap-1"
        >
          <Sparkles className="w-3.5 h-3.5" /> Scan QR to Earn More
        </button>
      </div>

      {message && (
        <div className="bg-[#DCE8D6] border border-[#1B5E3A]/30 text-[#14472C] rounded-2xl px-4 py-2.5 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {message}
        </div>
      )}

      {/* Active Unlocked Vouchers */}
      {vouchers.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-sm font-extrabold text-[#1E2B22] flex items-center gap-1.5">
            <Ticket className="w-4 h-4 text-[#1B5E3A]" /> Your Unlocked Rewards
          </h2>
          {vouchers.map((v) => (
            <div
              key={v.code}
              className="bg-[#DCE8D6] border border-dashed border-[#1B5E3A] rounded-2xl p-3 flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-extrabold text-[#14472C]">{v.name}</div>
                <div className="text-[10px] text-[#35543E]">Show code at drive-thru or kiosk</div>
              </div>
              <span className="font-mono text-xs font-extrabold bg-white text-[#1B5E3A] px-2.5 py-1 rounded-lg border border-[#1B5E3A]/20">
                {v.code}
              </span>
            </div>
          ))}
        </section>
      )}

      {/* Rewards Catalog */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-extrabold text-[#1E2B22]">Redeem Points</h2>
        {REWARDS_CATALOG.map((reward) => {
          const canAfford = points >= reward.cost;
          return (
            <div
              key={reward.id}
              className="bg-white rounded-2xl p-3.5 border border-[#E5DFD2] flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-[#1E2B22]">{reward.name}</div>
                <div className="text-[10px] text-[#55665B] leading-snug">{reward.desc}</div>
              </div>
              <button
                disabled={!canAfford}
                onClick={() => handleRedeem(reward)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold transition ${
                  canAfford
                    ? 'bg-[#1B5E3A] text-white hover:bg-[#14472C]'
                    : 'bg-[#EFEAD9] text-[#7D8C82] cursor-not-allowed'
                }`}
              >
                {reward.cost} pts
              </button>
            </div>
          );
        })}
      </section>
    </div>
  );
}
