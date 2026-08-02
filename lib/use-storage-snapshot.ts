"use client";

import { subscribeStorage } from "@/lib/storage";
import { useSyncExternalStore } from "react";

export function useStorageSnapshot<T>(
  getSnapshot: () => T,
  getServerSnapshot: () => T,
): T {
  return useSyncExternalStore(
    subscribeStorage,
    getSnapshot,
    getServerSnapshot,
  );
}
