import React from 'react';

// Real Nano Banana ingredient photos when generated
const PHOTO_MAP = {
  'grilled-chicken': './images/ingredients/grilled-chicken.jpg',
};

// High-contrast visual emoji/badge art paired with tinted soft background for instant recognition
const VISUAL_MAP = {
  // Bases
  lettuce: { emoji: '🥬', bg: '#E6F2DF' },
  romaine: { emoji: '🥬', bg: '#E1EFD9' },
  iceberg: { emoji: '🥗', bg: '#EAF4E4' },
  spinach: { emoji: '🌿', bg: '#DCEBD8' },

  // Vegetables
  cucumbers: { emoji: '🥒', bg: '#E5F3E0' },
  'bell-peppers': { emoji: '🫑', bg: '#E9F2DF' },
  carrots: { emoji: '🥕', bg: '#FCEBDC' },
  broccoli: { emoji: '🥦', bg: '#DFEDE0' },
  peas: { emoji: '🫛', bg: '#E4F1DD' },
  'red-onion': { emoji: '🧅', bg: '#F2E5EE' },
  celery: { emoji: '🌿', bg: '#E8F2E2' },
  mushrooms: { emoji: '🍄', bg: '#EFE8E1' },
  olives: { emoji: '🫒', bg: '#E7E9DE' },
  'baby-corn': { emoji: '🌽', bg: '#FBF3D7' },
  cabbage: { emoji: '🥬', bg: '#EDE4F0' },
  chickpeas: { emoji: '🫘', bg: '#F4ECDA' },
  'cherry-tomatoes': { emoji: '🍅', bg: '#FBE5E2' },
  kale: { emoji: '🥬', bg: '#DAE9D7' },
  cauliflower: { emoji: '🥦', bg: '#F2F0EB' },
  'baby-spinach': { emoji: '🍃', bg: '#E0EFE0' },

  // Proteins
  'hard-boiled-eggs': { emoji: '🥚', bg: '#FAF2DF' },
  tuna: { emoji: '🐟', bg: '#E2EDF3' },
  'grilled-chicken': { emoji: '🍗', bg: '#F5E8D8' },
  'breaded-chicken': { emoji: 'Crispy', emojiChar: '🍗', bg: '#F4E3CB' },
  turkey: { emoji: '🦃', bg: '#F2E5DA' },
  ham: { emoji: '🍖', bg: '#F8E3E3' },
  bacon: { emoji: '🥓', bg: '#F7DFDC' },
  tofu: { emoji: '🧈', bg: '#F5F1E6' },

  // Cheeses
  cheddar: { emoji: '🧀', bg: '#FCF0D2' },
  parmesan: { emoji: '🧀', bg: '#F8F2E2' },
  'smoked-gouda': { emoji: '🧀', bg: '#F6E7D3' },
  feta: { emoji: '🧀', bg: '#F3F4F0' },
  muenster: { emoji: '🧀', bg: '#FAF1DF' },
  'goat-cheese': { emoji: '🧀', bg: '#F5F3EE' },
  mozzarella: { emoji: '🧀', bg: '#F7F5F0' },
  'blue-cheese': { emoji: '🧀', bg: '#E7EDF2' },

  // Fruits
  apples: { emoji: '🍎', bg: '#FCE6E4' },
  avocado: { emoji: '🥑', bg: '#E5F1DA' },
  strawberries: { emoji: '🍓', bg: '#FDE4E7' },
  tomatoes: { emoji: '🍅', bg: '#FCE4E1' },

  // Dressings
  'square-sauce': { emoji: '🥣', bg: '#DCE8D6' },
};

function lookupByName(name = '') {
  const n = name.toLowerCase();
  if (n.includes('grilled chicken') || n.includes('chicken')) return { id: 'grilled-chicken', emoji: '🍗', bg: '#F5E8D8' };
  if (n.includes('bacon')) return { id: 'bacon', emoji: '🥓', bg: '#F7DFDC' };
  if (n.includes('turkey')) return { id: 'turkey', emoji: '🦃', bg: '#F2E5DA' };
  if (n.includes('ham')) return { id: 'ham', emoji: '🍖', bg: '#F8E3E3' };
  if (n.includes('egg')) return { id: 'hard-boiled-eggs', emoji: '🥚', bg: '#FAF2DF' };
  if (n.includes('tuna')) return { id: 'tuna', emoji: '🐟', bg: '#E2EDF3' };
  if (n.includes('tofu')) return { id: 'tofu', emoji: '🧈', bg: '#F5F1E6' };
  if (n.includes('strawberr') || n.includes('berr')) return { id: 'strawberries', emoji: '🍓', bg: '#FDE4E7' };
  if (n.includes('avocado')) return { id: 'avocado', emoji: '🥑', bg: '#E5F1DA' };
  if (n.includes('apple')) return { id: 'apples', emoji: '🍎', bg: '#FCE6E4' };
  if (n.includes('tomato')) return { id: 'cherry-tomatoes', emoji: '🍅', bg: '#FBE5E2' };
  if (n.includes('cucumber')) return { id: 'cucumbers', emoji: '🥒', bg: '#E5F3E0' };
  if (n.includes('onion')) return { id: 'red-onion', emoji: '🧅', bg: '#F2E5EE' };
  if (n.includes('olive')) return { id: 'olives', emoji: '🫒', bg: '#E7E9DE' };
  if (n.includes('chickpea')) return { id: 'chickpeas', emoji: '🫘', bg: '#F4ECDA' };
  if (n.includes('walnut') || n.includes('nut')) return { id: 'walnuts', emoji: '🥜', bg: '#EFE4D4' };
  if (n.includes('cheese') || n.includes('feta') || n.includes('parmesan') || n.includes('cheddar') || n.includes('mozzarella') || n.includes('gouda')) {
    return { id: 'feta', emoji: '🧀', bg: '#FCF0D2' };
  }
  if (n.includes('dressing') || n.includes('vinaigrette') || n.includes('ranch') || n.includes('caesar') || n.includes('sauce') || n.includes('balsamic')) {
    return { id: 'square-sauce', emoji: '🫙', bg: '#DCE8D6' };
  }
  if (n.includes('spinach') || n.includes('romaine') || n.includes('lettuce') || n.includes('iceberg') || n.includes('kale')) {
    return { id: 'spinach', emoji: '🥬', bg: '#E1EFD9' };
  }
  return { id: '', emoji: '🥗', bg: '#EFEAD9' };
}

export default function IngredientThumb({ id, name = '', size = 'w-11 h-11' }) {
  const byName = lookupByName(name);
  const resolvedId = id || byName.id;
  const photo = PHOTO_MAP[resolvedId];

  if (photo) {
    return (
      <div className={`${size} rounded-xl overflow-hidden bg-[#F7F3E9] shrink-0 border border-[#E5DFD2]`}>
        <img src={photo} alt={name} className="w-full h-full object-cover" loading="lazy" />
      </div>
    );
  }

  const vis = VISUAL_MAP[resolvedId] || byName;
  return (
    <div
      className={`${size} rounded-xl flex items-center justify-center shrink-0 text-xl border border-black/5`}
      style={{ backgroundColor: vis.bg }}
      aria-hidden="true"
    >
      <span>{vis.emojiChar || vis.emoji}</span>
    </div>
  );
}
