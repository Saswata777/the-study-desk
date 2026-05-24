"use client";
import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X, ShoppingBag } from "lucide-react";
import { useToast } from "@/context/ToastContext";

const RS = "\u20B9";

export default function Toaster() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-live="polite"
      className="fixed top-4 right-4 z-[200] flex flex-col gap-2 pointer-events-none"
      style={{ maxWidth: "340px", width: "calc(100vw - 32px)" }}
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 60, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.9, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="pointer-events-auto bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
          >
            {/* Thin accent bar at top */}
            <div className="h-0.5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED]" />

            <div className="flex items-center gap-3 p-3.5">
              {/* Product thumbnail */}
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                <Image
                  src={toast.product.imageUrl}
                  alt={toast.product.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <CheckCircle2 size={13} className="text-green-500 shrink-0" />
                  <span className="text-[11px] font-bold text-green-600 uppercase tracking-wide">
                    Added to cart
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#333333] truncate leading-snug">
                  {toast.product.name}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] text-gray-400">
                    {RS}{toast.product.price.toFixed(2)}
                  </span>
                  {toast.quantity > 1 && (
                    <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-[#EFF6FF] text-[#2563EB] rounded-full text-[10px] font-semibold">
                      <ShoppingBag size={9} />
                      {toast.quantity} in cart
                    </span>
                  )}
                </div>
              </div>

              {/* Dismiss */}
              <button
                onClick={() => dismissToast(toast.id)}
                className="shrink-0 p-1.5 rounded-lg hover:bg-gray-100 text-gray-300 hover:text-gray-500 transition-colors"
                aria-label="Dismiss"
              >
                <X size={14} />
              </button>
            </div>

            {/* Progress bar that drains over 3 s */}
            <motion.div
              className="h-0.5 bg-[#2563EB] origin-left"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 3, ease: "linear" }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
