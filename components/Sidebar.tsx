"use client";
import React from "react";
import { SlidersHorizontal, X, Tag } from "lucide-react";
import { CATEGORIES, Category } from "@/lib/products";

// ── Price bucket definition ───────────────────────────────────────────────────
export interface PriceBucket {
  label: string;
  min: number;
  max: number;
}

export const PRICE_BUCKETS: PriceBucket[] = [
  { label: "All prices",  min: 0,   max: Infinity },
  { label: "Under ₹25",  min: 0,   max: 25 },
  { label: "₹25 – ₹50",  min: 25,  max: 50 },
  { label: "Above ₹50",  min: 50,  max: Infinity },
];

// ── Prop types ────────────────────────────────────────────────────────────────
interface SidebarProps {
  selectedCategory: Category | "All";
  setSelectedCategory: (c: Category | "All") => void;
  priceBucket: PriceBucket;
  setPriceBucket: (b: PriceBucket) => void;
  minRating: number;
  setMinRating: (r: number) => void;
  totalVisible: number;
  totalAll: number;
  onReset: () => void;
}

// Category metadata: icons & product counts (approximate)
const CATEGORY_ICONS: Record<Category | "All", string> = {
  All:               "🗂️",
  Writing:           "✏️",
  Paper:             "📓",
  Adhesives:         "🗃️",
  "Desk Accessories":"🖇️",
  Bottles:           "💧",
};

const RATING_OPTIONS = [4.5, 4, 3.5, 3] as const;

export default function Sidebar({
  selectedCategory,
  setSelectedCategory,
  priceBucket,
  setPriceBucket,
  minRating,
  setMinRating,
  totalVisible,
  totalAll,
  onReset,
}: SidebarProps) {
  // Guard against stale HMR state
  const safeBucket: PriceBucket =
    priceBucket && typeof priceBucket === "object" && "label" in priceBucket
      ? priceBucket
      : PRICE_BUCKETS[0];

  const hasActiveFilters =
    selectedCategory !== "All" ||
    safeBucket.label !== "All prices" ||
    minRating > 0;


  return (
    <aside className="w-full select-none">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-[#2563EB]" />
          <h2 className="font-bold text-[#333333] text-sm uppercase tracking-wide">
            Filters
          </h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-[11px] font-semibold text-red-400 hover:text-red-600 transition-colors"
          >
            <X size={11} />
            Clear All
          </button>
        )}
      </div>

      {/* ── Active filter chips ──────────────────────────────────────────── */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {selectedCategory !== "All" && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[11px] font-semibold border border-blue-100">
              <Tag size={10} />
              {selectedCategory}
              <button onClick={() => setSelectedCategory("All")} className="ml-0.5 hover:text-blue-900 transition-colors">
                <X size={10} />
              </button>
            </span>
          )}
          {safeBucket.label !== "All prices" && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[11px] font-semibold border border-amber-100">
              {safeBucket.label}
              <button onClick={() => setPriceBucket(PRICE_BUCKETS[0])} className="ml-0.5 hover:text-amber-900 transition-colors">
                <X size={10} />
              </button>
            </span>
          )}
          {minRating > 0 && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-50 text-yellow-700 text-[11px] font-semibold border border-yellow-100">
              ★ {minRating}+
              <button onClick={() => setMinRating(0)} className="ml-0.5 hover:text-yellow-900 transition-colors">
                <X size={10} />
              </button>
            </span>
          )}
        </div>
      )}

      {/* ── Result count pill ───────────────────────────────────────────── */}
      <div className="mb-5 p-3 bg-gradient-to-r from-[#EFF6FF] to-blue-50 rounded-xl border border-blue-100">
        <p className="text-xs text-[#2563EB] font-medium">
          Showing{" "}
          <span className="font-extrabold text-sm">{totalVisible}</span>
          {" "}of{" "}
          <span className="font-bold">{totalAll}</span>
          {" "}products
        </p>
        {/* Progress bar */}
        <div className="mt-2 h-1.5 bg-blue-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#2563EB] rounded-full transition-all duration-500"
            style={{ width: `${(totalVisible / totalAll) * 100}%` }}
          />
        </div>
      </div>

      {/* ── Category ────────────────────────────────────────────────────── */}
      <div className="mb-6">
        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">
          Category
        </h3>
        <div className="space-y-0.5">
          {(["All", ...CATEGORIES] as (Category | "All")[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-150 flex items-center gap-2.5 ${
                selectedCategory === cat
                  ? "bg-[#2563EB] text-white font-semibold shadow-md shadow-blue-200"
                  : "text-gray-600 hover:bg-gray-50 hover:text-[#333333]"
              }`}
            >
              <span className="text-base leading-none">
                {CATEGORY_ICONS[cat]}
              </span>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Price Range (radio buckets) ──────────────────────────────────── */}
      <div className="mb-6">
        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">
          Price Range
        </h3>
        <div className="space-y-0.5">
          {PRICE_BUCKETS.map((bucket) => {
            const active = safeBucket.label === bucket.label;
            return (
              <button
                key={bucket.label}
                onClick={() => setPriceBucket(bucket)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-150 flex items-center justify-between ${
                  active
                    ? "bg-[#2563EB] text-white font-semibold shadow-md shadow-blue-200"
                    : "text-gray-600 hover:bg-gray-50 hover:text-[#333333]"
                }`}
              >
                {bucket.label}
                {active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Min Rating ──────────────────────────────────────────────────── */}
      <div>
        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">
          Min. Rating
        </h3>
        <div className="space-y-0.5">
          <button
            onClick={() => setMinRating(0)}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all ${
              minRating === 0
                ? "bg-[#2563EB] text-white font-semibold shadow-md shadow-blue-200"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            All ratings
          </button>
          {RATING_OPTIONS.map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 ${
                minRating === r
                  ? "bg-[#2563EB] text-white font-semibold shadow-md shadow-blue-200"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className={`text-sm tracking-tight ${minRating === r ? "text-yellow-300" : "text-yellow-400"}`}>
                {"★".repeat(Math.floor(r))}
                {r % 1 !== 0 && "½"}
              </span>
              <span>{r}+</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
