"use client";
import React, { createContext, useContext, useReducer, useCallback } from "react";
import { Product } from "@/lib/products";
import { getEffectiveUnitPrice, getActiveTier } from "@/lib/productMeta";

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD"; product: Product }
  | { type: "ADD_BULK"; product: Product; qty: number }
  | { type: "REMOVE"; id: number }
  | { type: "INCREMENT"; id: number }
  | { type: "DECREMENT"; id: number }
  | { type: "CLEAR" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((i) => i.id === action.product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...action.product, quantity: 1 }] };
    }
    case "ADD_BULK": {
      const existing = state.items.find((i) => i.id === action.product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.product.id
              ? { ...i, quantity: i.quantity + action.qty }
              : i
          ),
        };
      }
      return {
        items: [...state.items, { ...action.product, quantity: action.qty }],
      };
    }
    case "REMOVE":
      return { items: state.items.filter((i) => i.id !== action.id) };
    case "INCREMENT":
      return {
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      };
    case "DECREMENT":
      return {
        items: state.items
          .map((i) =>
            i.id === action.id ? { ...i, quantity: i.quantity - 1 } : i
          )
          .filter((i) => i.quantity > 0),
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  totalPrice: number;      // after bulk discounts
  originalPrice: number;   // before any discounts
  totalSavings: number;    // how much was saved
  addToCart: (product: Product) => void;
  addBulkToCart: (product: Product, qty: number) => void;
  removeFromCart: (id: number) => void;
  increment: (id: number) => void;
  decrement: (id: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addToCart = useCallback(
    (product: Product) => dispatch({ type: "ADD", product }),
    []
  );
  const addBulkToCart = useCallback(
    (product: Product, qty: number) =>
      dispatch({ type: "ADD_BULK", product, qty }),
    []
  );
  const removeFromCart = useCallback(
    (id: number) => dispatch({ type: "REMOVE", id }),
    []
  );
  const increment = useCallback(
    (id: number) => dispatch({ type: "INCREMENT", id }),
    []
  );
  const decrement = useCallback(
    (id: number) => dispatch({ type: "DECREMENT", id }),
    []
  );
  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const totalCount    = state.items.reduce((s, i) => s + i.quantity, 0);
  const originalPrice = state.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalPrice    = state.items.reduce(
    (s, i) => s + getEffectiveUnitPrice(i.price, i.quantity) * i.quantity,
    0
  );
  const totalSavings  = originalPrice - totalPrice;

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        totalCount,
        totalPrice,
        originalPrice,
        totalSavings,
        addToCart,
        addBulkToCart,
        removeFromCart,
        increment,
        decrement,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

// Re-export helpers so consumers don't need to import from productMeta directly
export { getEffectiveUnitPrice, getActiveTier };
