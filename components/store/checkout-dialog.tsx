"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/format";
import { orderStore, watchStore } from "@/lib/storage";
import { CheckCircle } from "lucide-react";
import { useState } from "react";
import { useCart } from "./cart-provider";

type Props = { open: boolean; onClose: () => void; onSuccess: () => void };

export function CheckoutDialog({ open, onClose, onSuccess }: Props) {
  const { lines, toOrderItems, clearCart, subtotal } = useCart();
  const watches = watchStore.listActive();
  const total = subtotal(watches);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [altPhone, setAltPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const resetForm = () => {
    setName(""); setEmail(""); setPhone(""); setAltPhone(""); setAddress("");
    setError(""); setOrderId(null);
  };

  const handleClose = () => { resetForm(); onClose(); };

  const validate = () => {
    if (!name.trim()) return "Name is required.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "A valid email is required.";
    if (!phone.trim() || phone.trim().length < 7) return "A valid phone number is required.";
    if (!address.trim()) return "Delivery address is required.";
    if (lines.length === 0) return "Your cart is empty.";
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = validate();
    if (msg) { setError(msg); return; }
    setSubmitting(true);
    setError("");
    const order = orderStore.create({
      customerName: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      altPhone: altPhone.trim() || undefined,
      address: address.trim(),
      items: toOrderItems(watches),
    });
    clearCart();
    setOrderId(order.id);
    setSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" aria-hidden onClick={handleClose} />
      <div
        className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
        role="dialog" aria-modal aria-labelledby="checkout-title"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-border" style={{ background: "hsl(var(--primary))" }}>
          <h2 id="checkout-title" className="text-lg font-semibold text-white">Checkout</h2>
          <div className="mt-1 flex items-center justify-between">
            <p className="text-sm" style={{ color: "hsl(0 0% 100% / 0.6)" }}>{lines.length} item{lines.length !== 1 ? "s" : ""}</p>
            <p className="text-base font-bold" style={{ color: "hsl(43 74% 60%)" }}>{formatPrice(total)}</p>
          </div>
        </div>

        <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
          {orderId ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: "hsl(142 71% 45% / 0.1)" }}>
                <CheckCircle className="h-8 w-8" style={{ color: "hsl(142 71% 45%)" }} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Order Placed!</h3>
              <p className="text-sm text-muted-foreground">Thank you. Your order reference:</p>
              <p className="rounded-lg bg-muted px-3 py-1.5 font-mono text-xs break-all">{orderId}</p>
              <Button className="mt-2 w-full rounded-full" style={{ backgroundColor: "hsl(43 74% 50%)", color: "white" }} onClick={() => { resetForm(); onSuccess(); }}>
                Continue Shopping
              </Button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <Label htmlFor="co-name">Full Name</Label>
                <Input id="co-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Muhammad Ali" required />
              </div>
              <div>
                <Label htmlFor="co-email">Email</Label>
                <Input id="co-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="ali@example.com" required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="co-phone">Phone</Label>
                  <Input id="co-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="03XX-XXXXXXX" required />
                </div>
                <div>
                  <Label htmlFor="co-alt-phone">Alt. Phone <span className="text-muted-foreground">(optional)</span></Label>
                  <Input id="co-alt-phone" type="tel" value={altPhone} onChange={(e) => setAltPhone(e.target.value)} placeholder="03XX-XXXXXXX" />
                </div>
              </div>
              <div>
                <Label htmlFor="co-address">Delivery Address</Label>
                <Input id="co-address" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="House #, Street, City, Province" required />
              </div>
              {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
              <div className="flex gap-2 pt-1">
                <Button type="button" variant="outline" className="flex-1" onClick={handleClose}>Cancel</Button>
                <Button type="submit" className="flex-1 rounded-full font-semibold" style={{ backgroundColor: "hsl(43 74% 50%)", color: "white" }} disabled={submitting}>
                  {submitting ? "Placing…" : "Place Order"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
