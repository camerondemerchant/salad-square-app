// Parses spoken or typed salad requests into macro targets & helpful suggestions

const clamp = (n, min, max) => Math.max(min, Math.min(max, Math.round(n)));

export function parseVoiceQuery(text, currentTargets) {
  const q = text.toLowerCase();
  const next = { ...currentTargets };
  const notes = [];

  // Direct numeric parsing
  const calMatch = q.match(/(\d{3,4})\s*(?:kcal|cal|calories?)/);
  if (calMatch) {
    next.cal = clamp(Number(calMatch[1]), 300, 1200);
    notes.push(`Set calories to ${next.cal} kcal`);
  }
  const proMatch = q.match(/(\d{2})\s*(?:g|grams?)?\s*(?:of\s+)?protein/);
  if (proMatch) {
    next.pro = clamp(Number(proMatch[1]), 15, 55);
    notes.push(`Set protein to ${next.pro}g`);
  }
  const fatMatch = q.match(/(\d{2})\s*(?:g|grams?)?\s*(?:of\s+)?fat/);
  if (fatMatch) {
    next.fat = clamp(Number(fatMatch[1]), 10, 60);
    notes.push(`Set fat to ${next.fat}g`);
  }
  const carbMatch = q.match(/(\d{2})\s*(?:g|grams?)?\s*(?:of\s+)?carbs?/);
  if (carbMatch) {
    next.carb = clamp(Number(carbMatch[1]), 20, 80);
    notes.push(`Set carbs to ${next.carb}g`);
  }

  // Intent keyword shortcuts
  if (q.includes('high protein') || q.includes('high-protein') || q.includes('muscle') || q.includes('gym')) {
    if (!proMatch) next.pro = 48;
    notes.push('Boosted protein with Grilled Chicken');
  }
  if (q.includes('keto') || q.includes('low carb') || q.includes('low-carb')) {
    if (!carbMatch) next.carb = 22;
    if (!fatMatch) next.fat = 38;
    notes.push('Switched to keto-friendly low-carb targets');
  }
  if (q.includes('low cal') || q.includes('light') || q.includes('under 500') || q.includes('diet')) {
    if (!calMatch) next.cal = 450;
    if (!fatMatch) next.fat = 16;
    notes.push('Suggested Light Balsamic dressing to keep calories low');
  }
  if (q.includes('vegan') || q.includes('vegetarian') || q.includes('tofu') || q.includes('plant')) {
    notes.push('Try Tofu + Chickpeas for a fresh plant-powered square bowl');
  }
  if (q.includes('avocado')) {
    next.fat = Math.max(next.fat, 26);
    notes.push('Added Avocado recommendation for healthy fats');
  }
  if (q.includes('berry') || q.includes('sweet') || q.includes('fruit')) {
    notes.push('Pair Strawberries with Raspberry Walnut dressing');
  }

  if (notes.length === 0) {
    notes.push(`Matched menu options for "${text}" — try adding macros like "under 600 calories, 45g protein".`);
  }

  return { targets: next, notes };
}
