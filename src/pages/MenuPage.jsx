import React, { useMemo, useState } from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import {
  BASES,
  VEGETABLES,
  PROTEINS,
  CHEESES,
  FRUITS,
  DRESSINGS,
  PRESET_SALADS,
  DRINKS,
  KIDS_MENU,
} from '../data/menuData';
import SquareBowlVisual from '../components/SquareBowlVisual';
import SaladCustomizeModal from '../components/SaladCustomizeModal';
import IngredientThumb from '../components/IngredientThumb';

const MENU_TABS = [
  { id: 'presets', label: 'Presets' },
  { id: 'byo', label: 'Build Your Own' },
  { id: 'dressings', label: 'Dressings' },
  { id: 'drinks', label: 'Drinks & Smoothies' },
  { id: 'kids', label: 'Kids Menu' },
];

export default function MenuPage({ onAddToCart }) {
  const [tab, setTab] = useState('presets');
  const [justAdded, setJustAdded] = useState(null);
  const [customizeSalad, setCustomizeSalad] = useState(null);

  // Build Your Own state
  const [baseId, setBaseId] = useState(BASES[1].id);
  const [veggieIds, setVeggieIds] = useState(['cucumbers', 'cherry-tomatoes']);
  const [proteinIds, setProteinIds] = useState(['grilled-chicken']);
  const [cheeseIds, setCheeseIds] = useState(['feta']);
  const [fruitIds, setFruitIds] = useState(['avocado']);
  const [dressingId, setDressingId] = useState('square-sauce');

  // Flavor selection for Drinks & Kids
  const [flavorMap, setFlavorMap] = useState({});

  const toggleItem = (list, setList, id) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const triggerAdd = (item) => {
    onAddToCart(item);
    setJustAdded(item.id);
    setTimeout(() => setJustAdded(null), 1100);
  };

  const byoSummary = useMemo(() => {
    const selected = [
      BASES.find((x) => x.id === baseId),
      ...VEGETABLES.filter((x) => veggieIds.includes(x.id)),
      ...PROTEINS.filter((x) => proteinIds.includes(x.id)),
      ...CHEESES.filter((x) => cheeseIds.includes(x.id)),
      ...FRUITS.filter((x) => fruitIds.includes(x.id)),
      DRESSINGS.find((x) => x.id === dressingId),
    ].filter(Boolean);

    return {
      items: selected,
      price: Number(selected.reduce((s, x) => s + x.price, 0).toFixed(2)),
      cal: selected.reduce((s, x) => s + x.cal, 0),
      fat: selected.reduce((s, x) => s + x.fat, 0),
      pro: selected.reduce((s, x) => s + x.pro, 0),
      carb: selected.reduce((s, x) => s + x.carb, 0),
      names: selected.map((x) => x.name).join(', '),
    };
  }, [baseId, veggieIds, proteinIds, cheeseIds, fruitIds, dressingId]);

  const renderChipGroup = (stepNum, title, list, selectedIds, onToggle, single = false) => (
    <div className="bg-white rounded-2xl p-3.5 border border-[#E5DFD2] space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-full bg-[#1B5E3A] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
          {stepNum}
        </span>
        <h3 className="text-sm font-extrabold text-[#1E2B22]">{title}</h3>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {list.map((item) => {
          const active = single ? selectedIds === item.id : selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => onToggle(item.id)}
              className={`relative p-2 rounded-2xl border flex flex-col items-center gap-1 text-center transition ${
                active
                  ? 'bg-[#DCE8D6] border-[#1B5E3A] shadow-sm'
                  : 'bg-[#F7F3E9] border-[#DFD8C5] hover:border-[#1B5E3A]/50'
              }`}
            >
              <IngredientThumb id={item.id} name={item.name} size="w-11 h-11" />
              <span className="text-[10px] font-bold text-[#1E2B22] leading-tight line-clamp-2">{item.name}</span>
              <span className="text-[9px] font-semibold text-[#526458]">{item.cal} cal</span>
              {active && (
                <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#1B5E3A] text-white flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="px-4 pt-4 pb-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-[#1E2B22]">Interactive Menu</h1>
          <p className="text-xs text-[#55665B]">Served fresh in our signature square bowls</p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {MENU_TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-bold transition ${
              tab === t.id
                ? 'bg-[#1B5E3A] text-white shadow-sm'
                : 'bg-white text-[#2F3F34] border border-[#E5DFD2] hover:bg-[#DCE8D6]/60'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Presets Tab */}
      {tab === 'presets' && (
        <div className="space-y-3">
          {PRESET_SALADS.map((salad) => {
            const added = justAdded === salad.id;
            return (
              <div
                key={salad.id}
                onClick={() => setCustomizeSalad(salad)}
                className="bg-white rounded-2xl p-3 border border-[#E5DFD2] shadow-[0_3px_10px_rgba(30,43,34,0.04)] flex gap-3 items-center cursor-pointer hover:border-[#1B5E3A]/50 transition"
              >
                <SquareBowlVisual item={salad} className="w-24 h-24 shrink-0" />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#1B5E3A]">
                        {salad.badge} · Tap to customize
                      </span>
                      <h3 className="text-sm font-extrabold text-[#1E2B22] leading-tight">{salad.name}</h3>
                    </div>
                    <span className="text-xs font-extrabold text-[#1B5E3A] tabular-nums">
                      ${salad.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#55665B] leading-snug line-clamp-2">{salad.ingredients}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-semibold text-[#3C4E41] tabular-nums">
                      {salad.cal} cal · {salad.pro}g P · {salad.carb}g C
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCustomizeSalad(salad);
                      }}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition ${
                        added ? 'bg-[#DCE8D6] text-[#14472C]' : 'bg-[#1B5E3A] text-white'
                      }`}
                    >
                      {added ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      {added ? 'Added' : 'Customize'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Build Your Own Tab */}
      {tab === 'byo' && (
        <div className="space-y-3">
          {renderChipGroup(1, 'Pick Your Base', BASES, baseId, setBaseId, true)}
          {renderChipGroup(2, 'Add Vegetables', VEGETABLES, veggieIds, (id) => toggleItem(veggieIds, setVeggieIds, id))}
          {renderChipGroup(3, 'Add Protein', PROTEINS, proteinIds, (id) => toggleItem(proteinIds, setProteinIds, id))}
          {renderChipGroup(4, 'Add Cheese', CHEESES, cheeseIds, (id) => toggleItem(cheeseIds, setCheeseIds, id))}
          {renderChipGroup(5, 'Add Fruit', FRUITS, fruitIds, (id) => toggleItem(fruitIds, setFruitIds, id))}
          {renderChipGroup(6, 'Pick Your Dressing', DRESSINGS, dressingId, setDressingId, true)}

          {/* Live Macro & Add Bar */}
          <div className="bg-[#1B5E3A] text-white rounded-2xl p-4 space-y-2.5 shadow-md">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-[#DCE8D6]">Your Custom Square Bowl</div>
              <div className="text-lg font-extrabold tabular-nums">
                ${byoSummary.price.toFixed(2)}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center bg-white/10 rounded-xl p-2 text-[11px]">
              <div><div className="font-extrabold">{byoSummary.cal}</div><div className="text-[9px] text-[#DCE8D6]">kcal</div></div>
              <div><div className="font-extrabold">{byoSummary.pro}g</div><div className="text-[9px] text-[#DCE8D6]">Protein</div></div>
              <div><div className="font-extrabold">{byoSummary.carb}g</div><div className="text-[9px] text-[#DCE8D6]">Carbs</div></div>
              <div><div className="font-extrabold">{byoSummary.fat}g</div><div className="text-[9px] text-[#DCE8D6]">Fat</div></div>
            </div>
            <button
              onClick={() =>
                triggerAdd({
                  id: `byo-${Date.now()}`,
                  name: 'Build Your Own Square Bowl',
                  price: byoSummary.price,
                  cal: byoSummary.cal,
                  fat: byoSummary.fat,
                  pro: byoSummary.pro,
                  carb: byoSummary.carb,
                  ingredients: byoSummary.names,
                })
              }
              className="w-full py-2.5 rounded-xl bg-white text-[#1B5E3A] text-xs font-extrabold hover:bg-[#DCE8D6] transition"
            >
              Add Custom Square Bowl to Order
            </button>
          </div>
        </div>
      )}

      {/* Dressings Tab */}
      {tab === 'dressings' && (
        <div className="space-y-2.5">
          {DRESSINGS.map((d) => {
            const added = justAdded === d.id;
            return (
              <div
                key={d.id}
                className={`rounded-2xl p-3 border flex items-center justify-between gap-2 ${
                  d.tag ? 'bg-[#DCE8D6] border-[#1B5E3A]/30' : 'bg-white border-[#E5DFD2]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-[#1E2B22]">{d.name}</span>
                    {d.tag && (
                      <span className="text-[9px] font-extrabold bg-[#1B5E3A] text-white px-2 py-0.5 rounded-full inline-flex items-center gap-0.5">
                        <Sparkles className="w-2.5 h-2.5" /> {d.tag}
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-[#4C5E52] tabular-nums">
                    {d.cal} kcal · {d.fat}g fat · {d.carb}g carbs {d.desc ? `— ${d.desc}` : ''}
                  </div>
                </div>
                <button
                  onClick={() => triggerAdd({ ...d, ingredients: 'Extra side dressing cup (2 oz)' })}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-[#1B5E3A] text-white text-[10px] font-bold flex items-center gap-1"
                >
                  {added ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                  ${d.price.toFixed(2)}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Drinks & Smoothies Tab */}
      {tab === 'drinks' && (
        <div className="space-y-3">
          {DRINKS.map((drink) => {
            const selectedFlavor = flavorMap[drink.id] || drink.options[0];
            const added = justAdded === `${drink.id}-${selectedFlavor}`;
            return (
              <div key={drink.id} className="bg-white rounded-2xl p-3.5 border border-[#E5DFD2] space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[9px] font-bold uppercase tracking-wider text-[#1B5E3A]">{drink.group}</div>
                    <h3 className="text-sm font-extrabold text-[#1E2B22]">{drink.name}</h3>
                    <p className="text-[11px] text-[#55665B]">{drink.desc}</p>
                  </div>
                  <span className="text-xs font-extrabold text-[#1B5E3A] tabular-nums">
                    ${drink.price.toFixed(2)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {drink.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setFlavorMap({ ...flavorMap, [drink.id]: opt })}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border transition ${
                        selectedFlavor === opt
                          ? 'bg-[#1B5E3A] text-white border-[#1B5E3A]'
                          : 'bg-[#F7F3E9] text-[#2F3F34] border-[#DFD8C5]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-0.5">
                  <span className="text-[10px] text-[#55665B] tabular-nums">
                    {drink.cal} kcal · {drink.carb}g carbs
                  </span>
                  <button
                    onClick={() =>
                      triggerAdd({
                        id: `${drink.id}-${selectedFlavor}`,
                        name: `${drink.name} (${selectedFlavor})`,
                        price: drink.price,
                        cal: drink.cal,
                        fat: drink.fat,
                        pro: drink.pro,
                        carb: drink.carb,
                      })
                    }
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1 ${
                      added ? 'bg-[#DCE8D6] text-[#14472C]' : 'bg-[#1B5E3A] text-white'
                    }`}
                  >
                    {added ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                    {added ? 'Added' : 'Add'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Kids Menu Tab */}
      {tab === 'kids' && (
        <div className="space-y-3">
          {KIDS_MENU.map((item) => {
            const selectedOpt = item.options ? flavorMap[item.id] || item.options[0] : null;
            const addId = selectedOpt ? `${item.id}-${selectedOpt}` : item.id;
            const added = justAdded === addId;
            return (
              <div key={item.id} className="bg-white rounded-2xl p-3.5 border border-[#E5DFD2] space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#1E2B22]">{item.name}</h3>
                    <p className="text-[11px] text-[#55665B]">{item.desc}</p>
                  </div>
                  <span className="text-xs font-extrabold text-[#1B5E3A] tabular-nums">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                {item.options && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setFlavorMap({ ...flavorMap, [item.id]: opt })}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border transition ${
                          selectedOpt === opt
                            ? 'bg-[#1B5E3A] text-white border-[#1B5E3A]'
                            : 'bg-[#F7F3E9] text-[#2F3F34] border-[#DFD8C5]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#55665B] tabular-nums">
                    {item.cal} kcal · {item.pro}g P · {item.carb}g C
                  </span>
                  <button
                    onClick={() =>
                      triggerAdd({
                        id: addId,
                        name: selectedOpt ? `${item.name} (${selectedOpt})` : item.name,
                        price: item.price,
                        cal: item.cal,
                        fat: item.fat,
                        pro: item.pro,
                        carb: item.carb,
                      })
                    }
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1 ${
                      added ? 'bg-[#DCE8D6] text-[#14472C]' : 'bg-[#1B5E3A] text-white'
                    }`}
                  >
                    {added ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                    {added ? 'Added' : 'Add'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {/* Add / Remove Ingredients Modal */}
      {customizeSalad && (
        <SaladCustomizeModal
          salad={customizeSalad}
          onClose={() => setCustomizeSalad(null)}
          onAddCustomized={(customized) => triggerAdd(customized)}
        />
      )}
    </div>
  );
}
