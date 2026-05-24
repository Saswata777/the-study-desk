"use client";
import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Star,
  ShoppingCart,
  Check,
  ChevronLeft,
  Package,
  Zap,
  Info,
  ArrowRight,
  Minus,
  Plus,
} from "lucide-react";
import { Product } from "@/lib/products";
import { PRODUCTS } from "@/lib/products";
import {
  getBadge,
  getSpecs,
  getDescription,
  getRelatedProducts,
  BULK_TIERS,
  getActiveTier,
  getEffectiveUnitPrice,
} from "@/lib/productMeta";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

const RS = "\u20B9";

interface Props {
  product: Product | null;
  onClose: () => void;
  onSelectProduct: (p: Product) => void;
}

type Tab = "description" | "specs";

export default function ProductModal({ product, onClose, onSelectProduct }: Props) {
  const { addBulkToCart, items } = useCart();
  const { showToast } = useToast();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("description");

  // Reset qty & tab when product changes
  useEffect(() => {
    setQty(1);
    setAdded(false);
    setActiveTab("description");
  }, [product?.id]);

  // Lock body scroll
  useEffect(() => {
    if (product) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [product]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleAdd = useCallback(() => {
    if (!product) return;
    addBulkToCart(product, qty);
    showToast(product, (items.find((i) => i.id === product.id)?.quantity ?? 0) + qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }, [product, qty, addBulkToCart, showToast, items]);

  if (!product) return null;

  const badge        = getBadge(product.id);
  const specs        = getSpecs(product.category, product.id);
  const description  = getDescription(product.category, product.id);
  const related      = getRelatedProducts(product, PRODUCTS);
  const tier         = getActiveTier(qty);
  const unitPrice    = getEffectiveUnitPrice(product.price, qty);
  const lineTotal    = unitPrice * qty;
  const isSaving     = tier.discountPct > 0;
  const inCart       = items.find((i) => i.id === product.id);

  function renderStars(rating: number) {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : i < rating
            ? "fill-yellow-200 text-yellow-400"
            : "fill-gray-100 text-gray-300"
        }
      />
    ));
  }

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* ── Backdrop ─────────────────────────────────────────────────── */}
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[80]"
          />

          {/* ── Modal ────────────────────────────────────────────────────── */}
          <motion.div
            key="modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-4xl max-h-[92vh] bg-[#FDFDFD] rounded-3xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >

              {/* ── Top bar ─────────────────────────────────────────────── */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-white shrink-0">
                <button
                  onClick={onClose}
                  className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#2563EB] transition-colors font-medium"
                >
                  <ChevronLeft size={16} />
                  Back to Shop
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 hidden sm:block">
                    {product.category}
                  </span>
                  {badge && (
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${badge.bg} ${badge.text}`}>
                      {badge.label}
                    </span>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>

              {/* ── Scrollable body ─────────────────────────────────────── */}
              <div className="flex-1 overflow-y-auto">

                {/* ── Hero: Image + Details ──────────────────────────────── */}
                <div className="flex flex-col lg:flex-row gap-0">

                  {/* Product image */}
                  <div className="lg:w-96 shrink-0 relative bg-gray-50 overflow-hidden" style={{ minHeight: 300 }}>
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 1024px) 100vw, 384px"
                      priority
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:hidden" />
                  </div>

                  {/* Right-side details */}
                  <div className="flex-1 p-6 flex flex-col gap-4">

                    {/* Title + rating */}
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#333333] leading-tight mb-2">
                        {product.name}
                      </h2>
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-0.5">
                          {renderStars(product.rating)}
                        </div>
                        <span className="text-sm font-semibold text-[#333333]">
                          {product.rating.toFixed(1)}
                        </span>
                        <span className="text-xs text-gray-400">
                          · {product.category}
                        </span>
                        {inCart && (
                          <span className="ml-1 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[11px] font-semibold">
                            <ShoppingCart size={10} />
                            {inCart.quantity} in cart
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <span className="text-3xl font-extrabold text-[#2563EB]">
                        {RS}{unitPrice.toFixed(2)}
                        <span className="text-sm font-normal text-gray-400 ml-1">/ unit</span>
                      </span>
                      {isSaving && (
                        <span className="text-lg text-gray-400 line-through font-medium">
                          {RS}{product.price.toFixed(2)}
                        </span>
                      )}
                      {isSaving && (
                        <span className="px-2 py-0.5 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-200">
                          {tier.discountPct}% off
                        </span>
                      )}
                    </div>

                    {/* ── Bulk-buy tiers ─────────────────────────────────── */}
                    <div className="rounded-2xl border border-gray-100 overflow-hidden bg-white">
                      <div className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#EFF6FF] to-blue-50 border-b border-gray-100">
                        <Zap size={13} className="text-[#2563EB]" />
                        <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wide">
                          Buy More, Save More
                        </span>
                      </div>
                      <div className="divide-y divide-gray-50">
                        {BULK_TIERS.map((t) => {
                          const isActive = tier.minQty === t.minQty;
                          return (
                            <div
                              key={t.minQty}
                              className={`flex items-center justify-between px-4 py-2.5 transition-colors ${
                                isActive ? "bg-[#EFF6FF]" : "bg-white"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <div className={`w-3 h-3 rounded-full border-2 transition-colors ${
                                  isActive
                                    ? "border-[#2563EB] bg-[#2563EB]"
                                    : "border-gray-300"
                                }`} />
                                <span className={`text-sm ${isActive ? "font-semibold text-[#2563EB]" : "text-gray-600"}`}>
                                  {t.label}
                                </span>
                              </div>
                              <span className={`text-sm font-bold ${isActive ? "text-[#2563EB]" : "text-gray-400"}`}>
                                {t.discountPct > 0
                                  ? `${RS}${getEffectiveUnitPrice(product.price, t.minQty).toFixed(2)}/unit`
                                  : "Full price"}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* ── Qty selector + Add to Cart ─────────────────────── */}
                    <div className="flex items-center gap-3 flex-wrap">
                      {/* Qty control */}
                      <div className="flex items-center gap-1 bg-gray-50 rounded-xl p-1 border border-gray-200">
                        <button
                          onClick={() => setQty((q) => Math.max(1, q - 1))}
                          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm text-gray-500 hover:text-[#2563EB] transition-all"
                        >
                          <Minus size={14} />
                        </button>
                        <motion.span
                          key={qty}
                          initial={{ scale: 1.2, opacity: 0.7 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="w-8 text-center text-sm font-bold text-[#333333]"
                        >
                          {qty}
                        </motion.span>
                        <button
                          onClick={() => setQty((q) => q + 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm text-gray-500 hover:text-[#2563EB] transition-all"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Line total */}
                      <div className="flex flex-col">
                        <span className="text-[11px] text-gray-400">Total</span>
                        <motion.span
                          key={lineTotal}
                          initial={{ opacity: 0.5, y: -3 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-base font-extrabold text-[#333333]"
                        >
                          {RS}{lineTotal.toFixed(2)}
                        </motion.span>
                      </div>

                      {/* Add to cart */}
                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        onClick={handleAdd}
                        className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-colors ${
                          added
                            ? "bg-green-500 text-white"
                            : "bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-lg shadow-blue-200"
                        }`}
                      >
                        {added ? (
                          <>
                            <Check size={16} />
                            Added to Cart!
                          </>
                        ) : (
                          <>
                            <ShoppingCart size={16} />
                            Add {qty > 1 ? `${qty} to Cart` : "to Cart"}
                          </>
                        )}
                      </motion.button>
                    </div>

                    {/* Shipping nudge */}
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 border border-gray-100">
                      <Package size={13} className="text-gray-400 shrink-0" />
                      <p className="text-xs text-gray-500">
                        Free shipping on orders over{" "}
                        <span className="font-semibold text-[#333333]">{RS}500</span>
                        {lineTotal >= 500 && (
                          <span className="ml-1 text-green-600 font-semibold">
                            — You qualify!
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                {/* ── Description / Specs tabs ───────────────────────────── */}
                <div className="border-t border-gray-100 bg-white">
                  {/* Tab headers */}
                  <div className="flex border-b border-gray-100 px-6">
                    {(["description", "specs"] as Tab[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => setActiveTab(t)}
                        className={`relative px-4 py-3.5 text-sm font-semibold capitalize transition-colors ${
                          activeTab === t
                            ? "text-[#2563EB]"
                            : "text-gray-400 hover:text-gray-600"
                        }`}
                      >
                        {t === "description" ? "Product Description" : "Specifications"}
                        {activeTab === t && (
                          <motion.div
                            layoutId="tab-underline"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB] rounded-full"
                          />
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Tab content */}
                  <div className="px-6 py-5">
                    <AnimatePresence mode="wait">
                      {activeTab === "description" ? (
                        <motion.div
                          key="description"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                          className="flex gap-3"
                        >
                          <Info size={16} className="text-[#2563EB] mt-0.5 shrink-0" />
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {description}
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="specs"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0"
                        >
                          {specs.map((s, i) => (
                            <div
                              key={i}
                              className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0"
                            >
                              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                                {s.label}
                              </span>
                              <span className="text-sm font-semibold text-[#333333]">
                                {s.value}
                              </span>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* ── Frequently Bought Together ────────────────────────── */}
                {related.length > 0 && (
                  <div className="border-t border-gray-100 px-6 py-6 bg-gray-50/60">
                    <h3 className="text-sm font-bold text-[#333333] mb-4 flex items-center gap-2">
                      <ShoppingCart size={14} className="text-[#2563EB]" />
                      Frequently Bought Together
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {related.map((rel) => {
                        const relBadge = getBadge(rel.id);
                        return (
                          <button
                            key={rel.id}
                            onClick={() => onSelectProduct(rel)}
                            className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-gray-100 hover:border-[#2563EB] hover:shadow-md transition-all text-left group"
                          >
                            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                              <Image
                                src={rel.imageUrl}
                                alt={rel.name}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                                sizes="48px"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-[#333333] line-clamp-2 leading-snug">
                                {rel.name}
                              </p>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-xs font-bold text-[#2563EB]">
                                  {RS}{rel.price.toFixed(2)}
                                </span>
                                {relBadge && (
                                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${relBadge.bg} ${relBadge.text}`}>
                                    {relBadge.label}
                                  </span>
                                )}
                              </div>
                            </div>
                            <ArrowRight size={14} className="text-gray-300 group-hover:text-[#2563EB] transition-colors shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
