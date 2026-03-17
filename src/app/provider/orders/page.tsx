"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store";
import { orderService } from "@/services";
import { Order, OrderStatus } from "@/types";
import { Loader2, Check, X } from "lucide-react";

export default function ProviderOrdersPage() {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const res = await orderService.getByProvider(user.id);
        setOrders(res.data || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  const handleUpdateStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await orderService.updateStatus(orderId, status);
      setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const getNextStatus = (current: OrderStatus): OrderStatus | null => {
    switch (current) {
      case OrderStatus.PENDING: return OrderStatus.ACCEPTED;
      case OrderStatus.ACCEPTED: return OrderStatus.COOKING;
      case OrderStatus.COOKING: return OrderStatus.DELIVERING;
      case OrderStatus.DELIVERING: return OrderStatus.COMPLETED;
      default: return null;
    }
  };

  if (!user || user.role !== "PROVIDER") {
    return (
      <div className="min-h-screen bg-base-200 pt-24 pb-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl text-gray-500">Access denied</p>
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
        <h1 className="text-3xl font-bold mb-8">Manage Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="card bg-base-100 shadow-lg">
                <div className="card-body">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg">Order #{order.id.slice(0, 8)}</h3>
                        <span className={`badge ${
                          order.status === OrderStatus.COMPLETED ? "badge-success" :
                          order.status === OrderStatus.CANCELLED ? "badge-error" :
                          "badge-warning"
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {order.orderItems?.length || 0} items - ${order.totalAmount}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {getNextStatus(order.status) && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleUpdateStatus(order.id, getNextStatus(order.status)!)}
                        >
                          <Check className="w-4 h-4" />
                          {getNextStatus(order.status)?.replace("_", " ")}
                        </button>
                      )}
                      {order.status !== OrderStatus.COMPLETED && order.status !== OrderStatus.CANCELLED && (
                        <button
                          className="btn btn-error btn-sm"
                          onClick={() => handleUpdateStatus(order.id, OrderStatus.CANCELLED)}
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="divider"></div>
                  <div className="space-y-2">
                    {order.orderItems?.map((item) => (
                      <div key={item.id} className="flex items-center gap-4">
                        <span className="font-semibold">{item.meal?.title}</span>
                        <span className="text-gray-500">x{item.quantity}</span>
                        <span className="ml-auto">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
