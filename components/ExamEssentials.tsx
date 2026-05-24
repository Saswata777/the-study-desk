"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Zap, BookOpen, Pencil, Layers } from "lucide-react";
import { PRODUCTS, Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

const RS = "\u20B9";

// ── Bundle definitions ────────────────────────────────────────────────────────
interface Bundle {
  id: string;
  name: string;
  tagline: string;
  emoji: string;
  productIds: number[];
  discountPct: number;
  icon: React.ReactNode;
  accentColor: string;
  accentText: string;
}

const BUNDLES: Bundle[] = [
  {
    id: "exam-kit",
    name: "The Exam Kit",
    tagline: "Everything you need on exam day",
    emoji: "✍️",
    productIds: [2, 3, 31],        // Uni-ball Signo, Staedtler Lumograph, Leuchtturm A5
    discountPct: 12,
    icon: <Pencil size={14} />,
    accentColor: "from-violet-500 to-[#2563EB]",
    accentText: "text-violet-600",
  },
  {
    id: "note-taker",
    name: "The Note-Taker",
    tagline: "Fast, clean, smudge-free notes",
    emoji: "📒",
    productIds: [11, 32, 40],       // Muji Gel, Moleskine Classic, Post-it
    discountPct: 10,
    icon: <BookOpen size={14} />,
    accentColor: "from-[#2563EB] to-cyan-500",
    accentText: "text-blue-600",
  },
  {
    id: "desk-setup",
    name: "The Desk Setup",
    tagline: "Organise your study space instantly",
    emoji: "🖥️",
    productIds: [81, 78, 66],       // Muji Organiser, Poppin Pen Cup, Blu Tack
    discountPct: 8,
    icon: <Layers size={14} />,
    accentColor: "from-amber-500 to-orange-500",
    accentText: "text-amber-600",
  },
  {
    id: "study-starter",
    name: "The Study Starter",
    tagline: "Best value for new students",
    emoji: "🎒",
    productIds: [12, 38, 56],       // BIC 50-pack, Oxford Campus, Scotch Tape
    discountPct: 15,
    icon: <ShoppingBag size={14} />,
    accentColor: "from-green-500 to-emerald-500",
    accentText: "text-green-600",
  },
  {
    id: "artist-pack",
    name: "The Artist's Pack",
    tagline: "Express your creativity on paper",
    emoji: "🎨",
    productIds: [10, 41, 61],       // Tombow Dual Brush, Canson Sketchbook, Washi Tape
    discountPct: 10,
    icon: <Zap size={14} />,
    accentColor: "from-pink-500 to-violet-500",
    accentText: "text-pink-600",
  },
];

// ── Bundle Card ───────────────────────────────────────────────────────────────
function BundleCard({ bundle }: { bundle: Bundle }) {
  const { addToCart, items } = useCart();
  const { showToast }        = useToast();

  const products: Product[] = bundle.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  const originalTotal = products.reduce((s, p) => s + p.price, 0);
  const discountedTotal = originalTotal * (1 - bundle.discountPct / 100);

  function handleAddBundle() {
    products.forEach((p) => {
      addToCart(p);
      const qty = (items.find((i) => i.id === p.id)?.quantity ?? 0) + 1;
      showToast(p, qty);
    });
  }

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.10)" }}
      transition={{ duration: 0.22 }}
      className="shrink-0 w-72 bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col snap-start"
    >
      {/* Gradient header */}
      <div className={`bg-gradient-to-br ${bundle.accentColor} p-4 pb-5 relative overflow-hidden`}>
        <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/10"/>
        <div className="absolute -bottom-6 -left-2 w-24 h-24 rounded-full bg-white/5"/>
        <div className="flex items-start justify-between relative z-10">
          <div>
            <span className="text-xs font-bold text-white/70 uppercase tracking-widest">Bundle Deal</span>
            <h3 className="text-base font-extrabold text-white mt-0.5 flex items-center gap-1.5">
              {bundle.emoji} {bundle.name}
            </h3>
            <p className="text-xs text-white/70 mt-0.5">{bundle.tagline}</p>
          </div>
          <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-xl text-xs font-bold text-white whitespace-nowrap">
            {bundle.discountPct}% off
          </span>
        </div>

        {/* Product image stack */}
        <div className="flex items-center mt-3 relative z-10">
          {products.slice(0, 3).map((p, i) => (
            <div
              key={p.id}
              className="relative w-10 h-10 rounded-xl overflow-hidden border-2 border-white shadow-sm"
              style={{ marginLeft: i > 0 ? -10 : 0, zIndex: 3 - i }}
            >
              <Image
                src={p.imageUrl}
                alt={p.name}
                fill
                className="object-cover"
                sizes="40px"
                loading="lazy"
              />
            </div>
          ))}
          <span className="ml-3 text-xs text-white/80 font-medium">
            {products.length} items
          </span>
        </div>
      </div>

      {/* Product list + CTA */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <ul className="space-y-1.5 flex-1">
          {products.map((p) => (
            <li key={p.id} className="flex items-center justify-between text-xs">
              <span className="text-gray-600 truncate max-w-[160px]">{p.name}</span>
              <span className="text-gray-400 shrink-0 ml-2">{RS}{p.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>

        <div className="pt-2 border-t border-gray-100">
          <div className="flex items-baseline justify-between mb-2.5">
            <div>
              <span className="text-xs text-gray-400 line-through mr-1.5">{RS}{originalTotal.toFixed(2)}</span>
              <span className="text-lg font-extrabold text-[#2563EB]">{RS}{discountedTotal.toFixed(2)}</span>
            </div>
            <span className={`text-[11px] font-bold ${bundle.accentText}`}>
              Save {RS}{(originalTotal - discountedTotal).toFixed(2)}
            </span>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAddBundle}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#333333] hover:bg-[#2563EB] text-white text-xs font-bold rounded-xl transition-colors duration-200"
          >
            <ShoppingBag size={13} />
            Add Bundle to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Exam Essentials Section ───────────────────────────────────────────────────
export default function ExamEssentials() {
  return (
    <section aria-labelledby="exam-essentials-title" className="max-w-screen-xl mx-auto w-full px-4 lg:px-6 py-8">
      {/* Header */}
      <div className="flex items-end justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">🎓</span>
            <h2
              id="exam-essentials-title"
              className="text-xl font-extrabold text-[#333333]"
            >
              Exam Season Essentials
            </h2>
            <span className="px-2.5 py-0.5 bg-[#FACC15] text-[#333333] text-[10px] font-bold rounded-full uppercase tracking-wide">
              Hot Picks
            </span>
          </div>
          <p className="text-sm text-gray-400">
            Curated bundles — buy together and save up to 15%
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400">
          <span>Scroll</span>
          <span className="text-[#2563EB]">→</span>
        </div>
      </div>

      {/* Horizontal scroll */}
      <div
        className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        role="list"
        aria-label="Exam season product bundles"
      >
        {BUNDLES.map((bundle) => (
          <div key={bundle.id} role="listitem">
            <BundleCard bundle={bundle} />
          </div>
        ))}
        {/* End spacer */}
        <div className="shrink-0 w-4" aria-hidden="true" />
      </div>
    </section>
  );
}
