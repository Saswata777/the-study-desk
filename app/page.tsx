"use client";
import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS, CATEGORIES, Category } from "@/lib/products";
import Navbar from "@/components/Navbar";
import Sidebar, { PriceBucket, PRICE_BUCKETS } from "@/components/Sidebar";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import ExamEssentials from "@/components/ExamEssentials";
import Footer from "@/components/Footer";
import { Product } from "@/lib/products";
import {
  LayoutGrid,
  LayoutList,
  SlidersHorizontal,
  X,
  ChevronDown,
  SearchX,
  Sparkles,
  Loader2,
  Filter,
} from "lucide-react";

// ── Skeleton card ──────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-gray-100 overflow-hidden bg-white animate-pulse" aria-hidden="true">
      <div className="h-44 bg-gray-100" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-gray-100 rounded-full w-4/5" />
        <div className="h-3 bg-gray-100 rounded-full w-3/5" />
        <div className="flex justify-between items-center pt-1">
          <div className="h-5 bg-gray-100 rounded-full w-1/3" />
          <div className="h-8 w-20 bg-gray-100 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// ── Sort helpers ─────────────────────────────────────────────────────────────
type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const SORT_LABELS: Record<SortOption, string> = {
  featured:     "Featured",
  "price-asc":  "Price: Low → High",
  "price-desc": "Price: High → Low",
  rating:       "Top Rated",
};

// ── Suggestions shown in the empty state ─────────────────────────────────────
const SEARCH_SUGGESTIONS = ["Pens", "Notebooks", "Pencils", "Staplers", "Water Bottles"];

// ─────────────────────────────────────────────────────────────────────────────
export default function Home() {
  // Modal state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter state
  const [searchQuery, setSearchQuery]           = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
  const [priceBucket, setPriceBucket]           = useState<PriceBucket>(PRICE_BUCKETS[0]);
  const [minRating, setMinRating]               = useState(0);
  const [sortBy, setSortBy]                     = useState<SortOption>("featured");
  const [gridCols, setGridCols]                 = useState<3 | 4>(3);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isFiltering, setIsFiltering]           = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  // mounted=false during SSR so the product grid is never sent to the client
  // via server HTML — this avoids all Framer Motion PopChild/PopChildMeasure
  // SSR/client mismatches (getBoundingClientRect is client-only).
  const [mounted, setMounted]                   = useState(false);

  useEffect(() => setMounted(true), []);

  // Skip the first render — only show skeleton on *subsequent* filter changes.
  // This prevents the isFiltering=true flash during SSR hydration.
  const firstFilterRender = useRef(true);
  useEffect(() => {
    if (firstFilterRender.current) {
      firstFilterRender.current = false;
      return;
    }
    setIsFiltering(true);
    const t = setTimeout(() => setIsFiltering(false), 700);
    return () => clearTimeout(t);
  }, [selectedCategory, priceBucket, minRating]);

  // Close sort dropdown on outside click
  const sortRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node))
        setSortDropdownOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Reset all filters ──────────────────────────────────────────────────────
  const resetFilters = useCallback(() => {
    setSelectedCategory("All");
    setPriceBucket(PRICE_BUCKETS[0]);
    setMinRating(0);
    setSortBy("featured");
  }, []);

  const resetAll = useCallback(() => {
    setSearchQuery("");
    resetFilters();
  }, [resetFilters]);

  // ── Filtering + sorting ────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q))
        return false;
      if (selectedCategory !== "All" && p.category !== selectedCategory)
        return false;
      if (p.price < priceBucket.min || p.price > priceBucket.max)
        return false;
      if (p.rating < minRating)
        return false;
      return true;
    });

    switch (sortBy) {
      case "price-asc":  list = [...list].sort((a, b) => a.price - b.price); break;
      case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
      case "rating":     list = [...list].sort((a, b) => b.rating - a.rating); break;
    }
    return list;
  }, [searchQuery, selectedCategory, priceBucket, minRating, sortBy]);

  // ── Derived UI helpers ─────────────────────────────────────────────────────
  const hasFilters =
    selectedCategory !== "All" ||
    priceBucket.label !== "All prices" ||
    minRating > 0 ||
    searchQuery.trim() !== "";

  const gridClass =
    gridCols === 3
      ? "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  // ── Common sidebar props ───────────────────────────────────────────────────
  const sidebarProps = {
    selectedCategory,
    setSelectedCategory,
    priceBucket,
    setPriceBucket,
    minRating,
    setMinRating,
    totalVisible: filtered.length,
    totalAll: PRODUCTS.length,
    onReset: resetFilters,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFD]">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* ── Hero banner ──────────────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white">
        <div className="max-w-screen-xl mx-auto px-4 lg:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest mb-1">
              Spring Collection 2025
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Stationery that sparks{" "}
              <span className="text-[#FACC15]">creativity</span>
            </h1>
            <p className="text-blue-200 text-sm mt-2">
              100+ carefully curated products for your desk, studio, and study space.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === selectedCategory ? "All" : cat)}
                className={`hidden sm:block px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  selectedCategory === cat
                    ? "bg-[#FACC15] text-[#333333] border-[#FACC15] scale-105"
                    : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Exam Season Essentials ────────────────────────────────────────── */}
      <ExamEssentials />

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 lg:px-6 py-8">

        {/* ── Mobile floating FAB ──────────────────────────────────────────── */}
        <div
          className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
          aria-label="Open filters"
        >
          <motion.button
            onClick={() => setMobileSidebarOpen(true)}
            whileTap={{ scale: 0.94 }}
            whileHover={{ scale: 1.04 }}
            className="flex items-center gap-2.5 pl-4 pr-5 py-3.5 bg-[#333333] text-white rounded-full shadow-2xl text-sm font-bold"
            aria-expanded={mobileSidebarOpen}
          >
            <Filter size={15} aria-hidden="true" />
            Filter & Sort
            {hasFilters && (
              <span className="w-5 h-5 rounded-full bg-[#FACC15] text-[#333333] text-[10px] font-extrabold flex items-center justify-center" aria-label="Filters active">
                {[selectedCategory !== "All", priceBucket.label !== "All prices", minRating > 0].filter(Boolean).length || "!"}
              </span>
            )}
          </motion.button>
        </div>

        <div className="flex gap-8">

          {/* ── Desktop Sidebar ─────────────────────────────────────────── */}
          <div className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-24 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <Sidebar {...sidebarProps} />
            </div>
          </div>

          {/* ── Mobile Sidebar Drawer ───────────────────────────────────── */}
          <AnimatePresence>
            {mobileSidebarOpen && (
              <>
                <motion.div
                  key="overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
                  onClick={() => setMobileSidebarOpen(false)}
                />
                <motion.div
                  key="drawer"
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="lg:hidden fixed top-0 left-0 h-full w-80 max-w-[90vw] bg-[#FDFDFD] z-50 overflow-y-auto shadow-2xl"
                >
                  <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                    <span className="font-bold text-[#333333]">Filters</span>
                    <button
                      onClick={() => setMobileSidebarOpen(false)}
                      className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="p-5">
                    <Sidebar
                      {...sidebarProps}
                      setSelectedCategory={(c) => {
                        setSelectedCategory(c);
                        setMobileSidebarOpen(false);
                      }}
                    />
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* ── Product grid area ──────────────────────────────────────── */}
          <div className="flex-1 min-w-0">

            {/* ── Toolbar ────────────────────────────────────────────── */}
            <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">

              {/* Results summary + active-filter tags */}
              <div className="flex items-center flex-wrap gap-2">
                <p className="text-sm text-gray-500">
                  <motion.span
                    key={filtered.length}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className="font-bold text-[#333333] text-base inline-block"
                  >
                    {filtered.length}
                  </motion.span>{" "}
                  <span className="hidden sm:inline">
                    {filtered.length === 1 ? "result" : "results"}
                  </span>
                </p>
                {/* Active filter summary tags */}
                {searchQuery.trim() && (
                  <span className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                    &quot;{searchQuery.trim()}&quot;
                    <button onClick={() => setSearchQuery("")} className="hover:text-red-500 transition-colors">
                      <X size={11} />
                    </button>
                  </span>
                )}
                {selectedCategory !== "All" && (
                  <span className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-[#EFF6FF] text-[#2563EB] rounded-full text-xs font-medium">
                    {selectedCategory}
                  </span>
                )}
                {priceBucket.label !== "All prices" && (
                  <span className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                    {priceBucket.label}
                  </span>
                )}
                {hasFilters && (
                  <button
                    onClick={resetAll}
                    className="hidden lg:flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X size={11} /> Reset
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                {/* Sort dropdown */}
                <div className="relative" ref={sortRef}>
                  <button
                    onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                    className="flex items-center gap-2 px-3.5 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 hover:border-gray-300 transition-colors bg-white"
                  >
                    {SORT_LABELS[sortBy]}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${sortDropdownOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {sortDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden z-20"
                      >
                        {(Object.keys(SORT_LABELS) as SortOption[]).map((opt) => (
                          <button
                            key={opt}
                            onClick={() => { setSortBy(opt); setSortDropdownOpen(false); }}
                            className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                              sortBy === opt
                                ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                                : "text-gray-700 hover:bg-gray-50"
                            }`}
                          >
                            {SORT_LABELS[opt]}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Grid view toggles */}
                <div className="hidden md:flex items-center gap-0.5 border border-gray-200 rounded-xl p-1 bg-white">
                  <button
                    onClick={() => setGridCols(3)}
                    title="3-column grid"
                    className={`p-1.5 rounded-lg transition-colors ${
                      gridCols === 3 ? "bg-[#2563EB] text-white" : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    <LayoutGrid size={14} />
                  </button>
                  <button
                    onClick={() => setGridCols(4)}
                    title="4-column grid"
                    className={`p-1.5 rounded-lg transition-colors ${
                      gridCols === 4 ? "bg-[#2563EB] text-white" : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    <LayoutList size={14} />
                  </button>
                </div>
              </div>
            </div>

              {/* ── SSR skeleton: shown on server + during first client paint ── */}
              {!mounted ? (
                <div
                  className={`grid ${gridClass} gap-4 sm:gap-5`}
                  aria-label="Loading products"
                  aria-busy="true"
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))}
                </div>
              ) : (
                // After mount: full animated grid with client-only Framer Motion
                <AnimatePresence mode="wait">
                  {filtered.length === 0 ? (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col items-center justify-center py-24 gap-5 text-center"
                    >
                      <div className="w-20 h-20 rounded-2xl bg-gray-50 flex items-center justify-center">
                        <SearchX size={36} className="text-gray-300" />
                      </div>
                      <div>
                        <p className="font-bold text-xl text-[#333333] mb-1">
                          No stationery found
                        </p>
                        {searchQuery.trim() ? (
                          <p className="text-sm text-gray-400 max-w-xs">
                            We couldn&apos;t find anything for{" "}
                            <span className="font-semibold text-gray-600">
                              &quot;{searchQuery}&quot;
                            </span>
                            .<br />
                            Try searching for{" "}
                            <span className="font-semibold text-[#2563EB]">Pens</span>,{" "}
                            <span className="font-semibold text-[#2563EB]">Notebooks</span>, or{" "}
                            <span className="font-semibold text-[#2563EB]">Staplers</span> instead.
                          </p>
                        ) : (
                          <p className="text-sm text-gray-400 max-w-xs">
                            No products match your current filters. Try adjusting the category or price range.
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 justify-center">
                        {SEARCH_SUGGESTIONS.map((s) => (
                          <button
                            key={s}
                            onClick={() => { resetFilters(); setSearchQuery(s); }}
                            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] rounded-full text-xs font-semibold transition-colors"
                          >
                            <Sparkles size={11} />
                            {s}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={resetAll}
                        className="mt-1 px-5 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-semibold hover:bg-[#1D4ED8] transition-colors"
                      >
                        Clear All Filters
                      </button>
                    </motion.div>
                  ) : isFiltering ? (
                    <motion.div
                      key="skeleton"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className={`grid ${gridClass} gap-5`}
                      aria-label="Loading products"
                      aria-busy="true"
                    >
                      {Array.from({ length: 8 }).map((_, i) => (
                        <SkeletonCard key={i} />
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="grid"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className={`grid ${gridClass} gap-4 sm:gap-5`}
                      role="list"
                      aria-label={`${filtered.length} products`}
                    >
                      {/* No AnimatePresence here — PopChild inside it calls
                          getBoundingClientRect() and causes SSR/client mismatches.
                          Card entry animations are handled inside ProductCard itself. */}
                      {filtered.map((product, idx) => (
                        <div key={product.id} role="listitem">
                          <ProductCard
                            product={product}
                            priority={idx < 4}
                            index={idx}
                            onOpenModal={setSelectedProduct}
                          />
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
          </div>
        </div>
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <Footer />
    </div>
  );
}
