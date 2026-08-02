"use client";

import type { CartLine, OrderItem, Watch } from "@/lib/types";
import { createStableSnapshotReader, EMPTY_ARRAY } from "@/lib/stable-snapshot";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

const CART_KEY = "watch-house:cart";

type CartContextValue = {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (watchId: string) => void;
  setQty: (watchId: string, qty: number) => void;
  removeItem: (watchId: string) => void;
  clearCart: () => void;
  itemCount: number;
  resolveLines: (watches: Watch[]) => Array<CartLine & Watch & { lineTotal: number }>;
  subtotal: (watches: Watch[]) => number;
  toOrderItems: (watches: Watch[]) => OrderItem[];
};

const CartContext = createContext<CartContextValue | null>(null);

function readCart(): CartLine[] {
  if (typeof window === "undefined") return EMPTY_ARRAY as CartLine[];
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return EMPTY_ARRAY as CartLine[];
    const parsed = JSON.parse(raw) as CartLine[];
    return parsed.length === 0 ? (EMPTY_ARRAY as CartLine[]) : parsed;
  } catch {
    return EMPTY_ARRAY as CartLine[];
  }
}

const getCartSnapshot = createStableSnapshotReader(readCart);

function getCartServerSnapshot(): CartLine[] {
  return EMPTY_ARRAY as CartLine[];
}

const cartListeners = new Set<() => void>();

function subscribeCart(onChange: () => void) {
  cartListeners.add(onChange);
  return () => cartListeners.delete(onChange);
}

function persistCart(lines: CartLine[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_KEY, JSON.stringify(lines));
  cartListeners.forEach((l) => l());
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((watchId: string) => {
    const prev = readCart();
    const existing = prev.find((l) => l.watchId === watchId);
    const updated = existing
      ? prev.map((l) =>
          l.watchId === watchId ? { ...l, qty: l.qty + 1 } : l,
        )
      : [...prev, { watchId, qty: 1 }];
    persistCart(updated);
    setIsOpen(true);
  }, []);

  const setQty = useCallback((watchId: string, qty: number) => {
    const prev = readCart();
    const updated =
      qty < 1
        ? prev.filter((l) => l.watchId !== watchId)
        : prev.map((l) => (l.watchId === watchId ? { ...l, qty } : l));
    persistCart(updated);
  }, []);

  const removeItem = useCallback((watchId: string) => {
    persistCart(readCart().filter((l) => l.watchId !== watchId));
  }, []);

  const clearCart = useCallback(() => {
    persistCart([]);
  }, []);

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty, 0),
    [lines],
  );

  const resolveLines = useCallback(
    (watches: Watch[]) => {
      return lines
        .map((line) => {
          const watch = watches.find((w) => w.id === line.watchId);
          if (!watch) return null;
          return {
            ...line,
            ...watch,
            lineTotal: watch.price * line.qty,
          };
        })
        .filter(Boolean) as Array<CartLine & Watch & { lineTotal: number }>;
    },
    [lines],
  );

  const subtotal = useCallback(
    (watches: Watch[]) =>
      resolveLines(watches).reduce((sum, l) => sum + l.lineTotal, 0),
    [resolveLines],
  );

  const toOrderItems = useCallback(
    (watches: Watch[]): OrderItem[] =>
      resolveLines(watches).map((l) => ({
        watchId: l.watchId,
        name: l.name,
        price: l.price,
        qty: l.qty,
      })),
    [resolveLines],
  );

  const value: CartContextValue = {
    lines,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addItem,
    setQty,
    removeItem,
    clearCart,
    itemCount,
    resolveLines,
    subtotal,
    toOrderItems,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
