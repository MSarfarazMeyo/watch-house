import { createStableSnapshotReader, EMPTY_ARRAY } from "@/lib/stable-snapshot";
import type { Order, Watch } from "@/lib/types";
import { authStore, orderStore, watchStore } from "./local";

export const getActiveWatchesSnapshot = createStableSnapshotReader(() =>
  watchStore.listActive(),
);

export const getWatchesSnapshot = createStableSnapshotReader(() =>
  watchStore.list(),
);

export const getOrdersSnapshot = createStableSnapshotReader(() =>
  orderStore.list(),
);

export const getAuthSnapshot = createStableSnapshotReader(() =>
  authStore.isAuthenticated(),
);

export function getServerEmptyWatches(): Watch[] {
  return EMPTY_ARRAY as Watch[];
}

export function getServerEmptyOrders(): Order[] {
  return EMPTY_ARRAY as Order[];
}

export function getServerAuth(): boolean {
  return false;
}
