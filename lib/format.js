export function inr(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

export function when(iso) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function homeFor(role) {
  if (role === "buyer") return "/buyer";
  if (role === "admin") return "/admin";
  return "/farmer";
}

export const ORDER_FLOW = ["placed", "accepted", "packed", "shipped", "delivered"];

export function orderLabel(status) {
  const labels = {
    placed: "Placed",
    accepted: "Accepted",
    packed: "Packed",
    shipped: "In transit",
    delivered: "Delivered",
    rejected: "Declined",
    cancelled: "Cancelled",
  };
  return labels[status] || status;
}
