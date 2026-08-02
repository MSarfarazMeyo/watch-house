import {
  DEFAULT_ADMIN_EMAIL,
  DEFAULT_ADMIN_PASSWORD,
} from "@/lib/auth/credentials";
import { DEFAULT_WATCHES } from "@/lib/seed/default-watches";
import type {
  AdminSession,
  CreateOrderInput,
  CreateWatchInput,
  Order,
  OrderStatus,
  UpdateWatchInput,
  Watch,
} from "@/lib/types";
import type { AuthStore, OrderStore, WatchStore } from "./interfaces";

const KEYS = {
  watches: "watch-house:watches",
  orders: "watch-house:orders",
  session: "watch-house:session",
  seeded: "watch-house:seeded",
} as const;

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const listeners = new Set<() => void>();

export function subscribeStorage(onStoreChange: () => void): () => void {
  listeners.add(onStoreChange);
  return () => listeners.delete(onStoreChange);
}

function notifyStorageChange(): void {
  listeners.forEach((listener) => listener());
}

function writeJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  localStorage.setItem(key, JSON.stringify(value));
  notifyStorageChange();
}

function generateId(): string {
  if (isBrowser() && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function ensureSeed(): void {
  if (!isBrowser()) return;
  if (localStorage.getItem(KEYS.seeded)) return;

  const watches: Watch[] = DEFAULT_WATCHES.map((w) => ({
    ...w,
    id: generateId(),
  }));
  writeJson(KEYS.watches, watches);
  writeJson(KEYS.orders, [] as Order[]);
  localStorage.setItem(KEYS.seeded, "1");
  notifyStorageChange();
}

const watchStore: WatchStore = {
  list() {
    return readJson<Watch[]>(KEYS.watches, []);
  },
  listActive() {
    return watchStore.list().filter((w) => w.active);
  },
  get(id) {
    return watchStore.list().find((w) => w.id === id) ?? null;
  },
  create(input: CreateWatchInput) {
    const watch: Watch = { ...input, id: generateId() };
    const all = watchStore.list();
    all.push(watch);
    writeJson(KEYS.watches, all);
    return watch;
  },
  update(id, input: UpdateWatchInput) {
    const all = watchStore.list();
    const idx = all.findIndex((w) => w.id === id);
    if (idx === -1) return null;
    all[idx] = { ...all[idx], ...input };
    writeJson(KEYS.watches, all);
    return all[idx];
  },
  delete(id) {
    const all = watchStore.list();
    const next = all.filter((w) => w.id !== id);
    if (next.length === all.length) return false;
    writeJson(KEYS.watches, next);
    return true;
  },
};

const orderStore: OrderStore = {
  list() {
    const orders = readJson<Order[]>(KEYS.orders, []);
    return [...orders].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },
  get(id) {
    return orderStore.list().find((o) => o.id === id) ?? null;
  },
  create(input: CreateOrderInput) {
    const order: Order = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      status: "pending",
      ...input,
    };
    const all = readJson<Order[]>(KEYS.orders, []);
    all.push(order);
    writeJson(KEYS.orders, all);
    return order;
  },
  updateStatus(id, status: OrderStatus) {
    const all = readJson<Order[]>(KEYS.orders, []);
    const idx = all.findIndex((o) => o.id === id);
    if (idx === -1) return null;
    all[idx] = { ...all[idx], status };
    writeJson(KEYS.orders, all);
    return all[idx];
  },
};

const authStore: AuthStore = {
  login(email, password) {
    if (!isBrowser()) return false;
    if (email !== DEFAULT_ADMIN_EMAIL || password !== DEFAULT_ADMIN_PASSWORD) {
      return false;
    }
    const session: AdminSession = {
      email,
      expiresAt: Date.now() + SESSION_TTL_MS,
    };
    writeJson(KEYS.session, session);
    return true;
  },
  logout() {
    if (!isBrowser()) return;
    localStorage.removeItem(KEYS.session);
    notifyStorageChange();
  },
  getSession() {
    const session = readJson<AdminSession | null>(KEYS.session, null);
    if (!session) return null;
    if (session.expiresAt < Date.now()) {
      authStore.logout();
      return null;
    }
    return session;
  },
  isAuthenticated() {
    return authStore.getSession() !== null;
  },
};

export { authStore, orderStore, watchStore };
