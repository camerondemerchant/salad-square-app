import React, { useMemo, useState } from 'react';
import { X, Plus, Minus, Check } from 'lucide-react';
import { VEGETABLES, PROTEINS, CHEESES, FRUITS, DRESSINGS } from '../data/menuData';
import SquareBowlVisual from './SquareBowlVisual';

function splitIngredients(str = '') {
  return str
    .replace(/\.$/, '')
    .split(/,|&|\band\b/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

const EXTRA_GROUPS = [
  { label: 'Add Extra Protein', items: PROTEINS },
  { label: 'Add Extra Vegetables', items: VEGETABLES },
  { label: 'Add Extra Cheese', items: CHEESES },
  { label: 'Add Extra Fruit', items: FRUITS },
  { label: 'Extra / Side Dressing', items: DRESSINGS },
];

export default function SaladCustomizeModal({ salad, onClose, onAddCustomized }) {
  const baseIngredients = useMemo(() => splitIngredients(salad?.ingredients || ''), [salad]);
  const [removed, setRemoved] = useState([]);
  const [addedIds, setAddedIds] = useState([]);

  if (!salad) return null;

  const allExtras = useMemo(
    () => [...PROTEINS, ...VEGETABLES, ...CHEESES, ...FRUITS, ...DRESSINGS],
    []
  );
  const addedItems = allExtras.filter((x) => addedIds.includes(x.id));

  const totals = {
    price: Number((salad.price + addedItems.reduce((s, x) => s + x.price, 0)).toFixed(2)),
    cal: salad.cal + addedItems.reduce((s, x) => s + x.cal, 0),
    pro: salad.pro + addedItems.reduce((s, x) => s + x.pro, 0),
    carb: salad.carb + addedItems.reduce((s, x) => s + x.carb, 0),
    fat: salad.fat + addedItems.reduce((s, x) => s + x.fat, 0),
  };

  const toggleRemoved = (name) => {
    setRemoved((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));
  };

  const toggleExtra = (id) => {
    setAddedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleAdd = () => {
    const kept = baseIngredients.filter((n) => !removed.includes(n));
    const notes = [];
    if (removed.length) notes.push(`No: ${removed.join(', ')}`);
    if (addedItems.length) notes.push(`+ ${addedItems.map((i) => i.name).join(', ')}`);
    const isModified = removed.length > 0 || addedItems.length > 0;

    onAddCustomized({
      ...salad,
      id: isModified ? `${salad.id}-mod-${Date.now()}` : salad.id,
      name: isModified ? `${salad.name} (Custom)` : salad.name,
      price: totals.price,
      cal: totals.cal,
      pro: totals.pro,
      carb: totals.carb,
      fat: totals.fat,
      ingredients: notes.length ? `${kept.join(', ')} (${notes.join(' · ')})` : salad.ingredients,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-[430px] max-h-[90vh] bg-[#F7F3E9] rounded-t-3xl sm:rounded-3xl flex flex-col shadow-2xl overflow-hidden">
        {/* Top Photo & Close */}
        <div className="relative p-4 pb-3 bg-white border-b border-[#E5DFD2] flex items-center gap-3 shrink-0">
          <SquareBowlVisual item={salad} className="w-20 h-20 shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B5E3A]">
              Customize Your Square Bowl
            </span>
            <h2 className="text-lg font-extrabold text-[#1E2B22] leading-tight">{salad.name}</h2>
            <div className="text-[11px] font-semibold text-[#55665B] tabular-nums mt-0.5">
              {totals.cal} kcal · {totals.pro}g P · {totals.carb}g C · {totals.fat}g F
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#EFEAD9] flex items-center justify-center text-[#1E2B22] shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Ingredient Controls */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Remove Included Ingredients */}
          <div className="bg-white rounded-2xl p-3.5 border border-[#E5DFD2] space-y-2.5">
            <div className="text-xs font-extrabold text-[#1E2B22]">
              Included Ingredients <span className="font-normal text-[#55665B]">(tap to remove)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {baseIngredients.map((name) => {
                const isRemoved = removed.includes(name);
                return (
                  <button
                    key={name}
                    onClick={() => toggleRemoved(name)}
                    className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold border flex items-center gap-1 transition ${
                      isRemoved
                        ? 'bg-red-50 text-red-600 border-red-200 line-through'
                        : 'bg-[#DCE8D6] text-[#14472C] border-[#1B5E3A]/20'
                    }`}
                  >
                    {isRemoved ? <Plus className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                    {name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add Extra Ingredients */}
          {EXTRA_GROUPS.map((grp) => (
            <div key={grp.label} className="bg-white rounded-2xl p-3.5 border border-[#E5DFD2] space-y-2.5">
              <div className="text-xs font-extrabold text-[#1E2B22]">{grp.label}</div>
              <div className="flex flex-wrap gap-1.5">
                {grp.items.map((item) => {
                  const active = addedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleExtra(item.id)}
                      className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold border flex items-center gap-1 transition ${
                        active
                          ? 'bg-[#1B5E3A] text-white border-[#1B5E3A]'
                          : 'bg-[#F7F3E9] text-[#2F3F34] border-[#DFD8C5] hover:border-[#1B5E3A]/50'
                      }`}
                    >
                      {active ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      <span>{item.name}</span>
                      <span className={`text-[9px] ${active ? 'text-[#DCE8D6]' : 'text-[#6A7B6F]'}`}>
                        +${item.price.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Sticky Add Button */}
        <div className="p-3.5 bg-white border-t border-[#E5DFD2] shrink-0">
          <button
            onClick={handleAdd}
            className="w-full py-3 rounded-2xl bg-[#1B5E3A] text-white text-sm font-extrabold hover:bg-[#14472C] transition shadow-md tabular-nums"
          >
            Add to Order · ${totals.price.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
