"use client";

import {
  getOrdersSnapshot,
  getServerEmptyOrders,
  getServerEmptyWatches,
  getWatchesSnapshot,
} from "@/lib/storage/snapshots";
import { subscribeStorage } from "@/lib/storage";
import type { OrderStatus } from "@/lib/types";
import { Ban, CheckCircle, Clock, List, Package, Truck } from "lucide-react";
import { useMemo, useSyncExternalStore } from "react";

const STATUSES: OrderStatus[] = ["pending", "confirmed", "shipped", "cancelled"];

const cardMeta: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  Pending:         { icon: Clock,        color: "hsl(38 92% 50%)",  bg: "hsl(38 92% 50% / 0.1)" },
  Confirmed:       { icon: CheckCircle,  color: "hsl(142 71% 45%)", bg: "hsl(142 71% 45% / 0.1)" },
  Shipped:         { icon: Truck,        color: "hsl(217 91% 60%)", bg: "hsl(217 91% 60% / 0.1)" },
  Cancelled:       { icon: Ban,          color: "hsl(0 84% 60%)",   bg: "hsl(0 84% 60% / 0.1)" },
  "Active listings": { icon: Package,   color: "hsl(43 74% 50%)",  bg: "hsl(43 74% 50% / 0.1)" },
  "Total listings":  { icon: List,      color: "hsl(224 64% 50%)", bg: "hsl(224 64% 50% / 0.1)" },
};

export default function AdminDashboardPage() {
  const orders = useSyncExternalStore(subscribeStorage, getOrdersSnapshot, getServerEmptyOrders);
  const watches = useSyncExternalStore(subscribeStorage, getWatchesSnapshot, getServerEmptyWatches);

  const counts = useMemo(() => {
    const next: Record<OrderStatus, number> = { pending: 0, confirmed: 0, shipped: 0, cancelled: 0 };
    for (const o of orders) next[o.status]++;
    return next;
  }, [orders]);

  const activeListings = watches.filter((w) => w.active).length;

  const cards = [
    ...STATUSES.map((s) => ({ label: s.charAt(0).toUpperCase() + s.slice(1), value: counts[s] })),
    { label: "Active listings", value: activeListings },
    { label: "Total listings", value: watches.length },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">Overview of your store.</p>
      <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {cards.map((card) => {
          const meta = cardMeta[card.label];
          const Icon = meta.icon;
          return (
            <li
              key={card.label}
              className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground">{card.label}</p>
                <div className="flex h-9 w-9 items-center justify-center rounded-full" style={{ backgroundColor: meta.bg }}>
                  <Icon className="h-4 w-4" style={{ color: meta.color }} />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight" style={{ color: meta.color }}>
                {card.value}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
