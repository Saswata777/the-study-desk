"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Package,
  Truck,
  Tag,
  ShoppingBag,
  Sparkles,
  Zap,
} from "lucide-react";
import { useCart, getEffectiveUnitPrice, getActiveTier } from "@/context/CartContext";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

const RS = "\u20B9";
const FREE_SHIPPING_THRESHOLD = 500;
const SHIPPING_COST = 50;

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const {
    items,
    totalPrice,
    originalPrice,
    totalSavings,
    totalCount,
    increment,
    decrement,
    removeFromCart,
    clearCart,
  } = useCart();

  const shippingFree = totalPrice >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = shippingFree ? 0 : SHIPPING_COST;
  const orderTotal   = totalPrice + shippingCost;
  const amountToFree = FREE_SHIPPING_THRESHOLD - totalPrice;

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:max-w-[420px] bg-[#FDFDFD] shadow-2xl z-[70] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
        aria-modal={open}
        role="dialog"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] flex items-center justify-center">
              <ShoppingBag size={16} className="text-[#2563EB]" />
            </div>
            <div>
              <h2 className="font-bold text-[#333333] text-base leading-tight">Your Cart</h2>
              {totalCount > 0 && (
                <p className="text-[11px] text-gray-400">
                  {totalCount} {totalCount === 1 ? "item" : "items"}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        {/* Free shipping progress bar */}
        {items.length > 0 && !shippingFree && (
          <div className="px-5 py-2.5 bg-amber-50 border-b border-amber-100 shrink-0">
            <div className="flex items-center gap-2 mb-1.5">
              <Truck size={13} className="text-amber-600 shrink-0" />
              <p className="text-xs text-amber-700 font-medium">
                Add <span className="font-bold">{RS}{amountToFree.toFixed(2)}</span> more for{" "}
                <span className="font-bold">FREE shipping</span>
              </p>
            </div>
            <div className="h-1.5 bg-amber-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-amber-400 rounded-full"
                initial={false}
                animate={{ width: `${Math.min((totalPrice / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>
        )}

        {shippingFree && items.length > 0 && (
          <div className="px-5 py-2 bg-green-50 border-b border-green-100 flex items-center gap-2 shrink-0">
            <Sparkles size={13} className="text-green-600" />
            <p className="text-xs text-green-700 font-semibold">You have FREE shipping on this order!</p>
          </div>
        )}

        {/* Bulk savings banner */}
        {totalSavings > 0.01 && (
          <div className="px-5 py-2 bg-violet-50 border-b border-violet-100 flex items-center gap-2 shrink-0">
            <Zap size={13} className="text-violet-600" />
            <p className="text-xs text-violet-700 font-semibold">
              Bulk discount applied — saving <span className="font-bold">{RS}{totalSavings.toFixed(2)}</span>!
            </p>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center h-full gap-5 px-8 text-center"
            >
              <div className="relative">
                <div className="w-24 h-24 rounded-3xl bg-gray-50 flex items-center justify-center">
                  <ShoppingCart size={40} strokeWidth={1.2} className="text-gray-300" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-xl bg-[#EFF6FF] flex items-center justify-center">
                  <Package size={16} className="text-[#2563EB]" />
                </div>
              </div>
              <div>
                <p className="text-lg font-bold text-[#333333] mb-1">Your cart is empty</p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Looks like you haven&apos;t added any stationery yet. Start exploring!
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white rounded-xl text-sm font-semibold hover:bg-[#1D4ED8] transition-colors"
              >
                <Sparkles size={15} />
                Start Shopping
              </button>
            </motion.div>
          ) : (
            <div className="px-5 py-4 space-y-3">
              <AnimatePresence initial={false}>
                {items.map((item) => {
                  const effectivePrice = getEffectiveUnitPrice(item.price, item.quantity);
                  const activeTier     = getActiveTier(item.quantity);
                  const hasDiscount    = activeTier.discountPct > 0;

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 40, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="flex gap-3 p-3 rounded-2xl border border-gray-100 bg-white shadow-sm"
                    >
                      {/* Thumbnail */}
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                        <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="64px" />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <p className="text-sm font-semibold text-[#333333] truncate leading-snug">{item.name}</p>
                          <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                            <span className="text-[11px] text-gray-400">{item.category}</span>
                            {hasDiscount ? (
                              <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-violet-50 text-violet-600 rounded text-[10px] font-bold">
                                <Zap size={9} />
                                {activeTier.discountPct}% off
                              </span>
                            ) : (
                              <span className="text-[11px] text-gray-400">
                                · {RS}{item.price.toFixed(2)} each
                              </span>
                            )}
                          </div>
                          {hasDiscount && (
                            <p className="text-[11px] text-gray-400 mt-0.5">
                              <span className="line-through">{RS}{item.price.toFixed(2)}</span>
                              {" → "}
                              <span className="text-violet-600 font-semibold">{RS}{effectivePrice.toFixed(2)}</span>
                              {" each"}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          {/* Qty controls */}
                          <div className="flex items-center gap-1.5 bg-gray-50 rounded-xl p-1">
                            <button
                              onClick={() => decrement(item.id)}
                              className="w-6 h-6 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm text-gray-500 hover:text-[#2563EB] transition-all"
                            >
                              <Minus size={12} />
                            </button>
                            <motion.span
                              key={item.quantity}
                              initial={{ scale: 1.3, opacity: 0.6 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className="text-sm font-bold text-[#333333] w-5 text-center"
                            >
                              {item.quantity}
                            </motion.span>
                            <button
                              onClick={() => increment(item.id)}
                              className="w-6 h-6 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm text-gray-500 hover:text-[#2563EB] transition-all"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          {/* Line total */}
                          <span className="text-sm font-bold text-[#2563EB]">
                            {RS}{(effectivePrice * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="self-start mt-0.5 p-1.5 rounded-lg hover:bg-red-50 text-gray-300 hover:text-red-500 transition-colors"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              <div className="text-center pt-1">
                <button
                  onClick={clearCart}
                  className="text-[11px] text-gray-300 hover:text-red-400 transition-colors font-medium"
                >
                  Remove all items
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Cart Summary */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 bg-white shrink-0">
            {/* Promo code */}
            <div className="px-5 pt-4 pb-3">
              <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 focus-within:border-[#2563EB] transition-colors">
                  <Tag size={13} className="text-gray-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="flex-1 bg-transparent text-sm outline-none text-[#333333] placeholder:text-gray-400"
                  />
                </div>
                <button className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-semibold rounded-xl transition-colors">
                  Apply
                </button>
              </div>
            </div>

            <div className="px-5 pb-5 space-y-3">
              <div className="h-px bg-gray-100" />

              {/* Summary rows */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal ({totalCount} items)</span>
                  <span className="font-semibold text-[#333333]">{RS}{originalPrice.toFixed(2)}</span>
                </div>

                {totalSavings > 0.01 && (
                  <div className="flex justify-between">
                    <span className="text-violet-600 flex items-center gap-1">
                      <Zap size={12} />
                      Bulk discount
                    </span>
                    <span className="font-semibold text-violet-600">−{RS}{totalSavings.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-500 flex items-center gap-1.5">
                    <Truck size={13} className="text-gray-400" />
                    Shipping
                  </span>
                  {shippingFree ? (
                    <span className="text-green-600 font-semibold text-xs">FREE</span>
                  ) : (
                    <span className="font-semibold text-[#333333]">{RS}{SHIPPING_COST.toFixed(2)}</span>
                  )}
                </div>
                {!shippingFree && (
                  <p className="text-[11px] text-gray-400 pl-5">
                    Free on orders over {RS}{FREE_SHIPPING_THRESHOLD}
                  </p>
                )}
              </div>

              <div className="h-px bg-gray-100" />

              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#333333]">Total Amount</span>
                <div className="text-right">
                  <motion.span
                    key={orderTotal}
                    initial={{ opacity: 0.5, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xl font-extrabold text-[#2563EB] block"
                  >
                    {RS}{orderTotal.toFixed(2)}
                  </motion.span>
                  {shippingFree && (
                    <span className="text-[10px] text-green-600 font-medium">incl. free shipping</span>
                  )}
                </div>
              </div>

              {/* CTA */}
              <Link
                href="/checkout"
                onClick={onClose}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl transition-colors text-sm shadow-lg shadow-blue-200"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </Link>

              <div className="flex items-center justify-center gap-4 pt-0.5">
                {["Secure checkout", "Easy returns", "24/7 support"].map((t) => (
                  <span key={t} className="text-[10px] text-gray-400 font-medium">{t}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
