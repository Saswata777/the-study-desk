import { Category, Product } from "./products";

// ── Badge types ───────────────────────────────────────────────────────────────
export type BadgeType =
  | "best-exam"
  | "eco-friendly"
  | "back-to-school"
  | "bestseller"
  | "new-arrival";

export interface Badge {
  type: BadgeType;
  label: string;
  bg: string;   // Tailwind classes
  text: string;
}

const BADGE_DEFS: Record<BadgeType, Omit<Badge, "type">> = {
  "best-exam":      { label: "Best for Exams",   bg: "bg-violet-600",      text: "text-white" },
  "eco-friendly":   { label: "Eco-Friendly",      bg: "bg-emerald-500",     text: "text-white" },
  "back-to-school": { label: "Back to School",    bg: "bg-amber-400",       text: "text-amber-900" },
  "bestseller":     { label: "Bestseller",         bg: "bg-[#2563EB]",       text: "text-white" },
  "new-arrival":    { label: "New Arrival",        bg: "bg-pink-500",        text: "text-white" },
};

/** Product ID → badge */
export const PRODUCT_BADGES: Record<number, BadgeType> = {
  1:  "bestseller",
  2:  "best-exam",
  5:  "best-exam",
  6:  "bestseller",
  9:  "bestseller",
  11: "best-exam",
  13: "best-exam",
  15: "new-arrival",
  19: "new-arrival",
  26: "back-to-school",
  31: "bestseller",
  36: "eco-friendly",
  37: "eco-friendly",
  38: "back-to-school",
  39: "back-to-school",
  40: "back-to-school",
  53: "back-to-school",
  55: "eco-friendly",
  70: "eco-friendly",
  71: "back-to-school",
  76: "best-exam",
  80: "best-exam",
  85: "back-to-school",
  88: "back-to-school",
  91: "back-to-school",
  92: "new-arrival",
};

export function getBadge(productId: number): Badge | null {
  const type = PRODUCT_BADGES[productId];
  if (!type) return null;
  return { type, ...BADGE_DEFS[type] };
}

// ── Bulk-buy tiers ────────────────────────────────────────────────────────────
export interface BulkTier {
  minQty: number;
  discountPct: number;
  label: string;
}

export const BULK_TIERS: BulkTier[] = [
  { minQty: 1,  discountPct: 0,  label: "1–4 units" },
  { minQty: 5,  discountPct: 10, label: "5–9 units – Save 10%" },
  { minQty: 10, discountPct: 15, label: "10+ units – Save 15%" },
];

export function getActiveTier(qty: number): BulkTier {
  let active = BULK_TIERS[0];
  for (const tier of BULK_TIERS) {
    if (qty >= tier.minQty) active = tier;
  }
  return active;
}

export function getEffectiveUnitPrice(unitPrice: number, qty: number): number {
  const tier = getActiveTier(qty);
  return unitPrice * (1 - tier.discountPct / 100);
}

// ── Seeded random (deterministic per product id) ──────────────────────────────
function seeded(seed: number) {
  let s = seed * 16807 % 2147483647;
  return () => {
    s = s * 16807 % 2147483647;
    return (s - 1) / 2147483646;
  };
}
function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

// ── Specification generators ──────────────────────────────────────────────────
export interface Spec { label: string; value: string }

export function getSpecs(category: Category, productId: number): Spec[] {
  const rng = seeded(productId);
  switch (category) {
    case "Writing": return [
      { label: "Ink / Lead Type",  value: pick(["Gel","Ballpoint","Pigment","Fountain","Water-based","Graphite"], rng) },
      { label: "Tip / Nib Size",   value: pick(["0.3 mm","0.4 mm","0.5 mm","0.7 mm","1.0 mm","Brush tip","Variable"], rng) },
      { label: "Body Material",    value: pick(["ABS Plastic","Metal Alloy","Resin","Rubber-grip Plastic","Brass"], rng) },
      { label: "Ink Colors",       value: pick(["1 colour","3 colours","5 colours","6 colours","10 colours","12 colours","24 colours"], rng) },
      { label: "Write Length",     value: pick(["800 m","1.2 km","1.5 km","2.0 km","N/A (pencil)"], rng) },
      { label: "Smudge-proof",     value: pick(["Yes","No","Water-resistant"], rng) },
      { label: "Refillable",       value: pick(["Yes","No"], rng) },
    ];
    case "Paper": return [
      { label: "Page Count",       value: pick(["80","100","120","160","200","240"], rng) + " pages" },
      { label: "Paper Weight",     value: pick(["70","80","90","100","120"], rng) + " gsm" },
      { label: "Ruling",           value: pick(["Blank","Dotted","Lined","Grid","Mixed ruling"], rng) },
      { label: "Cover Type",       value: pick(["Hardcover","Softcover","Leatherette","Spiral-bound"], rng) },
      { label: "Size",             value: pick(["A6 (148×105 mm)","A5 (210×148 mm)","B5 (250×176 mm)","A4 (297×210 mm)","A3 (420×297 mm)"], rng) },
      { label: "Paper Colour",     value: pick(["Cream","Bright white","Warm white","Light grey"], rng) },
      { label: "Perforated",       value: pick(["Yes","No"], rng) },
    ];
    case "Adhesives": return [
      { label: "Type",             value: pick(["Clear Tape","Glue Stick","Putty Adhesive","Double-sided Tape","Washi Tape","Foam Tape"], rng) },
      { label: "Bond Strength",    value: pick(["Permanent","Repositionable","Extra-strong","Foam grip"], rng) },
      { label: "Width",            value: pick(["12 mm","15 mm","19 mm","24 mm","36 mm","8.4 mm"], rng) },
      { label: "Length / Volume",  value: pick(["15 m","25 m","33 m","50 m","26 g","43 g","60 g"], rng) },
      { label: "Surface",          value: pick(["Paper & card","Most surfaces","Non-porous only","All smooth surfaces"], rng) },
      { label: "Dispenser Included", value: pick(["Yes","No"], rng) },
    ];
    case "Desk Accessories": return [
      { label: "Item Type",        value: pick(["Stapler","Sharpener","Eraser","Scissors","Tape Dispenser","Pen Cup","Pen Case","Letter Tray","Clipboard","Binder Clips","Maths Set","Organiser"], rng) },
      { label: "Material",         value: pick(["ABS Plastic","Zinc Alloy","Stainless Steel","Polypropylene","Aluminium","Recycled Plastic"], rng) },
      { label: "Sheet Capacity",   value: pick(["20 sheets","30 sheets","50 sheets","100 sheets","N/A"], rng) },
      { label: "Compatible With",  value: pick(["26/6 staples","24/6 staples","Standard staples","No staples"], rng) },
      { label: "Weight",           value: pick(["80 g","120 g","200 g","350 g","500 g"], rng) },
      { label: "Colour Options",   value: pick(["1","3","5","6+"], rng) },
    ];
    case "Bottles": return [
      { label: "Capacity",         value: pick(["350 ml","500 ml","600 ml","730 ml","750 ml","1 L"], rng) },
      { label: "Material",         value: pick(["304 Stainless Steel","Tritan BPA-Free Plastic","Borosilicate Glass","18/8 Stainless Steel"], rng) },
      { label: "Insulation",       value: pick(["Double-wall vacuum","Single-wall","None (BPA-free plastic)"], rng) },
      { label: "Keep Hot",         value: pick(["6 h","12 h","18 h","24 h","N/A"], rng) },
      { label: "Keep Cold",        value: pick(["12 h","24 h","36 h","48 h","N/A"], rng) },
      { label: "Lid Type",         value: pick(["Screw cap","Flip lid","Straw lid","Push-button lid","Wide mouth"], rng) },
      { label: "Dishwasher Safe",  value: pick(["Yes","No – hand wash only"], rng) },
    ];
  }
}

// ── Student-centric product descriptions ─────────────────────────────────────
const DESCRIPTIONS: Record<Category, string[]> = {
  Writing: [
    "Engineered for marathon note-taking sessions — the smooth, quick-drying ink means your hand never smudges a line even during the fastest lecture capture. Ergonomic grip reduces fatigue so you can write comfortably for hours.",
    "A study-session staple trusted by students worldwide. The fine tip lays down crisp, precise lines perfect for annotating textbooks, diagramming, and creating revision notes that are easy to re-read.",
    "Designed for thinkers who demand reliability. Whether you're sketching mind-maps, writing essays, or coding on paper, this instrument delivers consistent, elegant results every single time.",
    "The go-to choice for exam halls and libraries. Fast-drying pigment ink resists water and highlighter bleed, so colour-coding your study notes stays sharp and legible right up to exam day.",
  ],
  Paper: [
    "The foundation of any great study system. Acid-free paper ensures your notes won't yellow or fade over the years — perfect for archiving important revision materials, course notes, or project sketches.",
    "Creamy, fountain-pen-friendly paper that takes ink beautifully with zero bleed-through. The lay-flat binding means you can open it completely flat on a desk — ideal for two-page mind-maps and diagrams.",
    "Structured for productive students. The dotted/grid layout gives just enough guidance to keep sketches tidy and bullet-journal spreads aligned, without the constraint of rigid lines.",
    "Lightweight yet durable — ideal for carrying between lectures. The cover holds its shape in a packed bag while the perforated pages let you neatly tear out and share notes with classmates.",
  ],
  Adhesives: [
    "Indispensable in every student's toolkit. Bonds instantly on paper, card, and photos without warping or wrinkling — essential for scrapbooking, project boards, and pinning revision flashcards.",
    "The repositionable formula is a student's best friend: stick it, move it, and re-stick without leaving residue. Perfect for study walls, planning boards, and annotating without damaging library books.",
    "An eco-conscious choice for budget-savvy students. Made from renewable materials, this adhesive provides a strong bond for everyday assignments while keeping your carbon footprint low.",
    "Adds a personal creative touch to notes, planners, and project covers. The washi construction means it's gentle on paper yet holds firmly — and the colourful designs make revision actually enjoyable.",
  ],
  "Desk Accessories": [
    "Built to survive the rigours of student life. The heavy-duty mechanism handles thick stacks of assignment pages with a single press — no more double-stapling or jammed staplers mid-project.",
    "Keep your study space ruthlessly organised. A clutter-free desk is scientifically linked to better focus and higher productivity, and this accessory is designed to make tidying effortless.",
    "A precision instrument for students who care about accuracy. Whether you're drawing technical diagrams, cutting flashcards, or measuring for project work, this delivers professional results.",
    "The perfect companion for on-the-go students. Lightweight yet sturdy, it slots into any bag and keeps your stationery protected between lectures, libraries, and home study sessions.",
  ],
  Bottles: [
    "Staying hydrated is scientifically proven to boost memory retention and focus — this bottle makes it easy. The vacuum-insulated walls keep water ice-cold for 24 hours through back-to-back lectures.",
    "Designed for the student lifestyle: fits most standard bag bottle pockets, weighs next to nothing when empty, and the leak-proof lid means you can throw it in your bag without a second thought.",
    "A sustainable alternative to single-use plastic — built to last years of daily use. The wide mouth accepts ice cubes and is easy to clean thoroughly between uses, keeping your drink tasting fresh.",
    "Tested to keep hot drinks piping-hot through double lectures and cold drinks refreshingly cool even on summer campus days. BPA-free and certified food-safe for complete peace of mind.",
  ],
};

export function getDescription(category: Category, productId: number): string {
  const rng = seeded(productId + 9999);
  return pick(DESCRIPTIONS[category], rng);
}

// ── Related products (Frequently Bought Together) ─────────────────────────────
const RELATED_CAT: Record<Category, Category[]> = {
  Writing:           ["Paper", "Desk Accessories"],
  Paper:             ["Writing", "Adhesives"],
  Adhesives:         ["Paper", "Desk Accessories"],
  "Desk Accessories":["Writing", "Paper"],
  Bottles:           ["Desk Accessories", "Paper"],
};

export function getRelatedProducts(product: Product, allProducts: Product[]): Product[] {
  const cats = RELATED_CAT[product.category];
  const pool = allProducts.filter(
    (p) => p.id !== product.id && cats.includes(p.category)
  );
  // deterministic shuffle based on product id
  const rng = seeded(product.id + 42);
  const shuffled = [...pool].sort(() => rng() - 0.5);
  return shuffled.slice(0, 3);
}
