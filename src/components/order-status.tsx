"use client";

import { Order, OrderStatus } from "@/types/order";
import { Clock, CheckCircle, XCircle, Truck, ChefHat, LucideIcon } from "lucide-react";

interface OrderStatusBadgeProps {
  status: OrderStatus;
  showIcon?: boolean;
}

export function OrderStatusBadge({ status, showIcon = true }: OrderStatusBadgeProps) {
  const config: Record<OrderStatus, { label: string; className: string; icon: LucideIcon }> = {
    [OrderStatus.PENDING]: {
      label: "Pending",
      className: "badge-warning",
      icon: Clock,
    },
    [OrderStatus.ACCEPTED]: {
      label: "Accepted",
      className: "badge-info",
      icon: CheckCircle,
    },
    [OrderStatus.COOKING]: {
      label: "Cooking",
      className: "badge-warning",
      icon: ChefHat,
    },
    [OrderStatus.DELIVERING]: {
      label: "Delivering",
      className: "badge-primary",
      icon: Truck,
    },
    [OrderStatus.COMPLETED]: {
      label: "Completed",
      className: "badge-success",
      icon: CheckCircle,
    },
    [OrderStatus.CANCELLED]: {
      label: "Cancelled",
      className: "badge-error",
      icon: XCircle,
    },
  };

  const { label, className, icon: Icon } = config[status] || config[OrderStatus.PENDING];

  return (
    <span className={`badge ${className}`}>
      {showIcon && <Icon className="w-3 h-3 mr-1" />}
      {label}
    </span>
  );
}

interface OrderCardProps {
  order: Order;
  onClick?: () => void;
}

export function OrderCard({ order, onClick }: OrderCardProps) {
  return (
    <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow cursor-pointer" onClick={onClick}>
      <div className="card-body">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-bold text-lg">Order #{order.id.slice(0, 8)}</h3>
              <OrderStatusBadge status={order.status} />
            </div>
            <p className="text-gray-500 text-sm">
              {new Date(order.createdAt).toLocaleString()}
            </p>
            <p className="text-gray-500 text-sm">
              {order.orderItems?.length || 0} items
            </p>
          </div>
          <div className="text-right">
            <p className="font-bold text-xl text-primary">
              ${order.totalAmount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
