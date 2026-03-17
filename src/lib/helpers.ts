import { OrderStatus } from "@/types";

export function getStatusColor(status: OrderStatus): string {
  const colors: Record<OrderStatus, string> = {
    [OrderStatus.PENDING]: "warning",
    [OrderStatus.ACCEPTED]: "info",
    [OrderStatus.COOKING]: "warning",
    [OrderStatus.DELIVERING]: "primary",
    [OrderStatus.COMPLETED]: "success",
    [OrderStatus.CANCELLED]: "error",
  };
  return colors[status] || "ghost";
}

export function getStatusLabel(status: OrderStatus): string {
  return status.replace("_", " ");
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}
