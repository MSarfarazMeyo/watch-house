import type {
  AdminSession,
  CreateOrderInput,
  CreateWatchInput,
  Order,
  OrderStatus,
  UpdateWatchInput,
  Watch,
} from "@/lib/types";

export type WatchStore = {
  list(): Watch[];
  listActive(): Watch[];
  get(id: string): Watch | null;
  create(input: CreateWatchInput): Watch;
  update(id: string, input: UpdateWatchInput): Watch | null;
  delete(id: string): boolean;
};

export type OrderStore = {
  list(): Order[];
  get(id: string): Order | null;
  create(input: CreateOrderInput): Order;
  updateStatus(id: string, status: OrderStatus): Order | null;
};

export type AuthStore = {
  login(email: string, password: string): boolean;
  logout(): void;
  getSession(): AdminSession | null;
  isAuthenticated(): boolean;
};
