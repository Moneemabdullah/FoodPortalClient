export enum OrderStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  COOKING = "COOKING",
  DELIVERING = "DELIVERING",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  updatedAt?: string;
  user?: { id: string; name?: string; email?: string };
  orderItems?: OrderItem[];
}

export interface OrderItem {
  id: string;
  orderId: string;
  mealId: string;
  quantity: number;
  price: number;
  meal?: { id: string; title: string; image?: string };
}

export interface CreateOrderInput {
  items: {
    mealId: string;
    quantity: number;
    price?: number;
  }[];
  totalAmount?: number;
}

export interface CreateOrderItemInput {
  orderId: string;
  mealId: string;
  quantity: number;
}
