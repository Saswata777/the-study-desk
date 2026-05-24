"use client";
import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useRef,
} from "react";
import { Product } from "@/lib/products";

// ── Toast shape ───────────────────────────────────────────────────────────────
export interface Toast {
  id: string;
  product: Product;
  quantity: number; // total qty now in cart for this product
}

// ── State / Actions ───────────────────────────────────────────────────────────
type ToastAction =
  | { type: "ADD"; toast: Toast }
  | { type: "REMOVE"; id: string };

function toastReducer(state: Toast[], action: ToastAction): Toast[] {
  switch (action.type) {
    case "ADD":
      // Replace an existing toast for the same product so it doesn't stack
      return [
        ...state.filter((t) => t.product.id !== action.toast.product.id),
        action.toast,
      ];
    case "REMOVE":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────────────────────────
interface ToastContextValue {
  toasts: Toast[];
  showToast: (product: Product, quantity: number) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, dispatch] = useReducer(toastReducer, []);
  const timers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const dismissToast = useCallback((id: string) => {
    dispatch({ type: "REMOVE", id });
    const t = timers.current.get(id);
    if (t) { clearTimeout(t); timers.current.delete(id); }
  }, []);

  const showToast = useCallback(
    (product: Product, quantity: number) => {
      const id = `toast-${product.id}`;

      // Clear any existing auto-dismiss timer for this product
      const prev = timers.current.get(id);
      if (prev) { clearTimeout(prev); timers.current.delete(id); }

      dispatch({ type: "ADD", toast: { id, product, quantity } });

      // Auto-dismiss after 3 s
      const timer = setTimeout(() => {
        dispatch({ type: "REMOVE", id });
        timers.current.delete(id);
      }, 3000);
      timers.current.set(id, timer);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ toasts, showToast, dismissToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
