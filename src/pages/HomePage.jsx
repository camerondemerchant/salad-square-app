import React, { useMemo, useState } from 'react';
import { Mic, MicOff, SlidersHorizontal, ArrowRight, RotateCcw, Sparkles, Building2, Check, Settings, Send } from 'lucide-react';
import { PRESET_SALADS, BRAND, scoreMatch, buildAutoSuggestion } from '../data/menuData';
import { parseVoiceQuery } from '../utils/voiceParser';
import SquareBowlVisual from '../components/SquareBowlVisual';

const VOICE_EXAMPLES = [
  'High-protein salad under 600 cal',
  'Keto low carb with avocado',
  'Light lunch under 450 calories',
];

export default function HomePage({
  userName,
  points,
  orderMode,
  setOrderMode,
  stationNumber,
  setStationNumber,
  targets,
  setTargets,
  onAddToCart,
  onNavigate,
  onOpenSettings,
}) {
  const [listening, setListening] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [voiceNotes, setVoiceNotes] = useState([]);
  const [showTextPrompt, setShowTextPrompt] = useState(false);
  const [typedQuery, setTypedQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState(null);

  const isBusiness = orderMode === 'business';
  const discountFactor = isBusiness ? 1 - BRAND.businessDiscountRate : 1;

  const rankedMatches = useMemo(() => {
    return [...PRESET_SALADS]
      .map((s) => ({ ...s, match: scoreMatch(s, targets) }))
      .sort((a, b) => b.match - a.match)
      .slice(0, 4);
  }, [targets]);

  const customSuggestion = useMemo(() => buildAutoSuggestion(targets), [targets]);

  const handleVoiceParse = (transcript) => {
    setVoiceText(transcript);
    const { targets: nextTargets, notes } = parseVoiceQuery(transcript, targets);
    setTargets(nextTargets);
    setVoiceNotes(notes);
  };

  const startVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setShowTextPrompt(true);
      setVoiceNotes(['Your browser does not support voice mic — type your salad request below!']);
      return;
    }

    if (listening) {
      setListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      setListening(true);
      setVoiceNotes([]);

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        handleVoiceParse(transcript);
      };
      recognition.onerror = () => {
        setListening(false);
        setShowTextPrompt(true);
        setVoiceNotes(['Mic permission blocked or unavailable. You can type your request below instead!']);
      };
      recognition.onend = () => setListening(false);
      recognition.start();
    } catch {
      setListening(false);
      setShowTextPrompt(true);
    }
  };

  const triggerAdd = (item) => {
    onAddToCart(item);
    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId(null), 1100);
  };

  const nextGoal = 15;
  const pct = Math.min(100, Math.round((points / nextGoal) * 100));

  return (
    <div className="px-4 pt-3 pb-4 space-y-4">
      {/* Header matching Option B */}
      <header className="flex items-center justify-between gap-2">
        <button onClick={onOpenSettings} className="flex items-center gap-2.5 text-left group">
          <div className="w-10 h-10 rounded-full bg-[#1B5E3A] text-white flex items-center justify-center font-extrabold text-sm shadow-sm shrink-0">
            {(userName || 'L')[0].toUpperCase()}
          </div>
          <div className="leading-tight">
            <div className="text-[17px] font-extrabold tracking-tight text-[#1E2B22] flex items-center gap-1">
              Hello, {userName}!
            </div>
            <div className="text-[11px] font-medium text-[#526458]">Health Made Easy</div>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
          <img
            src="./logo.png"
            alt="Salad Square logo"
            className="w-10 h-10 rounded-xl object-cover shadow-sm border border-[#1B5E3A]/15"
          />
          <button
            onClick={onOpenSettings}
            aria-label="Settings"
            className="w-8 h-8 rounded-full bg-white border border-[#E4DEC9] flex items-center justify-center text-[#1B5E3A] hover:bg-[#DCE8D6] transition"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Personal | Business 20% Off Pill Switcher */}
      <div className="space-y-2">
        <div className="bg-[#ECE7DA] p-1 rounded-full grid grid-cols-2 gap-1 text-xs font-bold border border-[#DFD8C5]">
          <button
            onClick={() => setOrderMode('personal')}
            className={`py-2 rounded-full transition-all ${
              !isBusiness ? 'bg-[#1B5E3A] text-white shadow-sm' : 'text-[#1B5E3A] hover:bg-white/50'
            }`}
          >
            Personal
          </button>
          <button
            onClick={() => setOrderMode('business')}
            className={`py-2 rounded-full transition-all flex items-center justify-center gap-1 ${
              isBusiness ? 'bg-[#1B5E3A] text-white shadow-sm' : 'text-[#1B5E3A] hover:bg-white/50'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            Business · 20% Off
          </button>
        </div>

        {isBusiness && (
          <div className="bg-[#DCE8D6] border border-[#1B5E3A]/25 rounded-2xl p-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold text-[#1B5E3A]">Workplace Salad Station #</div>
              <div className="text-[10px] text-[#32513C]">Enter your station number for 20% off delivery</div>
            </div>
            <input
              type="text"
              value={stationNumber}
              onChange={(e) => setStationNumber(e.target.value.toUpperCase())}
              placeholder="SQ-402"
              className="w-24 bg-white border border-[#1B5E3A]/30 rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#1E2B22] uppercase focus:outline-none focus:ring-2 focus:ring-[#1B5E3A]"
            />
          </div>
        )}
      </div>

      {/* Voice Microphone Pill */}
      <div className="space-y-2">
        <div className="bg-white rounded-full p-1.5 pl-2 pr-3 border border-[#E5DFD2] shadow-[0_3px_12px_rgba(30,43,34,0.06)] flex items-center gap-2.5">
          <button
            onClick={startVoice}
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all shadow-sm ${
              listening ? 'bg-red-600 text-white animate-pulse' : 'bg-[#1B5E3A] text-white hover:bg-[#14472C]'
            }`}
            aria-label="Tap to speak your salad request"
          >
            {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setShowTextPrompt((v) => !v)}
            className="flex-1 text-left text-xs text-[#4F5F54] truncate"
          >
            {listening
              ? 'Listening… speak your macros or salad craving'
              : voiceText
              ? `"${voiceText}"`
              : 'Tap mic: "High-protein salad under 600 cal"'}
          </button>
          <Sparkles className="w-4 h-4 text-[#1B5E3A] shrink-0" />
        </div>

        {showTextPrompt && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!typedQuery.trim()) return;
              handleVoiceParse(typedQuery.trim());
              setTypedQuery('');
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={typedQuery}
              onChange={(e) => setTypedQuery(e.target.value)}
              placeholder='Try "keto salad, 45g protein, 550 cal"'
              className="flex-1 bg-white border border-[#DED8C7] rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#1B5E3A]"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-xl bg-[#1B5E3A] text-white text-xs font-bold flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" /> Go
            </button>
          </form>
        )}

        {/* Quick Voice Example Chips */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {VOICE_EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => handleVoiceParse(ex)}
              className="shrink-0 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#EFEAD9] text-[#1B5E3A] border border-[#1B5E3A]/15 hover:bg-[#DCE8D6] transition"
            >
              “{ex}”
            </button>
          ))}
        </div>

        {voiceNotes.length > 0 && (
          <div className="bg-[#EBF2E7] border border-[#1B5E3A]/20 rounded-xl px-3 py-2 text-[11px] text-[#1E3A28] space-y-0.5">
            <div className="font-bold flex items-center gap-1 text-[#1B5E3A]">
              <Sparkles className="w-3.5 h-3.5" /> Smart Suggestions
            </div>
            {voiceNotes.map((n, i) => (
              <div key={i}>• {n}</div>
            ))}
          </div>
        )}
      </div>

      {/* Macro Builder Bento Card */}
      <section className="bg-white rounded-3xl p-4 border border-[#E5DFD2] shadow-[0_6px_18px_rgba(30,43,34,0.05)] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#1B5E3A]" />
            <h2 className="text-[15px] font-extrabold text-[#1E2B22]">Macro Builder</h2>
          </div>
          <button
            onClick={() => {
              setTargets({ cal: 580, fat: 18, pro: 45, carb: 40 });
              setVoiceText('');
              setVoiceNotes([]);
            }}
            className="text-[11px] font-bold text-[#1B5E3A] flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-[#DCE8D6]/60"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>

        <div className="space-y-3">
          {[
            { key: 'cal', label: 'Calories', min: 300, max: 1200, step: 10, unit: ' kcal' },
            { key: 'fat', label: 'Fat', min: 10, max: 60, step: 1, unit: 'g' },
            { key: 'pro', label: 'Protein', min: 15, max: 55, step: 1, unit: 'g' },
            { key: 'carb', label: 'Carbs', min: 20, max: 80, step: 1, unit: 'g' },
          ].map((m) => {
            const val = targets[m.key];
            const fillPct = ((val - m.min) / (m.max - m.min)) * 100;
            return (
              <div key={m.key} className="grid grid-cols-[66px_1fr_64px] items-center gap-2.5">
                <span className="text-xs font-bold text-[#2F3F34]">{m.label}</span>
                <input
                  type="range"
                  min={m.min}
                  max={m.max}
                  step={m.step}
                  value={val}
                  onChange={(e) => setTargets({ ...targets, [m.key]: Number(e.target.value) })}
                  className="ss-range"
                  style={{
                    background: `linear-gradient(to right, #1B5E3A 0%, #1B5E3A ${fillPct}%, #DCE8D6 ${fillPct}%, #DCE8D6 100%)`,
                  }}
                />
                <span className="text-xs font-extrabold text-right tabular-nums text-[#1E2B22]">
                  {val}
                  {m.unit}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Auto-Built Custom Square Bowl Suggestion */}
      <section className="bg-[#1B5E3A] text-white rounded-3xl p-4 shadow-sm space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#DCE8D6]">
              Made From Your Sliders
            </div>
            <h3 className="text-[15px] font-extrabold">{customSuggestion.name}</h3>
          </div>
          <span className="text-xs font-extrabold bg-[#DCE8D6] text-[#14472C] px-2.5 py-1 rounded-full shrink-0">
            ${(customSuggestion.price * discountFactor).toFixed(2)}
          </span>
        </div>
        <p className="text-[11px] text-[#E6F1E2] leading-relaxed">{customSuggestion.summary}</p>
        <div className="flex items-center justify-between pt-1">
          <div className="text-[11px] font-semibold text-[#DCE8D6] tabular-nums">
            {customSuggestion.cal} kcal · {customSuggestion.pro}g P · {customSuggestion.carb}g C · {customSuggestion.fat}g F
          </div>
          <button
            onClick={() =>
              triggerAdd({
                id: `custom-${customSuggestion.cal}-${customSuggestion.pro}`,
                name: customSuggestion.name,
                price: customSuggestion.price,
                cal: customSuggestion.cal,
                fat: customSuggestion.fat,
                pro: customSuggestion.pro,
                carb: customSuggestion.carb,
                ingredients: customSuggestion.summary,
              })
            }
            className="bg-white text-[#1B5E3A] text-[11px] font-extrabold px-3 py-1.5 rounded-full flex items-center gap-1 hover:bg-[#DCE8D6] transition shrink-0"
          >
            {justAddedId === `custom-${customSuggestion.cal}-${customSuggestion.pro}` ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                Order Bowl <ArrowRight className="w-3 h-3" />
              </>
            )}
          </button>
        </div>
      </section>

      {/* Custom Matches For You (Square Bowls) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-extrabold text-[#1E2B22]">Custom Matches for You</h2>
          <button
            onClick={() => onNavigate('menu')}
            className="text-xs font-bold text-[#1B5E3A] flex items-center gap-0.5 hover:underline"
          >
            Full Menu <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {rankedMatches.map((item) => {
            const added = justAddedId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-2.5 border border-[#E5DFD2] shadow-[0_3px_12px_rgba(30,43,34,0.04)] flex flex-col"
              >
                <div className="relative mb-2">
                  <SquareBowlVisual item={item} className="h-28 w-full" />
                  <span className="absolute top-1.5 left-1.5 bg-[#1B5E3A]/90 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full">
                    {item.match}% match
                  </span>
                </div>
                <div className="text-xs font-extrabold text-[#1E2B22] leading-snug">{item.name}</div>
                <div className="text-[10px] text-[#55665B] mt-0.5 tabular-nums">
                  {item.cal} kcal · {item.pro}g P · {item.carb}g C
                </div>
                <div className="mt-auto pt-2 flex items-center justify-between gap-1.5">
                  <button
                    onClick={() => triggerAdd(item)}
                    className={`flex-1 text-[11px] font-bold py-1.5 px-2.5 rounded-full flex items-center justify-center gap-1 transition ${
                      added ? 'bg-[#DCE8D6] text-[#14472C]' : 'bg-[#1B5E3A] text-white hover:bg-[#14472C]'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-3 h-3" /> Added
                      </>
                    ) : (
                      <>
                        Order <ArrowRight className="w-3 h-3" />
                      </>
                    )}
                  </button>
                  <span className="text-[11px] font-extrabold text-[#1B5E3A] tabular-nums">
                    ${(item.price * discountFactor).toFixed(2)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reward Progress Banner */}
      <button
        onClick={() => onNavigate('rewards')}
        className="w-full text-left bg-[#DCE8D6] border border-[#1B5E3A]/20 rounded-2xl p-3 space-y-2 hover:brightness-95 transition"
      >
        <div className="flex items-center justify-between text-xs font-bold text-[#14472C]">
          <span>🥤 {points} / {nextGoal} pts · Free Square Drink</span>
          <span className="text-[10px] underline">View Rewards</span>
        </div>
        <div className="h-2 rounded-full bg-white/80 overflow-hidden">
          <div
            className="h-full bg-[#1B5E3A] rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </button>

      {/* Brand Slogan Footer */}
      <div className="text-center pt-1 pb-1">
        <div className="font-serifbrand text-sm font-bold text-[#1B5E3A]">Salad Square</div>
        <div className="text-[10px] italic text-[#526458]">{BRAND.slogans[1]} · {BRAND.oneLiners[0]}</div>
      </div>
    </div>
  );
}
