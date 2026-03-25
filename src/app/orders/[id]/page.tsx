"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { orderService } from "@/services";
import { Order, OrderStatus } from "@/types";
import { Loader2, Clock, CheckCircle, XCircle, Truck, ChefHat, ArrowLeft } from "lucide-react";

export default function OrderDetailPage() {
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  const orderId = params.id as string;

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await orderService.getById(orderId);
        setOrder(res.data ?? null);
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  const getStatusSteps = () => {
    const steps = [
      { status: OrderStatus.PENDING, label: "Order Placed", icon: Clock },
      { status: OrderStatus.ACCEPTED, label: "Accepted", icon: CheckCircle },
      { status: OrderStatus.COOKING, label: "Preparing", icon: ChefHat },
      { status: OrderStatus.DELIVERING, label: "On the Way", icon: Truck },
      { status: OrderStatus.COMPLETED, label: "Delivered", icon: CheckCircle },
    ];
    return steps;
  };

  const getCurrentStepIndex = () => {
    if (!order) return -1;
    const statusOrder = [
      OrderStatus.PENDING,
      OrderStatus.ACCEPTED,
      OrderStatus.COOKING,
      OrderStatus.DELIVERING,
      OrderStatus.COMPLETED,
      OrderStatus.CANCELLED,
    ];
    return statusOrder.indexOf(order.status);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 pt-24 pb-12 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-base-200 pt-24 pb-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl text-gray-500">Order not found</p>
          <Link href="/orders" className="btn btn-primary mt-4">
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  const currentStep = getCurrentStepIndex();
  const steps = getStatusSteps();

  return (
    <div className="min-h-screen bg-base-200 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <Link href="/orders" className="btn btn-ghost mb-6">
          <ArrowLeft className="w-5 h-5" />
          Back to Orders
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body">
                <h2 className="card-title">Order #{order.id.slice(0, 8)}</h2>
                <p className="text-gray-500">
                  Placed on {new Date(order.createdAt).toLocaleString()}
                </p>
                <div className="divider"></div>
                <h3 className="font-semibold">Items</h3>
                {order.orderItems?.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 py-2">
                    <div className="w-12 h-12 bg-base-200 rounded-lg overflow-hidden">
                      {item.meal?.image ? (
                        <img
                          src={item.meal.image}
                          alt={item.meal.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.currentTarget;
                            target.style.display = "none";
                            target.nextElementSibling?.classList.remove("hidden");
                          }}
                        />
                      ) : null}
                      <div className={`w-full h-full flex items-center justify-center ${item.meal?.image ? "hidden" : ""}`}>
                        <span className="text-lg">🍽️</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{item.meal?.title || "Meal"}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card bg-base-100 shadow-lg sticky top-24">
              <div className="card-body">
                <h2 className="card-title">Order Status</h2>
                <div className="divider"></div>
                
                {order.status === OrderStatus.CANCELLED ? (
                  <div className="alert alert-error">
                    <XCircle className="w-5 h-5" />
                    <span>Order has been cancelled</span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {steps.map((step, index) => {
                      const Icon = step.icon;
                      const isCompleted = index < currentStep;
                      const isCurrent = index === currentStep;
                      const isPending = index > currentStep;

                      return (
                        <div key={step.status} className="flex items-center gap-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              isCompleted
                                ? "bg-green-500 text-white"
                                : isCurrent
                                ? "bg-primary text-white"
                                : "bg-base-200 text-gray-400"
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p
                              className={`font-semibold ${
                                isPending ? "text-gray-400" : ""
                              }`}
                            >
                              {step.label}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="divider"></div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span>${order.totalAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery</span>
                    <span>$2.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax</span>
                    <span>${(order.totalAmount * 0.1).toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="divider"></div>
                
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">
                    ${(order.totalAmount + 2 + order.totalAmount * 0.1).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
