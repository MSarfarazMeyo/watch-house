"use client";

import {
  getActiveWatchesSnapshot,
  getServerEmptyWatches,
} from "@/lib/storage/snapshots";
import { subscribeStorage } from "@/lib/storage";
import { useSyncExternalStore } from "react";
import { ProductCard } from "./product-card";

export function Catalog() {
  const watches = useSyncExternalStore(
    subscribeStorage,
    getActiveWatchesSnapshot,
    getServerEmptyWatches,
  );

  return (
    <section id="catalog" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 text-center sm:mb-10">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Our collection
        </h2>
        <p className="mt-2 text-muted">
          Curated timepieces, shipped with care.
        </p>
      </div>
      {watches.length === 0 ? (
        <p className="text-center text-muted">No watches available right now.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {watches.map((watch) => (
            <li key={watch.id}>
              <ProductCard watch={watch} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
