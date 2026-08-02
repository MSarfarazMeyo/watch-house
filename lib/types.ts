export type OrderStatus = "pending" | "confirmed" | "shipped" | "cancelled";

export type Watch = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  active: boolean;
  features?: string[];
};

export type OrderItem = {
  watchId: string;
  name: string;
  price: number;
  qty: number;
};

export type Order = {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  altPhone?: string;
  address: string;
  items: OrderItem[];
  status: OrderStatus;
};

export type CartLine = {
  watchId: string;
  qty: number;
};

export type AdminSession = {
  email: string;
  expiresAt: number;
};

export type CreateWatchInput = Omit<Watch, "id">;
export type UpdateWatchInput = Partial<Omit<Watch, "id">>;

export type CreateOrderInput = {
  customerName: string;
  email: string;
  phone: string;
  altPhone?: string;
  address: string;
  items: OrderItem[];
};
