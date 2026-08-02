export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function orderTotal(order: { items: { price: number; qty: number }[] }) {
  return order.items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}
