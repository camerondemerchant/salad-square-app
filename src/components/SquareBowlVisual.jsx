import React from 'react';

// Reusable square-bowl visual: renders real square-bowl photo when available,
// otherwise a crisp brand-styled square bowl illustration matching Salad Square.
export default function SquareBowlVisual({ item, className = 'h-28 w-full' }) {
  if (item?.image) {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-[#EFEAD9] ${className}`}>
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  const [bg, main, accent] = item?.palette || ['#DCE8D6', '#1B5E3A', '#D97706'];
  return (
    <div
      className={`relative overflow-hidden rounded-xl flex items-center justify-center ${className}`}
      style={{ backgroundColor: bg }}
    >
      <svg viewBox="0 0 96 96" className="w-20 h-20 drop-shadow-sm" aria-label={item?.name || 'Square salad bowl'}>
        {/* Square outer bowl */}
        <rect x="10" y="10" width="76" height="76" rx="16" fill="#FFFFFF" stroke="#1B5E3A" strokeWidth="3.5" />
        {/* Inner greens */}
        <rect x="18" y="18" width="60" height="60" rx="12" fill="#EAF3E6" />
        <circle cx="36" cy="36" r="14" fill="#4CAF50" />
        <circle cx="58" cy="34" r="13" fill="#66BB6A" />
        <circle cx="46" cy="56" r="15" fill={main} />
        <circle cx="62" cy="56" r="11" fill="#43A047" />
        {/* Toppings */}
        <rect x="33" y="39" width="28" height="10" rx="5" fill="#E3B27C" transform="rotate(-12 47 44)" />
        <circle cx="31" cy="58" r="5" fill={accent} />
        <circle cx="63" cy="34" r="4.5" fill={accent} />
        <circle cx="53" cy="27" r="3.5" fill="#FFF8E1" />
        <circle cx="34" cy="29" r="3.5" fill="#FFF8E1" />
      </svg>
    </div>
  );
}
