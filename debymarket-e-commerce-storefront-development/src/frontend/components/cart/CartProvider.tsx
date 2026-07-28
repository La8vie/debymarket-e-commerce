"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";

export type CartItem = {
  productId: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variant?: string;
};

type CartState = { items: CartItem[] };

type Action =
  | { type: "ADD"; item: CartItem }
  | { type: "REMOVE"; productId: number; variant?: string }
  | { type: "UPDATE_QTY"; productId: number; variant?: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; state: CartState };

const STORAGE_KEY = "debymarket:cart:v1";

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "HYDRATE":
      return action.state;
    case "ADD": {
      const idx = state.items.findIndex(
        (i) => i.productId === action.item.productId && i.variant === action.item.variant,
      );
      if (idx >= 0) {
        const next = [...state.items];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + action.item.quantity };
        return { items: next };
      }
      return { items: [...state.items, action.item] };
    }
    case "REMOVE":
      return {
        items: state.items.filter(
          (i) => !(i.productId === action.productId && i.variant === action.variant),
        ),
      };
    case "UPDATE_QTY":
      return {
        items: state.items
          .map((i) =>
            i.productId === action.productId && i.variant === action.variant
              ? { ...i, quantity: Math.max(1, action.quantity) }
              : i,
          )
          .filter((i) => i.quantity > 0),
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number, variant?: string) => void;
  updateQuantity: (productId: number, quantity: number, variant?: string) => void;
  clear: () => void;
  subtotal: number;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartState;
        if (parsed && Array.isArray(parsed.items)) {
          dispatch({ type: "HYDRATE", state: parsed });
        }
      }
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state, hydrated]);

  const addItem = useCallback((item: CartItem) => {
    dispatch({ type: "ADD", item });
    setIsOpen(true);
  }, []);
  const removeItem = useCallback((productId: number, variant?: string) => {
    dispatch({ type: "REMOVE", productId, variant });
  }, []);
  const updateQuantity = useCallback(
    (productId: number, quantity: number, variant?: string) => {
      dispatch({ type: "UPDATE_QTY", productId, quantity, variant });
    },
    [],
  );
  const clear = useCallback(() => dispatch({ type: "CLEAR" }), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);

  const subtotal = useMemo(
    () => state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [state.items],
  );
  const count = useMemo(
    () => state.items.reduce((s, i) => s + i.quantity, 0),
    [state.items],
  );

  const value: CartContextValue = {
    items: state.items,
    isOpen,
    open,
    close,
    toggle,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    subtotal,
    count,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
