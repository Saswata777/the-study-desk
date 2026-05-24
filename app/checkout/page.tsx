"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Truck,
  Zap,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Package,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Clock,
  Star,
  AlertCircle,
  PartyPopper,
} from "lucide-react";
import { useCart, getEffectiveUnitPrice } from "@/context/CartContext";
import { useDemo, DEMO_SHIPPING } from "@/context/DemoContext";

const RS = "\u20B9";

// ── Types ─────────────────────────────────────────────────────────────────────
type Step = 1 | 2 | 3 | "success";

interface ShippingFields {
  name: string; school: string; email: string;
  phone: string; address: string; city: string;
  state: string; pincode: string;
}
type ShippingErrors = Partial<Record<keyof ShippingFields, string>>;

interface DeliveryOption { id: "standard" | "express"; label: string; sub: string; price: number; icon: React.ReactNode; badge?: string }
interface PaymentOption  { id: "upi" | "card" | "cod"; label: string; sub: string; icon: React.ReactNode }

const DELIVERY_OPTIONS: DeliveryOption[] = [
  { id: "standard", label: "Standard Delivery",        sub: "3–5 business days",   price: 0,  icon: <Truck size={20} />, badge: "Free over ₹500" },
  { id: "express",  label: "Express Student Delivery", sub: "Next business day",    price: 99, icon: <Zap  size={20} />, badge: "Students love this!" },
];

const PAYMENT_OPTIONS: PaymentOption[] = [
  { id: "upi",  label: "UPI / QR Code",        sub: "GPay, PhonePe, Paytm & more", icon: <Smartphone size={20} /> },
  { id: "card", label: "Debit / Credit Card",   sub: "Visa, Mastercard, RuPay",     icon: <CreditCard size={20} /> },
  { id: "cod",  label: "Cash on Delivery",      sub: "Pay when your order arrives", icon: <Package    size={20} /> },
];

const STEPS = ["Shipping", "Delivery", "Payment"];

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand",
  "West Bengal","Delhi","Jammu & Kashmir","Ladakh","Puducherry",
];

// ── Mock QR Code SVG ─────────────────────────────────────────────────────────
function MockQR() {
  return (
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Top-left finder */}
      <rect x="8"  y="8"  width="32" height="32" rx="3" fill="#1e293b"/>
      <rect x="12" y="12" width="24" height="24" rx="2" fill="white"/>
      <rect x="16" y="16" width="16" height="16" rx="1" fill="#1e293b"/>
      {/* Top-right finder */}
      <rect x="80" y="8"  width="32" height="32" rx="3" fill="#1e293b"/>
      <rect x="84" y="12" width="24" height="24" rx="2" fill="white"/>
      <rect x="88" y="16" width="16" height="16" rx="1" fill="#1e293b"/>
      {/* Bottom-left finder */}
      <rect x="8"  y="80" width="32" height="32" rx="3" fill="#1e293b"/>
      <rect x="12" y="84" width="24" height="24" rx="2" fill="white"/>
      <rect x="16" y="88" width="16" height="16" rx="1" fill="#1e293b"/>
      {/* Data modules */}
      {[
        [48,8],[52,8],[56,8],[48,16],[56,16],[48,24],[52,24],[60,24],
        [48,32],[52,40],[56,40],[60,40],[64,40],[68,40],[72,40],[76,40],
        [48,48],[52,48],[60,48],[68,48],[76,48],[80,48],[88,48],[96,48],[104,48],[108,48],
        [48,52],[56,52],[64,52],[72,52],[80,52],[88,52],[96,52],[104,52],
        [48,56],[52,56],[60,56],[68,56],[76,56],[84,56],[92,56],[100,56],[108,56],
        [48,60],[56,60],[64,60],[72,60],[80,60],[88,60],[96,60],
        [48,64],[52,64],[60,64],[68,64],[76,64],[84,64],[92,64],[100,64],[108,64],
        [52,68],[60,68],[68,68],[76,68],[84,68],[92,68],[100,68],
        [8,48],[12,48],[16,48],[20,48],[24,48],[28,48],[32,48],[36,48],[40,48],
        [8,52],[20,52],[28,52],[36,52],[40,52],
        [8,56],[12,56],[16,56],[20,56],[28,56],[36,56],[40,56],
        [8,60],[16,60],[28,60],[40,60],
        [8,64],[12,64],[20,64],[24,64],[32,64],[40,64],
        [8,68],[16,68],[24,68],[32,68],
        [8,72],[12,72],[16,72],[24,72],[28,72],[36,72],[40,72],
        [80,76],[84,76],[92,76],[100,76],[108,76],
        [80,80],[88,80],[96,80],[104,80],
        [80,84],[84,84],[92,84],[100,84],[108,84],
        [80,88],[88,88],[96,88],
        [80,92],[84,92],[92,92],[100,92],[108,92],
        [80,96],[88,96],[96,96],[104,96],
        [80,100],[84,100],[92,100],[100,100],[108,100],
        [52,76],[60,76],[68,76],
        [52,80],[60,80],[68,80],
        [52,84],[60,84],
        [52,88],[60,88],[68,88],
        [52,92],[60,92],
        [52,96],[60,96],[68,96],
        [52,100],[60,100],[68,100],
        [52,104],[60,104],[68,104],
        [52,108],[60,108],[68,108],
      ].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width="4" height="4" fill="#1e293b" rx="0.5"/>
      ))}
      {/* Centre logo */}
      <rect x="50" y="50" width="20" height="20" rx="4" fill="white"/>
      <rect x="52" y="52" width="16" height="16" rx="3" fill="#2563EB"/>
      <text x="60" y="63" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">TSD</text>
    </svg>
  );
}

// ── Animated checkmark ────────────────────────────────────────────────────────
function AnimatedCheck() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
      className="relative w-28 h-28 mx-auto"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.circle
          cx="50" cy="50" r="44"
          fill="none" stroke="#22c55e" strokeWidth="5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <motion.path
          d="M 28 52 L 43 67 L 72 34"
          fill="none" stroke="#22c55e" strokeWidth="6"
          strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.55, ease: "easeOut" }}
        />
        <motion.circle
          cx="50" cy="50" r="44"
          fill="#f0fdf4"
          initial={{ scale: 1.3, opacity: 0.6 }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          style={{ transformOrigin: "50px 50px" }}
        />
      </svg>
    </motion.div>
  );
}

// ── Input component ───────────────────────────────────────────────────────────
function Input({ label, error, icon: Icon, required, ...props }: {
  label: string; error?: string; icon?: React.ElementType;
  required?: boolean; [k: string]: unknown;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <Icon size={15} />
          </div>
        )}
        <input
          {...props as React.InputHTMLAttributes<HTMLInputElement>}
          className={`w-full ${Icon ? "pl-10" : "pl-4"} pr-4 py-3 rounded-xl border text-sm text-[#333333] placeholder:text-gray-400 outline-none transition-all duration-150
            ${error
              ? "border-red-300 bg-red-50/40 focus:ring-2 focus:ring-red-200 focus:border-red-400"
              : "border-gray-200 bg-white focus:ring-2 focus:ring-blue-100 focus:border-[#2563EB]"
            }`}
        />
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-red-500 flex items-center gap-1"
        >
          <AlertCircle size={11} />
          {error}
        </motion.p>
      )}
    </div>
  );
}

// ── Progress Bar ──────────────────────────────────────────────────────────────
function ProgressBar({ step }: { step: Step }) {
  const idx = step === "success" ? 3 : (step as number) - 1;
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((label, i) => {
        const done    = i < idx;
        const current = i === idx;
        return (
          <React.Fragment key={label}>
            <div className="flex flex-col items-center gap-1.5">
              <motion.div
                animate={{
                  backgroundColor: done || current ? "#2563EB" : "#E5E7EB",
                  scale: current ? 1.1 : 1,
                }}
                transition={{ duration: 0.3 }}
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold relative"
                style={{ color: done || current ? "white" : "#9CA3AF" }}
              >
                {done ? <CheckCircle2 size={18} /> : i + 1}
                {current && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-[#2563EB]"
                    animate={{ scale: [1, 1.35, 1], opacity: [0.8, 0, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
              <span className={`text-[11px] font-semibold hidden sm:block ${
                current ? "text-[#2563EB]" : done ? "text-gray-500" : "text-gray-400"
              }`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <motion.div
                className="h-0.5 w-16 sm:w-24 mx-1 rounded-full"
                animate={{ backgroundColor: i < idx ? "#2563EB" : "#E5E7EB" }}
                transition={{ duration: 0.4 }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ── Order Summary ─────────────────────────────────────────────────────────────
function OrderSummary({ deliveryCost }: { deliveryCost: number }) {
  const { items, totalPrice, originalPrice, totalSavings } = useCart();
  const grandTotal = totalPrice + deliveryCost;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-[#EFF6FF] to-blue-50">
        <h3 className="font-bold text-[#333333] flex items-center gap-2 text-sm">
          <Package size={15} className="text-[#2563EB]" />
          Order Summary
          <span className="ml-auto text-[#2563EB] font-extrabold">{items.length} items</span>
        </h3>
      </div>

      {/* Items */}
      <div className="divide-y divide-gray-50 max-h-64 overflow-y-auto">
        {items.map((item) => {
          const ep = getEffectiveUnitPrice(item.price, item.quantity);
          return (
            <div key={item.id} className="flex items-center gap-3 px-5 py-3">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-50 shrink-0">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="40px" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#2563EB] text-white text-[9px] font-bold flex items-center justify-center">
                  {item.quantity}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-[#333333] truncate">{item.name}</p>
                <p className="text-[11px] text-gray-400">{RS}{ep.toFixed(2)} × {item.quantity}</p>
              </div>
              <span className="text-xs font-bold text-[#333333]">{RS}{(ep * item.quantity).toFixed(2)}</span>
            </div>
          );
        })}
      </div>

      {/* Totals */}
      <div className="px-5 py-4 border-t border-gray-100 space-y-2.5 bg-gray-50/50">
        <div className="flex justify-between text-sm text-gray-500">
          <span>Subtotal</span>
          <span className="font-medium text-[#333333]">{RS}{originalPrice.toFixed(2)}</span>
        </div>
        {totalSavings > 0.01 && (
          <div className="flex justify-between text-sm">
            <span className="text-violet-600 flex items-center gap-1"><Zap size={12}/>Bulk discount</span>
            <span className="font-semibold text-violet-600">−{RS}{totalSavings.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm text-gray-500">
          <span className="flex items-center gap-1"><Truck size={13}/>Delivery</span>
          {deliveryCost === 0
            ? <span className="text-green-600 font-semibold text-xs">FREE</span>
            : <span className="font-medium text-[#333333]">{RS}{deliveryCost.toFixed(2)}</span>}
        </div>
        <div className="h-px bg-gray-200" />
        <div className="flex justify-between items-center">
          <span className="font-bold text-[#333333]">Total</span>
          <span className="text-xl font-extrabold text-[#2563EB]">{RS}{grandTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Trust */}
      <div className="px-5 py-3 border-t border-gray-100 flex items-center gap-2">
        <ShieldCheck size={14} className="text-green-500 shrink-0"/>
        <p className="text-[11px] text-gray-400">Secured by 256-bit SSL encryption</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Checkout Page
// ─────────────────────────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const { isDemoMode } = useDemo();

  // State — all useState before useEffect (Rules of Hooks)
  const [step, setStep]                 = useState<Step>(1);
  const [orderId, setOrderId]           = useState("");
  const [delivery, setDelivery]         = useState<"standard" | "express">("standard");
  const [payment, setPayment]           = useState<"upi" | "card" | "cod">("upi");
  const [upiId, setUpiId]               = useState("");
  const [cardData, setCardData]         = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [shipping, setShipping]         = useState<ShippingFields>({
    name:"", school:"", email:"", phone:"", address:"", city:"", state:"", pincode:""
  });
  const [errors, setErrors]             = useState<ShippingErrors>({});
  const [paymentError, setPaymentError] = useState("");
  const formRef = useRef<HTMLDivElement>(null);

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0) router.push("/");
  }, [items.length, router]);

  // Auto-fill form when demo mode is active
  useEffect(() => {
    if (isDemoMode) setShipping(DEMO_SHIPPING);
  }, [isDemoMode]);

  // Delivery cost logic
  const deliveryCost = delivery === "express"
    ? 99
    : totalPrice >= 500 ? 0 : 50;

  // ── Validation ──────────────────────────────────────────────────────────────
  function validateShipping(): boolean {
    const e: ShippingErrors = {};
    if (!shipping.name.trim())    e.name    = "Full name is required";
    if (!shipping.email.trim() || !/\S+@\S+\.\S+/.test(shipping.email))
      e.email = "Enter a valid email address";
    if (!shipping.phone.trim() || !/^\d{10}$/.test(shipping.phone.replace(/[\s-]/g, "")))
      e.phone = "Enter a valid 10-digit mobile number";
    if (!shipping.address.trim()) e.address = "Street address is required";
    if (!shipping.city.trim())    e.city    = "City is required";
    if (!shipping.state)          e.state   = "Please select your state";
    if (!shipping.pincode.trim() || !/^\d{6}$/.test(shipping.pincode))
      e.pincode = "Enter a valid 6-digit PIN code";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function validatePayment(): boolean {
    if (payment === "upi") {
      if (!upiId.trim() || !upiId.includes("@")) {
        setPaymentError("Enter a valid UPI ID (e.g. name@upi)");
        return false;
      }
    }
    if (payment === "card") {
      const num = cardData.number.replace(/\s/g, "");
      if (num.length !== 16) { setPaymentError("Enter a valid 16-digit card number"); return false; }
      if (!cardData.name.trim()) { setPaymentError("Cardholder name is required"); return false; }
      if (!/^\d{2}\/\d{2}$/.test(cardData.expiry)) { setPaymentError("Enter expiry as MM/YY"); return false; }
      if (!/^\d{3,4}$/.test(cardData.cvv)) { setPaymentError("Enter a valid CVV"); return false; }
    }
    setPaymentError("");
    return true;
  }

  const handleNext = useCallback(() => {
    if (step === 1 && !validateShipping()) { formRef.current?.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (step === 3) {
      if (!validatePayment()) return;
      const id = `#TSD-${Math.floor(1000 + Math.random() * 9000)}`;
      setOrderId(id);
      setStep("success");
      return;
    }
    setStep((s) => (s === "success" ? s : ((s as number) + 1) as Step));
  }, [step, shipping, payment, upiId, cardData]);

  const handleContinue = useCallback(() => {
    clearCart();
    router.push("/");
  }, [clearCart, router]);

  if (items.length === 0) return null;

  return (
    <div className="min-h-screen bg-[#F4F7FB]">

      {/* ── Minimal Header ─────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <ChevronLeft size={16} className="text-gray-400 group-hover:text-[#2563EB] transition-colors"/>
            <span className="font-extrabold text-[#333333] text-lg tracking-tight">
              The Study<span className="text-[#2563EB]"> Desk</span>
            </span>
          </Link>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
            <ShieldCheck size={14} className="text-green-500"/>
            Secure Checkout
          </div>
          <div className="w-24"/>
        </div>
      </header>

      {/* ── Success overlay ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {step === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-white flex items-center justify-center px-4"
          >
            <div className="max-w-md w-full text-center">
              <AnimatedCheck />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <div className="mt-6 mb-2 flex items-center justify-center gap-2">
                  <PartyPopper size={22} className="text-[#FACC15]"/>
                  <h1 className="text-2xl font-extrabold text-[#333333]">Order Confirmed!</h1>
                  <PartyPopper size={22} className="text-[#FACC15] scale-x-[-1]"/>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFF6FF] border border-blue-100 mb-5">
                  <span className="text-xs font-semibold text-gray-400">Order ID</span>
                  <span className="text-base font-extrabold text-[#2563EB] tracking-wider">{orderId}</span>
                </div>

                <p className="text-sm text-gray-500 leading-relaxed mb-2">
                  Your stationery is being packed with care! 📦
                </p>
                <p className="text-sm text-gray-400 mb-8">
                  We&apos;ve sent a confirmation to{" "}
                  <span className="font-semibold text-[#333333]">{shipping.email}</span>
                </p>

                {/* Delivery ETA */}
                <div className="bg-gray-50 rounded-2xl p-4 mb-8 text-left border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center shrink-0">
                      {delivery === "express" ? <Zap size={18} className="text-[#2563EB]"/> : <Truck size={18} className="text-[#2563EB]"/>}
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Estimated delivery</p>
                      <p className="text-sm font-bold text-[#333333]">
                        {delivery === "express" ? "Tomorrow by 9 PM" : "In 3–5 business days"}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">{shipping.address}, {shipping.city} – {shipping.pincode}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleContinue}
                    className="w-full py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl transition-colors text-sm shadow-lg shadow-blue-200"
                  >
                    Continue Shopping
                  </motion.button>
                  <Link
                    href="/"
                    className="text-sm text-gray-400 hover:text-gray-600 transition-colors py-1"
                  >
                    Back to Home
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main Checkout Layout ─────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress bar */}
        {step !== "success" && <ProgressBar step={step} />}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">

          {/* ── Left: Step Form ──────────────────────────────────────────── */}
          <div>
            <AnimatePresence mode="wait">

              {/* ══ STEP 1: SHIPPING ═══════════════════════════════════════ */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.22 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-[#EFF6FF] to-blue-50">
                    <h2 className="font-bold text-[#333333] flex items-center gap-2">
                      <MapPin size={16} className="text-[#2563EB]"/>
                      Shipping Details
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">Where should we deliver your stationery?</p>
                  </div>

                  <div ref={formRef as React.RefObject<HTMLDivElement>} className="p-6 space-y-4">
                    {/* Demo mode banner */}
                    {isDemoMode && (
                      <div className="flex items-center gap-3 px-4 py-3 bg-[#FACC15]/15 border border-[#FACC15]/50 rounded-xl text-sm">
                        <span className="text-lg">🧪</span>
                        <div>
                          <p className="font-bold text-[#92400E] text-xs">Demo Mode Active</p>
                          <p className="text-[#92400E]/80 text-[11px]">Form pre-filled with test data. Click "Continue" to proceed.</p>
                        </div>
                      </div>
                    )}
                    {/* Row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Full Name" required icon={User}
                        placeholder="e.g. Arjun Sharma"
                        value={shipping.name} error={errors.name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setShipping((s) => ({ ...s, name: e.target.value }))}
                      />
                      <Input
                        label="College / School Name" icon={GraduationCap}
                        placeholder="Optional"
                        value={shipping.school}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setShipping((s) => ({ ...s, school: e.target.value }))}
                      />
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Email Address" required icon={Mail} type="email"
                        placeholder="you@example.com"
                        value={shipping.email} error={errors.email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setShipping((s) => ({ ...s, email: e.target.value }))}
                      />
                      <Input
                        label="Mobile Number" required icon={Phone} type="tel"
                        placeholder="10-digit number"
                        value={shipping.phone} error={errors.phone}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setShipping((s) => ({ ...s, phone: e.target.value }))}
                      />
                    </div>

                    {/* Address */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Street Address <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Flat / House No., Street, Area, Landmark"
                        value={shipping.address}
                        onChange={(e) => setShipping((s) => ({ ...s, address: e.target.value }))}
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-[#333333] placeholder:text-gray-400 outline-none resize-none transition-all duration-150
                          ${errors.address
                            ? "border-red-300 bg-red-50/40 focus:ring-2 focus:ring-red-200 focus:border-red-400"
                            : "border-gray-200 bg-white focus:ring-2 focus:ring-blue-100 focus:border-[#2563EB]"}`}
                      />
                      {errors.address && (
                        <p className="text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle size={11}/>{errors.address}
                        </p>
                      )}
                    </div>

                    {/* Row 3 */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <Input
                        label="City" required
                        placeholder="e.g. Bengaluru"
                        value={shipping.city} error={errors.city}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setShipping((s) => ({ ...s, city: e.target.value }))}
                      />

                      {/* State select */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          State <span className="text-red-400">*</span>
                        </label>
                        <select
                          value={shipping.state}
                          onChange={(e) => setShipping((s) => ({ ...s, state: e.target.value }))}
                          className={`w-full px-4 py-3 rounded-xl border text-sm text-[#333333] outline-none transition-all duration-150 appearance-none bg-white
                            ${errors.state
                              ? "border-red-300 bg-red-50/40 focus:ring-2 focus:ring-red-200"
                              : "border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-[#2563EB]"}`}
                        >
                          <option value="">Select state</option>
                          {INDIAN_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                        </select>
                        {errors.state && (
                          <p className="text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle size={11}/>{errors.state}
                          </p>
                        )}
                      </div>

                      <Input
                        label="PIN Code" required
                        placeholder="6-digit PIN"
                        value={shipping.pincode} error={errors.pincode}
                        maxLength={6}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setShipping((s) => ({ ...s, pincode: e.target.value.replace(/\D/g, "") }))}
                      />
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold rounded-xl transition-colors shadow-lg shadow-blue-200"
                    >
                      Continue to Delivery <ChevronRight size={16}/>
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* ══ STEP 2: DELIVERY ═══════════════════════════════════════ */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.22 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-[#EFF6FF] to-blue-50">
                    <h2 className="font-bold text-[#333333] flex items-center gap-2">
                      <Truck size={16} className="text-[#2563EB]"/>
                      Delivery Method
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">How fast do you need your stationery?</p>
                  </div>

                  <div className="p-6 space-y-3">
                    {DELIVERY_OPTIONS.map((opt) => {
                      const cost = opt.id === "express" ? 99 : (totalPrice >= 500 ? 0 : 50);
                      const active = delivery === opt.id;
                      return (
                        <motion.button
                          key={opt.id}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setDelivery(opt.id)}
                          className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                            active
                              ? "border-[#2563EB] bg-[#EFF6FF]"
                              : "border-gray-200 bg-white hover:border-gray-300"
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            active ? "bg-[#2563EB] text-white" : "bg-gray-100 text-gray-500"
                          }`}>
                            {opt.icon}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-sm font-bold ${active ? "text-[#2563EB]" : "text-[#333333]"}`}>
                                {opt.label}
                              </span>
                              {opt.badge && (
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  opt.id === "express"
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-green-100 text-green-700"
                                }`}>
                                  {opt.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                              <Clock size={11}/> {opt.sub}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            {cost === 0
                              ? <span className="text-sm font-bold text-green-600">FREE</span>
                              : <span className="text-sm font-bold text-[#333333]">{RS}{cost}</span>}
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            active ? "border-[#2563EB]" : "border-gray-300"
                          }`}>
                            {active && <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB]"/>}
                          </div>
                        </motion.button>
                      );
                    })}

                    {/* Student tip */}
                    <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100 mt-4">
                      <Star size={15} className="text-amber-500 mt-0.5 shrink-0"/>
                      <p className="text-xs text-amber-700 leading-relaxed">
                        <span className="font-bold">Student Tip:</span> Planning for an exam next week? Choose Express Delivery to ensure your stationery arrives in time for your study sessions.
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-gray-100 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="flex items-center gap-1.5 px-4 py-2.5 text-sm text-gray-500 hover:text-[#333333] transition-colors font-medium"
                    >
                      <ChevronLeft size={15}/> Back
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold rounded-xl transition-colors shadow-lg shadow-blue-200"
                    >
                      Continue to Payment <ChevronRight size={16}/>
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* ══ STEP 3: PAYMENT ════════════════════════════════════════ */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.22 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-[#EFF6FF] to-blue-50">
                    <h2 className="font-bold text-[#333333] flex items-center gap-2">
                      <CreditCard size={16} className="text-[#2563EB]"/>
                      Payment Method
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">Choose how you&apos;d like to pay</p>
                  </div>

                  <div className="p-6 space-y-4">
                    {/* Method selector */}
                    <div className="space-y-2.5">
                      {PAYMENT_OPTIONS.map((opt) => {
                        const active = payment === opt.id;
                        return (
                          <motion.button
                            key={opt.id}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => { setPayment(opt.id); setPaymentError(""); }}
                            className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                              active ? "border-[#2563EB] bg-[#EFF6FF]" : "border-gray-200 bg-white hover:border-gray-300"
                            }`}
                          >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                              active ? "bg-[#2563EB] text-white" : "bg-gray-100 text-gray-500"
                            }`}>
                              {opt.icon}
                            </div>
                            <div className="flex-1">
                              <p className={`text-sm font-bold ${active ? "text-[#2563EB]" : "text-[#333333]"}`}>{opt.label}</p>
                              <p className="text-xs text-gray-400">{opt.sub}</p>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              active ? "border-[#2563EB]" : "border-gray-300"
                            }`}>
                              {active && <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB]"/>}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* UPI panel */}
                    <AnimatePresence mode="wait">
                      {payment === "upi" && (
                        <motion.div
                          key="upi"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="bg-gray-50 rounded-2xl p-5 space-y-4 border border-gray-100">
                            <div className="flex flex-col sm:flex-row items-center gap-6">
                              <div className="w-36 h-36 rounded-2xl overflow-hidden border-4 border-white shadow-lg shrink-0 bg-white p-2">
                                <MockQR/>
                              </div>
                              <div className="flex-1 space-y-3 text-center sm:text-left">
                                <p className="text-sm font-semibold text-[#333333]">Scan QR with any UPI app</p>
                                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                                  {["GPay","PhonePe","Paytm","BHIM"].map((app) => (
                                    <span key={app} className="px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-gray-600">
                                      {app}
                                    </span>
                                  ))}
                                </div>
                                <p className="text-xs text-gray-400">or enter UPI ID manually below</p>
                              </div>
                            </div>
                            <Input
                              label="Your UPI ID"
                              placeholder="yourname@upi"
                              value={upiId}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setUpiId(e.target.value); setPaymentError(""); }}
                            />
                          </div>
                        </motion.div>
                      )}

                      {/* Card panel */}
                      {payment === "card" && (
                        <motion.div
                          key="card"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="bg-gray-50 rounded-2xl p-5 space-y-4 border border-gray-100">
                            {/* Card preview */}
                            <div className="h-36 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] p-5 text-white relative overflow-hidden">
                              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/10"/>
                              <div className="absolute -bottom-8 -left-4 w-40 h-40 rounded-full bg-white/5"/>
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="text-[10px] font-semibold text-white/60 uppercase tracking-wide">The Study Desk</p>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                  <CreditCard size={16}/>
                                </div>
                              </div>
                              <p className="text-lg font-mono font-bold tracking-widest mt-3 text-white/90">
                                {cardData.number.replace(/\s/g,"").replace(/(.{4})/g,"$1 ").trim() || "•••• •••• •••• ••••"}
                              </p>
                              <div className="flex justify-between items-end mt-2">
                                <div>
                                  <p className="text-[9px] text-white/50 uppercase">Cardholder</p>
                                  <p className="text-xs font-semibold">{cardData.name || "YOUR NAME"}</p>
                                </div>
                                <div>
                                  <p className="text-[9px] text-white/50 uppercase">Expires</p>
                                  <p className="text-xs font-semibold">{cardData.expiry || "MM/YY"}</p>
                                </div>
                              </div>
                            </div>

                            <Input
                              label="Card Number"
                              placeholder="1234 5678 9012 3456"
                              value={cardData.number}
                              maxLength={19}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                const v = e.target.value.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
                                setCardData((d) => ({ ...d, number: v }));
                                setPaymentError("");
                              }}
                            />
                            <Input
                              label="Cardholder Name"
                              placeholder="Name as on card"
                              value={cardData.name}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setCardData((d) => ({ ...d, name: e.target.value })); setPaymentError(""); }}
                            />
                            <div className="grid grid-cols-2 gap-4">
                              <Input
                                label="Expiry Date"
                                placeholder="MM/YY"
                                value={cardData.expiry}
                                maxLength={5}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                  let v = e.target.value.replace(/\D/g,"");
                                  if (v.length >= 2) v = v.slice(0,2) + "/" + v.slice(2,4);
                                  setCardData((d) => ({ ...d, expiry: v }));
                                  setPaymentError("");
                                }}
                              />
                              <Input
                                label="CVV"
                                placeholder="•••"
                                type="password"
                                maxLength={4}
                                value={cardData.cvv}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setCardData((d) => ({ ...d, cvv: e.target.value.replace(/\D/g,"") })); setPaymentError(""); }}
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* COD panel */}
                      {payment === "cod" && (
                        <motion.div
                          key="cod"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="bg-green-50 rounded-2xl p-5 border border-green-100 flex items-start gap-3">
                            <CheckCircle2 size={18} className="text-green-500 mt-0.5 shrink-0"/>
                            <div>
                              <p className="text-sm font-semibold text-green-800">Cash on Delivery selected</p>
                              <p className="text-xs text-green-600 mt-1 leading-relaxed">
                                You can pay in cash when your order is delivered. Please keep exact change handy. Our delivery partner accepts cash only.
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Payment error */}
                    {paymentError && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-red-500 flex items-center gap-1.5 px-1"
                      >
                        <AlertCircle size={13}/> {paymentError}
                      </motion.p>
                    )}

                    {/* Security badges */}
                    <div className="flex items-center gap-3 pt-1 flex-wrap">
                      {["SSL Secured","PCI Compliant","256-bit Encryption"].map((t) => (
                        <span key={t} className="flex items-center gap-1 text-[11px] text-gray-400">
                          <ShieldCheck size={11} className="text-green-500"/>{t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                    <button
                      onClick={() => setStep(2)}
                      className="flex items-center gap-1.5 px-4 py-2.5 text-sm text-gray-500 hover:text-[#333333] transition-colors font-medium"
                    >
                      <ChevronLeft size={15}/> Back
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={handleNext}
                      className="flex items-center gap-2.5 px-8 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold rounded-xl transition-colors shadow-lg shadow-blue-200"
                    >
                      <ShieldCheck size={15}/>
                      Place Order
                    </motion.button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* ── Right: Order Summary ──────────────────────────────────────── */}
          <div className="lg:sticky lg:top-24">
            <OrderSummary deliveryCost={deliveryCost} />

            {/* Shipping address preview (visible on step 2+) */}
            {(step as number) >= 2 && shipping.name && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 bg-white rounded-2xl border border-gray-100 p-4 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={14} className="text-[#2563EB]"/>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Delivering to</p>
                    <p className="text-sm font-semibold text-[#333333]">{shipping.name}</p>
                    {shipping.school && <p className="text-xs text-gray-400">{shipping.school}</p>}
                    <p className="text-xs text-gray-400 mt-0.5">{shipping.address}</p>
                    <p className="text-xs text-gray-400">{shipping.city}, {shipping.state} – {shipping.pincode}</p>
                    <p className="text-xs text-gray-400">{shipping.phone}</p>
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs text-[#2563EB] hover:underline font-semibold shrink-0"
                  >
                    Edit
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
