import React, { useState } from 'react';
import { QrCode, Sparkles, CheckCircle2, Car, Building2 } from 'lucide-react';

// Deterministic crisp SVG QR matrix so it looks real and sharp offline
function MemberQrMatrix() {
  const size = 21;
  const cells = [];
  const inFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (inFinder(r, c)) continue;
      const hash = (r * 31 + c * 17 + r * c * 7) % 11;
      if (hash < 5) cells.push({ r, c });
    }
  }

  const renderFinder = (x, y) => (
    <g transform={`translate(${x},${y})`}>
      <rect x="0" y="0" width="7" height="7" rx="1" fill="#1B5E3A" />
      <rect x="1" y="1" width="5" height="5" rx="0.6" fill="#FFFFFF" />
      <rect x="2" y="2" width="3" height="3" rx="0.4" fill="#1B5E3A" />
    </g>
  );

  return (
    <svg viewBox={`-1 -1 ${size + 2} ${size + 2}`} className="w-48 h-48 mx-auto">
      <rect x="-1" y="-1" width={size + 2} height={size + 2} fill="#FFFFFF" rx="2" />
      {renderFinder(0, 0)}
      {renderFinder(size - 7, 0)}
      {renderFinder(0, size - 7)}
      {cells.map((cell, i) => (
        <rect key={i} x={cell.c} y={cell.r} width="0.92" height="0.92" rx="0.15" fill="#1E2B22" />
      ))}
    </svg>
  );
}

export default function ScanQrPage({ userName, points, onEarnPoints }) {
  const [toast, setToast] = useState(null);

  const handleDemoScan = (pts, reason) => {
    onEarnPoints(pts);
    setToast(`+${pts} pt${pts > 1 ? 's' : ''} added — ${reason}`);
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="px-4 pt-4 pb-4 space-y-4">
      <div className="text-center space-y-1">
        <h1 className="text-xl font-extrabold text-[#1E2B22]">Scan to Earn</h1>
        <p className="text-xs text-[#55665B]">Scan at our drive-thru, kiosk, or workplace salad station</p>
      </div>

      {/* Member QR Card */}
      <div className="bg-white rounded-3xl p-5 border border-[#E5DFD2] shadow-[0_10px_28px_rgba(27,94,58,0.1)] text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <img src="./logo.png" alt="Salad Square" className="w-11 h-11 rounded-2xl object-cover shadow-md ring-1 ring-[#1B5E3A]/10" />
          <div className="text-left leading-tight">
            <div className="text-sm font-extrabold text-[#1B5E3A]">{userName}’s Square Pass</div>
            <div className="text-[10px] font-mono text-[#55665B]">ID: SS-LIL-2026</div>
          </div>
        </div>

        <div className="p-3 bg-[#F7F3E9] rounded-2xl border-2 border-dashed border-[#1B5E3A]/30 inline-block">
          <MemberQrMatrix />
        </div>

        <div className="inline-flex items-center gap-1.5 bg-[#DCE8D6] text-[#14472C] px-3.5 py-1.5 rounded-full text-xs font-extrabold">
          <QrCode className="w-3.5 h-3.5" /> Current Balance: {points} pts
        </div>
      </div>

      {toast && (
        <div className="bg-[#1B5E3A] text-white rounded-2xl px-4 py-2.5 text-xs font-bold flex items-center gap-2 shadow-md">
          <CheckCircle2 className="w-4 h-4 text-[#DCE8D6] shrink-0" />
          {toast}
        </div>
      )}

      {/* Demo Controls for Presentation */}
      <div className="bg-white rounded-2xl p-4 border border-[#E5DFD2] space-y-2.5">
        <div className="text-xs font-extrabold text-[#1E2B22] flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#1B5E3A]" /> Demo Scan Actions
        </div>
        <button
          onClick={() => handleDemoScan(1, 'Drive-Thru / Kiosk Scan')}
          className="w-full py-2.5 rounded-xl bg-[#1B5E3A] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#14472C] transition"
        >
          <Car className="w-4 h-4" /> Simulate Drive-Thru Scan (+1 pt)
        </button>
        <button
          onClick={() => handleDemoScan(5, 'Workplace Salad Station Order')}
          className="w-full py-2.5 rounded-xl bg-[#DCE8D6] text-[#14472C] text-xs font-bold flex items-center justify-center gap-2 hover:brightness-95 transition"
        >
          <Building2 className="w-4 h-4" /> Simulate Business Station Bonus (+5 pts)
        </button>
      </div>

      <div className="bg-[#EFEAD9] rounded-2xl p-3.5 text-[11px] text-[#3B4C40] space-y-1">
        <div className="font-extrabold text-[#1B5E3A]">How Square Points Work</div>
        <p>• Earn <strong>1 pt</strong> for every $5 spent or drive-thru QR scan.</p>
        <p>• Workplace Business orders earn <strong>15% off + bonus points</strong>.</p>
        <p>• Redeem points anytime in the <strong>Rewards</strong> tab for free food!</p>
      </div>
    </div>
  );
}
