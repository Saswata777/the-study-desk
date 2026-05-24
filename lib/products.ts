export type Category =
  | "Writing"
  | "Paper"
  | "Adhesives"
  | "Desk Accessories"
  | "Bottles";

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  rating: number;
  imageUrl: string;
}

// Unsplash-style placeholder images keyed by category
const IMG: Record<Category, string[]> = {
  Writing: [
    "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&q=80",
    "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&q=80",
    "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&q=80",
    "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80",
    "https://images.unsplash.com/photo-1596496050827-8299e0220de1?w=400&q=80",
  ],
  Paper: [
    "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400&q=80",
    "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&q=80",
    "https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&q=80",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
  ],
  Adhesives: [
    "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&q=80",
    "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&q=80",
    "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=400&q=80",
    "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=400&q=80",
    "https://images.unsplash.com/photo-1596496050827-8299e0220de1?w=400&q=80",
  ],
  "Desk Accessories": [
    "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80",
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80",
    "https://images.unsplash.com/photo-1541971875076-8f970d573be6?w=400&q=80",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&q=80",
  ],
  Bottles: [
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80",
    "https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400&q=80",
    "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&q=80",
    "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=400&q=80",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
  ],
};

const pick = (arr: string[], idx: number) => arr[idx % arr.length];
const r = (min: number, max: number) =>
  Math.round((Math.random() * (max - min) + min) * 100) / 100;
const rating = () => Math.round((3.5 + Math.random() * 1.5) * 10) / 10;

export const PRODUCTS: Product[] = [
  // ── Writing (30) ────────────────────────────────────────────────────────────
  { id: 1,  name: "Pilot G2 Gel Pen – Black (12-Pack)",       category: "Writing", price: 12.99, rating: rating(), imageUrl: pick(IMG.Writing, 0) },
  { id: 2,  name: "Uni-ball Signo UM-151 – Blue Ink",         category: "Writing", price:  3.49, rating: rating(), imageUrl: pick(IMG.Writing, 1) },
  { id: 3,  name: "Staedtler Mars Lumograph Pencil Set 12B",  category: "Writing", price:  9.99, rating: rating(), imageUrl: pick(IMG.Writing, 2) },
  { id: 4,  name: "Faber-Castell 9000 Pencils (Box of 12)",   category: "Writing", price:  8.49, rating: rating(), imageUrl: pick(IMG.Writing, 3) },
  { id: 5,  name: "Sakura Pigma Micron Fineliner Set",        category: "Writing", price: 14.99, rating: rating(), imageUrl: pick(IMG.Writing, 4) },
  { id: 6,  name: "Zebra Sarasa Clip 0.5 mm – 10 Colours",   category: "Writing", price: 11.99, rating: rating(), imageUrl: pick(IMG.Writing, 0) },
  { id: 7,  name: "Pentel EnerGel BL77 – Violet Ink",        category: "Writing", price:  4.29, rating: rating(), imageUrl: pick(IMG.Writing, 1) },
  { id: 8,  name: "Caran d'Ache 849 Ballpoint – Silver",     category: "Writing", price: 24.99, rating: rating(), imageUrl: pick(IMG.Writing, 2) },
  { id: 9,  name: "Rotring 800 Mechanical Pencil 0.5 mm",    category: "Writing", price: 49.99, rating: rating(), imageUrl: pick(IMG.Writing, 3) },
  { id: 10, name: "Tombow Dual Brush Pens (10 Earth Tones)", category: "Writing", price: 18.99, rating: rating(), imageUrl: pick(IMG.Writing, 4) },
  { id: 11, name: "Muji 0.38 mm Gel Ink Pen – Set of 5",    category: "Writing", price:  6.99, rating: rating(), imageUrl: pick(IMG.Writing, 0) },
  { id: 12, name: "BIC Cristal Ballpoint Pens (50-Pack)",    category: "Writing", price:  9.49, rating: rating(), imageUrl: pick(IMG.Writing, 1) },
  { id: 13, name: "Pentel GraphGear 1000 – 0.7 mm",         category: "Writing", price: 19.99, rating: rating(), imageUrl: pick(IMG.Writing, 2) },
  { id: 14, name: "Posca PC-5M Paint Markers (8 Colours)",  category: "Writing", price: 22.50, rating: rating(), imageUrl: pick(IMG.Writing, 3) },
  { id: 15, name: "Lamy Safari Fountain Pen – Charcoal",    category: "Writing", price: 29.99, rating: rating(), imageUrl: pick(IMG.Writing, 4) },
  { id: 16, name: "Staedtler Triplus Fineliner (20 Colours)",category: "Writing", price: 16.99, rating: rating(), imageUrl: pick(IMG.Writing, 0) },
  { id: 17, name: "Koh-I-Noor Hardmuth Pencil 2B",          category: "Writing", price:  2.49, rating: rating(), imageUrl: pick(IMG.Writing, 1) },
  { id: 18, name: "Pentel Brush Sign Pen – Forest Green",   category: "Writing", price:  3.99, rating: rating(), imageUrl: pick(IMG.Writing, 2) },
  { id: 19, name: "Mitsubishi Uni Kuru Toga 0.5 mm",        category: "Writing", price: 12.99, rating: rating(), imageUrl: pick(IMG.Writing, 3) },
  { id: 20, name: "Parker Jotter Ballpoint – Steel Blue",   category: "Writing", price: 17.99, rating: rating(), imageUrl: pick(IMG.Writing, 4) },
  { id: 21, name: "Zebra Mackee Permanent Marker – Black",  category: "Writing", price:  3.29, rating: rating(), imageUrl: pick(IMG.Writing, 0) },
  { id: 22, name: "Molotow Pump Marker 2 mm – Signal White",category: "Writing", price:  5.99, rating: rating(), imageUrl: pick(IMG.Writing, 1) },
  { id: 23, name: "Artline 200 Fineliner 0.4 mm",           category: "Writing", price:  2.99, rating: rating(), imageUrl: pick(IMG.Writing, 2) },
  { id: 24, name: "Faber-Castell Polychromos Pencils 36",   category: "Writing", price: 64.99, rating: rating(), imageUrl: pick(IMG.Writing, 3) },
  { id: 25, name: "Ohto Tasche Ballpoint – Matte Black",    category: "Writing", price: 13.99, rating: rating(), imageUrl: pick(IMG.Writing, 4) },
  { id: 26, name: "Stabilo Point 88 (20 Colours)",          category: "Writing", price: 14.49, rating: rating(), imageUrl: pick(IMG.Writing, 0) },
  { id: 27, name: "Derwent Graphik Line Maker 0.3 mm",      category: "Writing", price:  4.79, rating: rating(), imageUrl: pick(IMG.Writing, 1) },
  { id: 28, name: "Prismacolor Premier Col. Pencils 48",    category: "Writing", price: 54.99, rating: rating(), imageUrl: pick(IMG.Writing, 2) },
  { id: 29, name: "Platinum Preppy Fountain Pen 03",        category: "Writing", price:  8.99, rating: rating(), imageUrl: pick(IMG.Writing, 3) },
  { id: 30, name: "Staedtler Ergosoft Coloured Pencils 24", category: "Writing", price: 12.79, rating: rating(), imageUrl: pick(IMG.Writing, 4) },

  // ── Paper (25) ───────────────────────────────────────────────────────────────
  { id: 31, name: "Leuchtturm1917 A5 Dotted Notebook – Navy",  category: "Paper", price: 24.99, rating: rating(), imageUrl: pick(IMG.Paper, 0) },
  { id: 32, name: "Moleskine Classic Hard-Cover Ruled A5",     category: "Paper", price: 22.99, rating: rating(), imageUrl: pick(IMG.Paper, 1) },
  { id: 33, name: "Rhodia Web Notebook A5 – Black",            category: "Paper", price: 18.99, rating: rating(), imageUrl: pick(IMG.Paper, 2) },
  { id: 34, name: "Midori MD Notebook A5 Grid",                category: "Paper", price: 20.99, rating: rating(), imageUrl: pick(IMG.Paper, 3) },
  { id: 35, name: "Clairefontaine Triomphe Notepad A4",        category: "Paper", price:  9.49, rating: rating(), imageUrl: pick(IMG.Paper, 4) },
  { id: 36, name: "Muji Recycled Paper Notebook B5",           category: "Paper", price:  6.99, rating: rating(), imageUrl: pick(IMG.Paper, 0) },
  { id: 37, name: "Daler-Rowney Aquafine Sketch Pad A4",       category: "Paper", price: 11.99, rating: rating(), imageUrl: pick(IMG.Paper, 1) },
  { id: 38, name: "Oxford Campus Notebook A4+ 5 Colours",      category: "Paper", price:  7.49, rating: rating(), imageUrl: pick(IMG.Paper, 2) },
  { id: 39, name: "Staples Spiral Notebook 200 Pages",         category: "Paper", price:  4.99, rating: rating(), imageUrl: pick(IMG.Paper, 3) },
  { id: 40, name: "Post-it Super Sticky Notes 4x4\" 90 Sheets",category: "Paper", price:  8.99, rating: rating(), imageUrl: pick(IMG.Paper, 4) },
  { id: 41, name: "Canson 180° Sketchbook A5",                 category: "Paper", price: 17.49, rating: rating(), imageUrl: pick(IMG.Paper, 0) },
  { id: 42, name: "Pukka Pad Jotta A4 – Wirebound",            category: "Paper", price:  5.49, rating: rating(), imageUrl: pick(IMG.Paper, 1) },
  { id: 43, name: "Life Noble Notebook A5 – Lined",            category: "Paper", price: 16.99, rating: rating(), imageUrl: pick(IMG.Paper, 2) },
  { id: 44, name: "Hammermill Copy-Plus 80 gsm Ream",          category: "Paper", price:  9.99, rating: rating(), imageUrl: pick(IMG.Paper, 3) },
  { id: 45, name: "Kokuyo Field Notebook B6 – Grid",           category: "Paper", price:  7.99, rating: rating(), imageUrl: pick(IMG.Paper, 4) },
  { id: 46, name: "Exacompta Index Cards 100x150 mm",          category: "Paper", price:  3.49, rating: rating(), imageUrl: pick(IMG.Paper, 0) },
  { id: 47, name: "Miquelrius Emotion Notebook A6",            category: "Paper", price: 13.99, rating: rating(), imageUrl: pick(IMG.Paper, 1) },
  { id: 48, name: "Traveler's Notebook Regular – Camel",       category: "Paper", price: 44.99, rating: rating(), imageUrl: pick(IMG.Paper, 2) },
  { id: 49, name: "Leuchtturm1917 A4 Ruled Hardcover – Sand",  category: "Paper", price: 27.99, rating: rating(), imageUrl: pick(IMG.Paper, 3) },
  { id: 50, name: "Nava Design Milano Diary 2025",             category: "Paper", price: 32.50, rating: rating(), imageUrl: pick(IMG.Paper, 4) },
  { id: 51, name: "Apica CD15 Notebook A6 – Cream",            category: "Paper", price: 10.49, rating: rating(), imageUrl: pick(IMG.Paper, 0) },
  { id: 52, name: "Endless Recorder Fountain-Pen Notebook",    category: "Paper", price: 19.99, rating: rating(), imageUrl: pick(IMG.Paper, 1) },
  { id: 53, name: "Stickies 100x75 mm Pastel (12 Pads)",       category: "Paper", price:  5.99, rating: rating(), imageUrl: pick(IMG.Paper, 2) },
  { id: 54, name: "Daler-Rowney Simply Hardback Sketchbook",   category: "Paper", price: 14.99, rating: rating(), imageUrl: pick(IMG.Paper, 3) },
  { id: 55, name: "Fabriano Accademia Spiral Notebook A3",     category: "Paper", price: 12.49, rating: rating(), imageUrl: pick(IMG.Paper, 4) },

  // ── Adhesives (15) ──────────────────────────────────────────────────────────
  { id: 56, name: "Scotch Magic Tape 3/4\" × 1000\" (6-Pack)",category: "Adhesives", price:  9.99, rating: rating(), imageUrl: pick(IMG.Adhesives, 0) },
  { id: 57, name: "Sellotape Original Golden Tape 24mm×50m",  category: "Adhesives", price:  3.49, rating: rating(), imageUrl: pick(IMG.Adhesives, 1) },
  { id: 58, name: "3M Repositionable Glue Stick 26 g",        category: "Adhesives", price:  4.99, rating: rating(), imageUrl: pick(IMG.Adhesives, 2) },
  { id: 59, name: "Pritt Stick 43 g (2-Pack)",                category: "Adhesives", price:  3.99, rating: rating(), imageUrl: pick(IMG.Adhesives, 3) },
  { id: 60, name: "Tesa Sticky Note Dispenser Tape 19×25 mm", category: "Adhesives", price:  6.99, rating: rating(), imageUrl: pick(IMG.Adhesives, 4) },
  { id: 61, name: "Washi Tape Set – Botanical Prints (12)",   category: "Adhesives", price:  8.49, rating: rating(), imageUrl: pick(IMG.Adhesives, 0) },
  { id: 62, name: "Scotch Adhesive Putty (2-oz)",             category: "Adhesives", price:  3.79, rating: rating(), imageUrl: pick(IMG.Adhesives, 1) },
  { id: 63, name: "Elmer's Washable School Glue 4 oz",        category: "Adhesives", price:  2.49, rating: rating(), imageUrl: pick(IMG.Adhesives, 2) },
  { id: 64, name: "Washi Tape Geometric Patterns (8 Rolls)",  category: "Adhesives", price:  6.99, rating: rating(), imageUrl: pick(IMG.Adhesives, 3) },
  { id: 65, name: "Duck Brand Premium Packing Tape 1.88\" ×60yd",category: "Adhesives", price:  5.49, rating: rating(), imageUrl: pick(IMG.Adhesives, 4) },
  { id: 66, name: "Bostik Blu Tack Original 60 g",            category: "Adhesives", price:  2.99, rating: rating(), imageUrl: pick(IMG.Adhesives, 0) },
  { id: 67, name: "Scotch Double-Sided Tape 3/4\" (3-Pack)",  category: "Adhesives", price:  7.99, rating: rating(), imageUrl: pick(IMG.Adhesives, 1) },
  { id: 68, name: "Tombow Mono Tape Runner 8.4 mm",           category: "Adhesives", price:  4.49, rating: rating(), imageUrl: pick(IMG.Adhesives, 2) },
  { id: 69, name: "Washi Tape – Minimalist Line Art (6)",     category: "Adhesives", price:  5.99, rating: rating(), imageUrl: pick(IMG.Adhesives, 3) },
  { id: 70, name: "Tesa Eco & Crystal Tape 19 mm×33 m",       category: "Adhesives", price:  3.29, rating: rating(), imageUrl: pick(IMG.Adhesives, 4) },

  // ── Desk Accessories (20) ───────────────────────────────────────────────────
  { id: 71, name: "Rapesco HD-1 Classic Heavy-Duty Stapler",  category: "Desk Accessories", price: 19.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 0) },
  { id: 72, name: "Swingline Optima 45 Electric Stapler",     category: "Desk Accessories", price: 39.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 1) },
  { id: 73, name: "Rapesco 8 mm Staples Box of 5000",         category: "Desk Accessories", price:  5.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 2) },
  { id: 74, name: "Maped Vertical Pencil Sharpener – Black",  category: "Desk Accessories", price:  4.49, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 3) },
  { id: 75, name: "Fiskars Classic Scissors 21 cm",           category: "Desk Accessories", price:  8.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 4) },
  { id: 76, name: "Staedtler Mars Plastic Eraser (5-Pack)",   category: "Desk Accessories", price:  4.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 0) },
  { id: 77, name: "Fellowes Microban Desktop Tape Dispenser", category: "Desk Accessories", price: 12.49, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 1) },
  { id: 78, name: "Poppin Pen Cup – Charcoal",                category: "Desk Accessories", price: 14.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 2) },
  { id: 79, name: "Lihit Lab Pen Case – Slim – Sage Green",   category: "Desk Accessories", price: 16.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 3) },
  { id: 80, name: "Rotring Tikky Eraser XL",                  category: "Desk Accessories", price:  3.49, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 4) },
  { id: 81, name: "Muji Acrylic Desk Organiser 5-Compartment",category: "Desk Accessories", price: 22.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 0) },
  { id: 82, name: "Kokuyo Nendo Clip Memo Stand",             category: "Desk Accessories", price: 11.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 1) },
  { id: 83, name: "Rapesco Jumbo Letter Tray – Smoke",        category: "Desk Accessories", price:  9.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 2) },
  { id: 84, name: "Avery Durable Lever Arch File A4",         category: "Desk Accessories", price:  6.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 3) },
  { id: 85, name: "Zenith 591 E Stapler – Pastel Blue",       category: "Desk Accessories", price: 15.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 4) },
  { id: 86, name: "Stanley Bostitch One-Touch Stapler B8",    category: "Desk Accessories", price: 13.49, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 0) },
  { id: 87, name: "Faber-Castell Dust-Free Eraser Jumbo",     category: "Desk Accessories", price:  2.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 1) },
  { id: 88, name: "Helix Oxford Maths Set (9 Pieces)",        category: "Desk Accessories", price:  7.49, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 2) },
  { id: 89, name: "Penco Clip Board A4 – Olive",              category: "Desk Accessories", price: 11.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 3) },
  { id: 90, name: "Supergrip Binder Clips 32 mm (12-Pack)",   category: "Desk Accessories", price:  3.99, rating: rating(), imageUrl: pick(IMG["Desk Accessories"], 4) },

  // ── Bottles (10) ────────────────────────────────────────────────────────────
  { id: 91, name: "Hydro Flask 32 oz Wide Mouth – Stone",      category: "Bottles", price: 44.95, rating: rating(), imageUrl: pick(IMG.Bottles, 0) },
  { id: 92, name: "Chilly's Series 2 500 ml – Pastel Lilac",   category: "Bottles", price: 34.99, rating: rating(), imageUrl: pick(IMG.Bottles, 1) },
  { id: 93, name: "SIGG Hot & Cold 500 ml – Swiss",            category: "Bottles", price: 29.99, rating: rating(), imageUrl: pick(IMG.Bottles, 2) },
  { id: 94, name: "Klean Kanteen Classic 18 oz – Brushed Steel",category: "Bottles", price: 27.95, rating: rating(), imageUrl: pick(IMG.Bottles, 3) },
  { id: 95, name: "Nalgene Wide Mouth 32 oz – Clear",          category: "Bottles", price: 14.99, rating: rating(), imageUrl: pick(IMG.Bottles, 4) },
  { id: 96, name: "Yeti Rambler 26 oz – Nordic Purple",        category: "Bottles", price: 39.99, rating: rating(), imageUrl: pick(IMG.Bottles, 0) },
  { id: 97, name: "Thermos Funtainer 16 oz Kids Bottle",       category: "Bottles", price: 19.99, rating: rating(), imageUrl: pick(IMG.Bottles, 1) },
  { id: 98, name: "S'well Traveller 16 oz – Calacatta Gold",   category: "Bottles", price: 42.00, rating: rating(), imageUrl: pick(IMG.Bottles, 2) },
  { id: 99, name: "Quokka Tritan 730 ml – Lily",               category: "Bottles", price: 22.99, rating: rating(), imageUrl: pick(IMG.Bottles, 3) },
  { id: 100,name: "Brita Fill&Go Vital 600 ml – Lavender",     category: "Bottles", price: 17.49, rating: rating(), imageUrl: pick(IMG.Bottles, 4) },
];

export const CATEGORIES: Category[] = [
  "Writing",
  "Paper",
  "Adhesives",
  "Desk Accessories",
  "Bottles",
];

export const MAX_PRICE = Math.ceil(
  Math.max(...PRODUCTS.map((p) => p.price))
);
