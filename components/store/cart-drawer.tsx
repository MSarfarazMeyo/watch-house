"use client";

import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { watchStore } from "@/lib/storage";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "./cart-provider";
import { CheckoutDialog } from "./checkout-dialog";

export function CartDrawer() {
  const { isOpen, closeCart, resolveLines, setQty, removeItem, subtotal, lines } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const watches = watchStore.listActive();
  const resolved = resolveLines(watches);
  const total = subtotal(watches);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeCart(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" aria-hidden onClick={closeCart} />
      <aside
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-card shadow-2xl"
        role="dialog"
        aria-modal
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4" style={{ background: "hsl(var(--primary))" }}>
          <div className="flex items-center gap-2">
            <button type="button" onClick={closeCart} className="rounded-lg p-1 text-white/70 hover:text-white" aria-label="Close cart">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h2 className="text-base font-semibold text-white">Your Cart</h2>
          </div>
          <button type="button" onClick={closeCart} className="rounded-lg p-1 text-white/70 hover:text-white" aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                <ShoppingBag className="h-7 w-7 text-muted-foreground" />
              </div>
              <p className="font-medium text-foreground">Your cart is empty</p>
              <p className="text-sm text-muted-foreground">Add some watches to get started.</p>
              <Button variant="outline" size="sm" onClick={closeCart}>Continue Shopping</Button>
            </div>
          ) : (
            <ul className="space-y-3">
              {resolved.map((line) => (
                <li key={line.watchId} className="rounded-xl border border-border bg-background p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground leading-tight">{line.name}</p>
                    <p className="text-sm font-bold flex-shrink-0" style={{ color: "hsl(43 74% 45%)" }}>
                      {formatPrice(line.lineTotal)}
                    </p>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{formatPrice(line.price)} each</p>
                  <div className="mt-3 flex items-center justify-between">
                    {/* Qty controls */}
                    <div className="flex items-center gap-1 rounded-lg border border-border">
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-l-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        onClick={() => setQty(line.watchId, line.qty - 1)}
                        aria-label="Decrease"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{line.qty}</span>
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-r-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        onClick={() => setQty(line.watchId, line.qty + 1)}
                        aria-label="Increase"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                      onClick={() => removeItem(line.watchId)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <div className="border-t border-border bg-card px-5 py-4 space-y-3">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{lines.length} item{lines.length !== 1 ? "s" : ""}</span>
              <span className="font-bold text-base text-foreground">{formatPrice(total)}</span>
            </div>
            <Button
              className="w-full rounded-full font-semibold"
              style={{ backgroundColor: "hsl(43 74% 50%)", color: "white" }}
              onClick={() => setCheckoutOpen(true)}
            >
              Place Order
            </Button>
            <button type="button" onClick={closeCart} className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors">
              Continue Shopping
            </button>
          </div>
        )}
      </aside>

      <CheckoutDialog
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={() => { setCheckoutOpen(false); closeCart(); }}
      />
    </>
  );
}
