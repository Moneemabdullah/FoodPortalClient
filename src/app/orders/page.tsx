"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store";
import { orderService } from "@/services";
import { Order, OrderStatus } from "@/types";
import { Loader2, Clock, CheckCircle, XCircle, Truck, ChefHat } from "lucide-react";

export default function OrdersPage() {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const res = await orderService.getAll({ userId: user.id });
        setOrders(res.data || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING:
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case OrderStatus.ACCEPTED:
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case OrderStatus.COOKING:
        return <ChefHat className="w-5 h-5 text-orange-500" />;
      case OrderStatus.DELIVERING:
        return <Truck className="w-5 h-5 text-purple-500" />;
      case OrderStatus.COMPLETED:
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case OrderStatus.CANCELLED:
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: OrderStatus) => {
    const badges: Record<OrderStatus, string> = {
      [OrderStatus.PENDING]: "badge-warning",
      [OrderStatus.ACCEPTED]: "badge-info",
      [OrderStatus.COOKING]: "badge-warning",
      [OrderStatus.DELIVERING]: "badge-primary",
      [OrderStatus.COMPLETED]: "badge-success",
      [OrderStatus.CANCELLED]: "badge-error",
    };
    return badges[status] || "badge-ghost";
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-base-200 pt-24 pb-12">
        <div className="container mx-auto px-4 text-center py-16">
          <p className="text-xl text-gray-500">Please sign in to view your orders</p>
          <Link href="/login" className="btn btn-primary mt-4">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 pt-24 pb-12 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No orders yet</p>
            <Link href="/meals" className="btn btn-primary mt-4">
              Browse Meals
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/orders/${order.id}`}
                className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow block"
              >
                <div className="card-body">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg">Order #{order.id.slice(0, 8)}</h3>
                        <span className={`badge ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {order.orderItems?.length || 0} items
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      {getStatusIcon(order.status)}
                      <div className="text-right">
                        <p className="font-bold text-xl text-primary">
                          ${order.totalAmount}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
