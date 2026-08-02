"use client";

import { Button } from "@/components/ui/button";
import { SHOW_ADMIN_LOGIN } from "@/lib/auth/credentials";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCart } from "./cart-provider";

export function SiteHeader() {
  const { itemCount, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight" style={{ color: "hsl(var(--primary))" }}>
            Watch House
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={openCart}
            className="relative flex items-center gap-2"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart</span>
            {itemCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold text-white" style={{ backgroundColor: "hsl(43 74% 45%)" }}>
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
