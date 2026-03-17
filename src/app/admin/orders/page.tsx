"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store";
import { orderService } from "@/services";
import { Order, OrderStatus } from "@/types";
import { Loader2, Trash2 } from "lucide-react";

export default function AdminOrdersPage() {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await orderService.getAll({ limit: 100 });
        setOrders(res.data || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    try {
      await orderService.delete(id);
      setOrders(orders.filter(o => o.id !== id));
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  if (!user || user.role !== "ADMIN") {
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

        <div className="overflow-x-auto">
          <table className="table bg-base-100 shadow-lg">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User ID</th>
                <th>Status</th>
                <th>Total</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="font-mono text-sm">#{order.id.slice(0, 8)}</td>
                  <td className="font-mono text-sm">#{order.userId.slice(0, 8)}</td>
                  <td>
                    <span className={`badge ${
                      order.status === OrderStatus.COMPLETED ? "badge-success" :
                      order.status === OrderStatus.CANCELLED ? "badge-error" :
                      order.status === OrderStatus.PENDING ? "badge-warning" :
                      "badge-info"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="font-semibold">${order.totalAmount}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-ghost text-red-500"
                      onClick={() => handleDelete(order.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
