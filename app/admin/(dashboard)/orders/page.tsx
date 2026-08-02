"use client";

import { Badge } from "@/components/ui/badge";
import { formatDate, formatPrice, orderTotal } from "@/lib/format";
import {
  getOrdersSnapshot,
  getServerEmptyOrders,
} from "@/lib/storage/snapshots";
import { orderStore, subscribeStorage } from "@/lib/storage";
import type { OrderStatus } from "@/lib/types";
import { ShoppingBag } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

const STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "cancelled",
];

function statusVariant(status: OrderStatus): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "pending": return "outline";
    case "confirmed": return "default";
    case "shipped": return "secondary";
    case "cancelled": return "destructive";
  }
}

export default function AdminOrdersPage() {
  const orders = useSyncExternalStore(
    subscribeStorage,
    getOrdersSnapshot,
    getServerEmptyOrders,
  );
  const [expanded, setExpanded] = useState<string | null>(null);

  const updateStatus = (id: string, status: OrderStatus) => {
    orderStore.updateStatus(id, status);
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
      <p className="mt-1 text-sm text-muted">View and update order status.</p>

      {orders.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <ShoppingBag className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="text-base font-semibold text-foreground">No orders yet</p>
          <p className="text-sm text-muted-foreground">When customers place orders, they'll appear here.</p>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {orders.map((order) => (
            <li
              key={order.id}
              className="rounded-xl border border-border bg-card p-4 shadow-sm"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-medium">{order.customerName}</p>
                  <p className="text-sm text-muted-foreground">{order.email}</p>
                  <p className="text-sm text-muted-foreground">{order.phone}{order.altPhone ? ` / ${order.altPhone}` : ""}</p>
                  <p className="text-sm text-muted-foreground">{order.address}</p>
                  <p className="mt-1 text-xs text-muted">
                    {formatDate(order.createdAt)}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <span className="font-semibold">
                    {formatPrice(orderTotal(order))}
                  </span>
                  <Badge variant={statusVariant(order.status)}>{order.status}</Badge>
                  <label className="flex items-center gap-2 text-sm">
                    <span className="text-muted">Status</span>
                    <select
                      className="min-h-9 rounded-lg border border-border bg-background px-2 text-sm"
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order.id, e.target.value as OrderStatus)
                      }
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
              <button
                type="button"
                className="mt-3 text-sm font-medium text-accent hover:underline"
                onClick={() =>
                  setExpanded(expanded === order.id ? null : order.id)
                }
              >
                {expanded === order.id ? "Hide items" : "View items"}
              </button>
              {expanded === order.id && (
                <ul className="mt-2 space-y-1 border-t border-border pt-3 text-sm">
                  {order.items.map((item, idx) => (
                    <li key={`${item.watchId}-${idx}`} className="flex justify-between">
                      <span>
                        {item.name} × {item.qty}
                      </span>
                      <span>{formatPrice(item.price * item.qty)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
