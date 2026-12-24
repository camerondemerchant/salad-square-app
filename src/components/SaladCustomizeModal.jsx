import React, { useMemo, useState } from 'react';
import { X, Plus, Minus, Check } from 'lucide-react';
import { VEGETABLES, PROTEINS, CHEESES, FRUITS, DRESSINGS } from '../data/menuData';
import SquareBowlVisual from './SquareBowlVisual';
import IngredientThumb from './IngredientThumb';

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
      <div className="w-full max-w-[430px] max-h-[92vh] bg-[#F7F3E9] rounded-t-3xl sm:rounded-3xl flex flex-col shadow-2xl overflow-hidden">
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

        {/* Scrollable Visual Ingredient Grid */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Remove Included Ingredients */}
          <div className="space-y-2">
            <div className="text-xs font-extrabold text-[#1E2B22]">
              Included Ingredients <span className="font-normal text-[#55665B]">(tap to remove)</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {baseIngredients.map((name) => {
                const isRemoved = removed.includes(name);
                return (
                  <button
                    key={name}
                    onClick={() => toggleRemoved(name)}
                    className={`relative p-2 rounded-2xl border flex flex-col items-center gap-1.5 text-center transition ${
                      isRemoved
                        ? 'bg-red-50 border-red-200 opacity-65'
                        : 'bg-white border-[#1B5E3A]/30 shadow-sm'
                    }`}
                  >
                    <IngredientThumb name={name} size="w-12 h-12" />
                    <span className={`text-[10px] font-bold leading-tight line-clamp-2 ${isRemoved ? 'line-through text-red-600' : 'text-[#1E2B22]'}`}>
                      {name}
                    </span>
                    <span
                      className={`absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center ${
                        isRemoved ? 'bg-red-500 text-white' : 'bg-[#1B5E3A] text-white'
                      }`}
                    >
                      {isRemoved ? <Plus className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add Extra Ingredients */}
          {EXTRA_GROUPS.map((grp) => (
            <div key={grp.label} className="space-y-2">
              <div className="text-xs font-extrabold text-[#1E2B22]">{grp.label}</div>
              <div className="grid grid-cols-3 gap-2">
                {grp.items.map((item) => {
                  const active = addedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleExtra(item.id)}
                      className={`relative p-2 rounded-2xl border flex flex-col items-center gap-1 text-center transition ${
                        active
                          ? 'bg-[#DCE8D6] border-[#1B5E3A] shadow-sm'
                          : 'bg-white border-[#E5DFD2] hover:border-[#1B5E3A]/40'
                      }`}
                    >
                      <IngredientThumb id={item.id} name={item.name} size="w-11 h-11" />
                      <span className="text-[10px] font-bold text-[#1E2B22] leading-tight line-clamp-2">
                        {item.name}
                      </span>
                      <span className="text-[9px] font-semibold text-[#1B5E3A]">
                        +${item.price.toFixed(2)}
                      </span>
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
