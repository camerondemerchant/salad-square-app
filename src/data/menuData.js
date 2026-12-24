// Complete Salad Square menu data sourced from the official menu & DECA docs

export const BRAND = {
  name: 'Salad Square',
  slogans: ['Fast Food, Finally Fresh'],
  oneLiners: [
    'One box. One push. Perfect dressing. Zero mess.',
    'Your lunch break just got greener.',
    'What if a salad was as easy as a burger?',
  ],
  businessDiscountRate: 0.15,
  sampleStations: ['SQ-101', 'SQ-204', 'SQ-402', 'SQ-888'],
};

export const BASES = [
  { id: 'lettuce', name: 'Lettuce', price: 4.99, cal: 15, fat: 0, pro: 1, carb: 3 },
  { id: 'romaine', name: 'Romaine', price: 4.99, cal: 20, fat: 0, pro: 2, carb: 4 },
  { id: 'iceberg', name: 'Iceberg', price: 4.75, cal: 12, fat: 0, pro: 1, carb: 3 },
  { id: 'spinach', name: 'Spinach', price: 5.25, cal: 25, fat: 0, pro: 3, carb: 4 },
];

export const VEGETABLES = [
  { id: 'cucumbers', name: 'Cucumbers', price: 0.75, cal: 10, fat: 0, pro: 0, carb: 2 },
  { id: 'bell-peppers', name: 'Bell Peppers', price: 0.95, cal: 15, fat: 0, pro: 1, carb: 3 },
  { id: 'carrots', name: 'Carrots', price: 0.75, cal: 20, fat: 0, pro: 0, carb: 5 },
  { id: 'broccoli', name: 'Broccoli', price: 0.95, cal: 25, fat: 0, pro: 2, carb: 4 },
  { id: 'peas', name: 'Peas', price: 0.75, cal: 30, fat: 0, pro: 2, carb: 5 },
  { id: 'red-onion', name: 'Red Onion', price: 0.6, cal: 15, fat: 0, pro: 0, carb: 3 },
  { id: 'celery', name: 'Celery', price: 0.65, cal: 8, fat: 0, pro: 0, carb: 2 },
  { id: 'mushrooms', name: 'Mushrooms', price: 0.95, cal: 15, fat: 0, pro: 2, carb: 2 },
  { id: 'olives', name: 'Olives', price: 1.15, cal: 45, fat: 4, pro: 0, carb: 2 },
  { id: 'baby-corn', name: 'Baby Corn', price: 0.85, cal: 20, fat: 0, pro: 1, carb: 4 },
  { id: 'cabbage', name: 'Cabbage', price: 0.75, cal: 15, fat: 0, pro: 1, carb: 3 },
  { id: 'chickpeas', name: 'Chickpeas', price: 1.25, cal: 90, fat: 2, pro: 5, carb: 15 },
  { id: 'cherry-tomatoes', name: 'Cherry Tomatoes', price: 0.95, cal: 20, fat: 0, pro: 1, carb: 4 },
  { id: 'kale', name: 'Kale', price: 0.95, cal: 20, fat: 0, pro: 2, carb: 3 },
  { id: 'cauliflower', name: 'Cauliflower', price: 0.95, cal: 18, fat: 0, pro: 1, carb: 3 },
  { id: 'baby-spinach', name: 'Baby Spinach', price: 0.95, cal: 15, fat: 0, pro: 2, carb: 2 },
];

export const PROTEINS = [
  { id: 'hard-boiled-eggs', name: 'Hard-Boiled Eggs', price: 2.75, cal: 140, fat: 10, pro: 12, carb: 1 },
  { id: 'tuna', name: 'Tuna', price: 3.75, cal: 130, fat: 2, pro: 26, carb: 0 },
  { id: 'grilled-chicken', name: 'Grilled Chicken', price: 4.25, cal: 165, fat: 4, pro: 31, carb: 0 },
  { id: 'breaded-chicken', name: 'Breaded Chicken', price: 4.49, cal: 260, fat: 13, pro: 22, carb: 14 },
  { id: 'turkey', name: 'Turkey', price: 3.75, cal: 135, fat: 2, pro: 24, carb: 2 },
  { id: 'ham', name: 'Ham', price: 3.49, cal: 120, fat: 4, pro: 18, carb: 2 },
  { id: 'bacon', name: 'Bacon', price: 2.95, cal: 150, fat: 12, pro: 10, carb: 0 },
  { id: 'tofu', name: 'Tofu', price: 3.49, cal: 110, fat: 6, pro: 12, carb: 3 },
];

export const CHEESES = [
  { id: 'cheddar', name: 'Shredded Cheddar', price: 1.5, cal: 110, fat: 9, pro: 7, carb: 1 },
  { id: 'parmesan', name: 'Shredded Parmesan', price: 1.75, cal: 100, fat: 7, pro: 9, carb: 1 },
  { id: 'smoked-gouda', name: 'Smoked Gouda', price: 1.95, cal: 115, fat: 9, pro: 7, carb: 1 },
  { id: 'feta', name: 'Feta', price: 1.75, cal: 90, fat: 7, pro: 5, carb: 1 },
  { id: 'muenster', name: 'Muenster', price: 1.65, cal: 105, fat: 8, pro: 7, carb: 0 },
  { id: 'goat-cheese', name: 'Goat Cheese', price: 2.25, cal: 85, fat: 7, pro: 6, carb: 0 },
  { id: 'mozzarella', name: 'Shredded Mozzarella', price: 1.5, cal: 95, fat: 7, pro: 7, carb: 1 },
  { id: 'blue-cheese', name: 'Blue Cheese', price: 1.95, cal: 100, fat: 8, pro: 6, carb: 1 },
];

export const FRUITS = [
  { id: 'apples', name: 'Apples', price: 1.25, cal: 45, fat: 0, pro: 0, carb: 12 },
  { id: 'avocado', name: 'Avocado', price: 2.5, cal: 120, fat: 11, pro: 2, carb: 6 },
  { id: 'strawberries', name: 'Strawberries', price: 1.5, cal: 30, fat: 0, pro: 1, carb: 7 },
  { id: 'tomatoes', name: 'Tomatoes', price: 0.95, cal: 20, fat: 0, pro: 1, carb: 4 },
];

export const DRESSINGS = [
  { id: 'square-sauce', name: 'Square Sauce', tag: 'Signature!', price: 1.25, cal: 95, fat: 8, pro: 1, carb: 4, desc: 'Our house creamy herb-citrus signature dressing.' },
  { id: 'balsamic-vinaigrette', name: 'Balsamic Vinaigrette', price: 0.99, cal: 90, fat: 8, pro: 0, carb: 5 },
  { id: 'caesar', name: 'Caesar Dressing', price: 0.99, cal: 140, fat: 14, pro: 1, carb: 2 },
  { id: 'creamy-caesar', name: 'Creamy Caesar Dressing', price: 0.99, cal: 150, fat: 15, pro: 1, carb: 2 },
  { id: 'light-caesar', name: 'Light Caesar Dressing', price: 0.99, cal: 75, fat: 6, pro: 1, carb: 3 },
  { id: 'classic-oil-vinegar', name: 'Classic Oil & Vinegar', price: 0.99, cal: 110, fat: 12, pro: 0, carb: 1 },
  { id: 'family-italian', name: 'Family Recipe Italian', price: 0.99, cal: 85, fat: 8, pro: 0, carb: 3 },
  { id: 'garlic-vinaigrette', name: 'Garlic Vinaigrette', price: 0.99, cal: 95, fat: 9, pro: 0, carb: 3 },
  { id: 'greek-vinaigrette', name: 'Greek Vinaigrette', price: 0.99, cal: 90, fat: 8, pro: 0, carb: 2 },
  { id: 'lemon-basil', name: 'Lemon Basil Vinaigrette', price: 0.99, cal: 80, fat: 7, pro: 0, carb: 3 },
  { id: 'light-balsamic', name: 'Light Balsamic Dressing', price: 0.99, cal: 45, fat: 2, pro: 0, carb: 6 },
  { id: 'parmesan-garlic', name: 'Parmesan & Roasted Garlic', price: 0.99, cal: 125, fat: 12, pro: 1, carb: 3 },
  { id: 'ranch', name: 'Ranch Dressing', price: 0.99, cal: 135, fat: 13, pro: 1, carb: 2 },
  { id: 'raspberry-walnut', name: 'Raspberry Walnut Dressing', price: 0.99, cal: 100, fat: 7, pro: 0, carb: 9 },
  { id: 'sesame-ginger', name: 'Sesame Ginger Dressing', price: 0.99, cal: 90, fat: 6, pro: 1, carb: 8 },
  { id: 'southwest-ranch', name: 'Southwest Ranch Dressing', price: 0.99, cal: 130, fat: 12, pro: 1, carb: 3 },
  { id: 'white-balsamic', name: 'White Balsamic Vinaigrette', price: 0.99, cal: 70, fat: 5, pro: 0, carb: 6 },
  { id: 'zesty-italian', name: 'Zesty Italian Dressing', price: 0.99, cal: 80, fat: 7, pro: 0, carb: 4 },
];

export const PRESET_SALADS = [
  {
    id: 'keto-berry-zest',
    name: 'Keto Berry Zest',
    category: 'Smart Match',
    badge: 'High Protein',
    price: 15.49,
    cal: 640,
    fat: 36,
    pro: 45,
    carb: 15,
    image: './images/keto-berry-zest.jpg',
    palette: ['#E6F1E2', '#1B5E3A', '#D94F6D'],
    ingredients: 'Spinach, grilled chicken, strawberries, avocado, goat cheese, walnuts & raspberry walnut vinaigrette.',
    keywords: ['keto', 'berry', 'low carb', 'high protein', 'chicken', 'strawberry', 'avocado'],
  },
  {
    id: 'power-pesto-grain',
    name: 'Power Pesto Grain',
    category: 'Smart Match',
    badge: 'Balanced Energy',
    price: 16.29,
    cal: 790,
    fat: 28,
    pro: 52,
    carb: 65,
    image: './images/power-pesto-grain.jpg',
    palette: ['#E4EADB', '#2D6A4F', '#E78A3C'],
    ingredients: 'Baby spinach, grilled chicken, chickpeas, parmesan, tomatoes, cucumbers & lemon basil vinaigrette.',
    keywords: ['pesto', 'grain', 'high protein', 'chicken', 'energy', 'lunch', 'hearty'],
  },
  {
    id: 'southwest-spicy-chicken',
    name: 'Southwest Spicy Chicken',
    category: 'Smart Match',
    badge: 'Fan Favorite',
    price: 14.99,
    cal: 580,
    fat: 21,
    pro: 38,
    carb: 40,
    image: './images/southwest-spicy-chicken.jpg',
    palette: ['#F2E8D5', '#1B5E3A', '#E6B800'],
    ingredients: 'Romaine, grilled chicken, cherry tomatoes, avocado, shredded cheddar, chickpeas & southwest ranch.',
    keywords: ['southwest', 'spicy', 'chicken', 'ranch', 'crunchy', 'balanced'],
  },
  {
    id: 'square-special',
    name: 'Square Special',
    category: 'Signature Preset',
    badge: 'House Signature',
    price: 14.49,
    cal: 510,
    fat: 20,
    pro: 36,
    carb: 34,
    image: './images/square-special.jpg',
    palette: ['#DCE8D6', '#1B5E3A', '#6AB04C'],
    ingredients: 'Romaine & spinach, grilled chicken, cherry tomatoes, cucumbers, red onion, cheddar & signature Square Sauce.',
    keywords: ['special', 'signature', 'square', 'house', 'classic'],
  },
  {
    id: 'caesar-salad',
    name: 'Caesar Salad',
    category: 'Signature Preset',
    badge: 'Classic',
    price: 13.49,
    cal: 490,
    fat: 26,
    pro: 34,
    carb: 24,
    image: './images/caesar-salad.jpg',
    palette: ['#ECEAD9', '#2E7D32', '#C5B358'],
    ingredients: 'Crisp romaine, grilled chicken, shredded parmesan, hard-boiled egg & creamy Caesar dressing.',
    keywords: ['caesar', 'classic', 'parmesan', 'low carb'],
  },
  {
    id: 'cobb-salad',
    name: 'Cobb Salad',
    category: 'Signature Preset',
    badge: 'Protein Rich',
    price: 15.79,
    cal: 670,
    fat: 38,
    pro: 48,
    carb: 22,
    image: './images/cobb-salad.jpg',
    palette: ['#E8EDE2', '#1B5E3A', '#D97706'],
    ingredients: 'Lettuce, grilled chicken, bacon, hard-boiled eggs, avocado, tomatoes, blue cheese & ranch.',
    keywords: ['cobb', 'bacon', 'egg', 'keto', 'protein', 'avocado'],
  },
  {
    id: 'greek-salad',
    name: 'Greek Salad',
    category: 'Signature Preset',
    badge: 'Light & Fresh',
    price: 13.29,
    cal: 390,
    fat: 22,
    pro: 18,
    carb: 26,
    image: './images/greek-salad.jpg',
    palette: ['#E2ECE9', '#1B5E3A', '#4A5568'],
    ingredients: 'Romaine, cucumbers, cherry tomatoes, olives, red onion, feta, chickpeas & Greek vinaigrette.',
    keywords: ['greek', 'vegetarian', 'feta', 'olives', 'light', 'low calorie'],
  },
  {
    id: 'chef-salad',
    name: 'Chef Salad',
    category: 'Signature Preset',
    badge: 'Hearty',
    price: 14.79,
    cal: 560,
    fat: 28,
    pro: 42,
    carb: 26,
    image: './images/chef-salad.jpg',
    palette: ['#EAE6DA', '#276749', '#B91C1C'],
    ingredients: 'Iceberg & romaine, turkey, ham, hard-boiled eggs, shredded cheddar, cucumbers, tomatoes & Italian dressing.',
    keywords: ['chef', 'turkey', 'ham', 'protein', 'classic'],
  },
  {
    id: 'caprese-salad',
    name: 'Caprese Salad',
    category: 'Signature Preset',
    badge: 'Vegetarian',
    price: 12.99,
    cal: 360,
    fat: 19,
    pro: 17,
    carb: 24,
    image: './images/caprese-salad.jpg',
    palette: ['#F2EAE4', '#1B5E3A', '#DC2626'],
    ingredients: 'Baby spinach, shredded mozzarella, cherry tomatoes, basil notes & balsamic vinaigrette.',
    keywords: ['caprese', 'vegetarian', 'mozzarella', 'light', 'low calorie', 'balsamic'],
  },
];

export const DRINKS = [
  {
    id: 'coffee-refreshers',
    group: 'Coffee & Refreshers',
    name: 'Iced Coffee Refresher',
    desc: 'Cool, refreshing, and made for you.',
    price: 4.99,
    cal: 110,
    fat: 2,
    pro: 2,
    carb: 20,
    options: ['Classic Cold Brew', 'Vanilla Oat', 'Caramel Light'],
  },
  {
    id: 'healthy-refresher',
    group: 'Healthy Refreshers',
    name: 'Healthy Refresher',
    desc: 'A lighter, healthier twist with real fruit flavors and less sugar.',
    price: 4.79,
    cal: 65,
    fat: 0,
    pro: 0,
    carb: 15,
    options: ['Strawberry', 'Mango', 'Peach', 'Blueberry'],
  },
  {
    id: 'smoothie',
    group: 'Smoothies',
    name: 'Fresh Fruit Smoothie',
    desc: 'Blended to order with real fruit.',
    price: 6.99,
    cal: 210,
    fat: 1,
    pro: 5,
    carb: 44,
    options: ['Strawberry', 'Banana', 'Mango', 'Pineapple', 'Blueberry', 'Peach'],
  },
  {
    id: 'mini-smoothie',
    group: 'Mini Smoothies',
    name: 'Mini Smoothie',
    desc: 'Lighter portion — Tropical, Berry Blast, or Create Your Own!',
    price: 4.49,
    cal: 125,
    fat: 1,
    pro: 3,
    carb: 26,
    options: ['Tropical (Mango, Pineapple, Peach)', 'Berry Blast (Strawberry, Banana, Blueberry)', 'Create Your Own Mix'],
  },
];

export const KIDS_MENU = [
  {
    id: 'kids-mini-salad',
    name: 'Build Your Own Mini Salad',
    desc: 'A smaller, perfect-sized square salad bowl with your choice of toppings.',
    price: 7.49,
    cal: 240,
    fat: 8,
    pro: 16,
    carb: 20,
  },
  {
    id: 'kids-fruit-side',
    name: 'Side of Fruit',
    desc: 'Freshly sliced Apples, Strawberries, or Melon.',
    price: 3.79,
    cal: 70,
    fat: 0,
    pro: 1,
    carb: 17,
    options: ['Apples', 'Strawberries', 'Melon'],
  },
  {
    id: 'kids-mini-smoothie',
    name: 'Kids Mini Smoothie',
    desc: 'Strawberry, Mango, Pineapple, or Blueberry.',
    price: 4.29,
    cal: 120,
    fat: 1,
    pro: 3,
    carb: 25,
    options: ['Strawberry', 'Mango', 'Pineapple', 'Blueberry'],
  },
  {
    id: 'kids-refresher',
    name: 'Kids Refresher',
    desc: 'Strawberry, Mango, Peach, or Blueberry.',
    price: 3.29,
    cal: 45,
    fat: 0,
    pro: 0,
    carb: 11,
    options: ['Strawberry', 'Mango', 'Peach', 'Blueberry'],
  },
];

export const REWARDS_CATALOG = [
  { id: 'free-drink', name: 'Free Square Drink', cost: 15, desc: 'Redeem for any Healthy Refresher or Iced Coffee Refresher.' },
  { id: 'free-kids', name: 'Free Kids Menu Item', cost: 25, desc: 'Mini Salad, Side of Fruit, Mini Smoothie, or Kids Refresher.' },
  { id: 'free-dressing', name: 'Free Square Sauce Bottle', cost: 35, desc: 'Take home our signature dressing to use all week.' },
  { id: 'free-salad', name: 'Free Custom Square Bowl', cost: 50, desc: 'Any Preset or Build Your Own salad bowl on us.' },
  { id: 'free-combo', name: 'Free Square Meal Combo', cost: 75, desc: 'Any Square Salad Bowl + Fresh Fruit Smoothie.' },
];

export function scoreMatch(item, targets) {
  const calDiff = Math.abs(item.cal - targets.cal) / 900;
  const fatDiff = Math.abs(item.fat - targets.fat) / 50;
  const proDiff = Math.abs(item.pro - targets.pro) / 40;
  const carbDiff = Math.abs(item.carb - targets.carb) / 60;
  const weighted = calDiff * 0.35 + proDiff * 0.3 + carbDiff * 0.2 + fatDiff * 0.15;
  return Math.max(55, Math.min(99, Math.round((1 - weighted) * 100)));
}

export function buildAutoSuggestion(targets) {
  const base = targets.carb < 32 ? BASES[3] : BASES[1]; // Spinach or Romaine
  const protein =
    targets.pro >= 42
      ? PROTEINS[2] // Grilled Chicken
      : targets.fat < 18
      ? PROTEINS[1] // Tuna
      : targets.pro <= 22
      ? PROTEINS[7] // Tofu
      : PROTEINS[4]; // Turkey
  const veggie1 = VEGETABLES[0]; // Cucumbers
  const veggie2 = targets.carb > 45 ? VEGETABLES[11] : VEGETABLES[12]; // Chickpeas or Cherry Tomatoes
  const cheese = targets.fat >= 24 ? CHEESES[5] : CHEESES[3]; // Goat Cheese or Feta
  const fruit = targets.fat >= 26 ? FRUITS[1] : targets.carb >= 45 ? FRUITS[0] : FRUITS[2]; // Avocado, Apples, Strawberries
  const dressing = targets.cal <= 520 ? DRESSINGS[10] : targets.pro >= 40 ? DRESSINGS[0] : DRESSINGS[9]; // Light Balsamic, Square Sauce, or Lemon Basil

  const parts = [base, protein, veggie1, veggie2, cheese, fruit, dressing];
  return {
    name: targets.pro >= 40 ? 'Custom Power Square' : targets.carb <= 30 ? 'Custom Lean Square' : 'Custom Fresh Square',
    price: Number(parts.reduce((sum, p) => sum + p.price, 0).toFixed(2)),
    cal: parts.reduce((sum, p) => sum + p.cal, 0),
    fat: parts.reduce((sum, p) => sum + p.fat, 0),
    pro: parts.reduce((sum, p) => sum + p.pro, 0),
    carb: parts.reduce((sum, p) => sum + p.carb, 0),
    parts,
    summary: `${base.name}, ${protein.name}, ${veggie1.name}, ${veggie2.name}, ${cheese.name}, ${fruit.name} + ${dressing.name}`,
  };
}
