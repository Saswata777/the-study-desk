"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Check, Plus, Eye } from "lucide-react";
import { Product } from "@/lib/products";
import { getBadge } from "@/lib/productMeta";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  index?: number;
  onOpenModal?: (product: Product) => void;
}

const RS = "\u20B9";

export default function ProductCard({
  product,
  priority = false,
  index = 0,
  onOpenModal,
}: ProductCardProps) {
  const { addToCart, items } = useCart();
  const { showToast }        = useToast();
  const [added, setAdded]    = useState(false);
  // Prevents any framer-motion animation running on SSR — avoids hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const badge    = getBadge(product.id);
  const cartItem = items.find((i) => i.id === product.id);
  const inCart   = !!cartItem;
  const qty      = cartItem?.quantity ?? 0;

  function handleAdd(e: React.MouseEvent) {
    e.stopPropagation();
    addToCart(product);
    showToast(product, qty + 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  function renderStars(rating: number) {
    return Array.from({ length: 5 }, (_, i) => {
      const filled = i < Math.floor(rating);
      const half   = !filled && i < rating;
      return (
        <span key={i} className={filled || half ? "star-filled" : "star-empty"} aria-hidden="true">
          ★
        </span>
      );
    });
  }

  // Stagger delay — capped so long lists don't animate forever
  const delay = mounted ? Math.min(index * 0.045, 0.55) : 0;

  return (
    <motion.article
      // Do NOT use initial/animate variants from SSR — use opacity transition only on client
      initial={mounted ? { opacity: 0, y: 16, scale: 0.97 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.93, transition: { duration: 0.15 } }}
      transition={{ duration: 0.25, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      // ↑ NO `layout` prop — it triggers Framer's position measurement which differs SSR vs client
      whileHover={{ y: -5, boxShadow: "0 20px 48px rgba(37,99,235,0.10), 0 4px 12px rgba(0,0,0,0.06)" }}
      className="product-card group bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col cursor-pointer transition-colors duration-200 hover:border-gray-200"
      onClick={() => onOpenModal?.(product)}
      aria-label={`View details for ${product.name}, priced at ${RS}${product.price.toFixed(2)}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenModal?.(product);
        }
      }}
    >
      {/* Image */}
      <div className="relative h-44 bg-gray-50 overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={`${product.name} — ${product.category}`}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Badge */}
        {badge ? (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm ${badge.bg} ${badge.text}`}
          >
            {badge.label}
          </span>
        ) : (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-semibold text-[#2563EB] border border-blue-100">
            {product.category}
          </span>
        )}

        {/* In-cart qty badge — suppress hydration warning because cart is client-only */}
        {inCart && (
          <span
            suppressHydrationWarning
            className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center shadow-md"
            aria-label={`${qty} in cart`}
          >
            {qty}
          </span>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-[#333333]">
            <Eye size={12} aria-hidden="true" />
            View Details
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col p-4 gap-2">
        <h3 className="text-sm font-semibold text-[#333333] leading-snug line-clamp-2 flex-1 group-hover:text-[#2563EB] transition-colors duration-200">
          {product.name}
        </h3>

        {/* Rating — static data, identical on server + client */}
        <div
          className="flex items-center gap-1.5"
          aria-label={`Rating: ${product.rating.toFixed(1)} out of 5`}
        >
          <div className="flex text-sm leading-none" aria-hidden="true">
            {renderStars(product.rating)}
          </div>
          <span className="text-xs text-gray-400">({product.rating.toFixed(1)})</span>
        </div>

        {/* Price + Add button */}
        <div className="flex items-center justify-between mt-1">
          <span className="text-base font-bold text-[#333333]">
            {RS}{product.price.toFixed(2)}
          </span>
          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.9 }}
            aria-label={
              added  ? "Added to cart"
              : inCart ? `Add more ${product.name} to cart`
              : `Add ${product.name} to cart`
            }
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors duration-200 ${
              added
                ? "bg-green-500 text-white"
                : inCart
                ? "bg-[#EFF6FF] text-[#2563EB] hover:bg-[#DBEAFE]"
                : "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
            }`}
          >
            {added   ? <><Check        size={13} aria-hidden="true" />Added!</>  :
             inCart  ? <><Plus         size={13} aria-hidden="true" />More</>    :
                       <><ShoppingCart size={13} aria-hidden="true" />Add</>}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
