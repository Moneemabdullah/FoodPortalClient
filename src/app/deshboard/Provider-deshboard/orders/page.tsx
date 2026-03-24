"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { orderService } from "@/services";
import { useAuthStore } from "@/store";
import { Order, OrderStatus } from "@/types";
import { Check, Loader2, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProviderOrdersPage() {
    const { user } = useAuthStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState<string | null>(null);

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
        setUpdating(orderId + status);
        try {
            await orderService.updateStatus(orderId, status);
            setOrders(
                orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
            );
        } catch (error) {
            console.error("Error updating status:", error);
        } finally {
            setUpdating(null);
        }
    };

    const getNextStatus = (current: OrderStatus): OrderStatus | null => {
        switch (current) {
            case OrderStatus.PENDING:
                return OrderStatus.ACCEPTED;
            case OrderStatus.ACCEPTED:
                return OrderStatus.COOKING;
            case OrderStatus.COOKING:
                return OrderStatus.DELIVERING;
            case OrderStatus.DELIVERING:
                return OrderStatus.COMPLETED;
            default:
                return null;
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
            </div>
        );
    }

    const getStatusVariant = (status: OrderStatus) => {
        if (status === OrderStatus.COMPLETED) return "default";
        if (status === OrderStatus.CANCELLED) return "destructive";
        if (status === OrderStatus.PENDING) return "secondary";
        return "outline";
    };

    return (
        <>
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900">
                    Manage Orders
                </h1>
                <p className="text-gray-600 mt-2">
                    Process incoming customer orders efficiently.
                </p>
            </div>

            {orders.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center text-gray-500">
                        No orders yet
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <Card key={order.id}>
                            <CardHeader>
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div>
                                        <CardTitle className="flex items-center gap-2">
                                            <span>
                                                Order #{order.id.slice(0, 8)}
                                            </span>
                                            <Badge
                                                variant={getStatusVariant(
                                                    order.status,
                                                )}
                                            >
                                                {order.status}
                                            </Badge>
                                        </CardTitle>
                                        <p className="text-sm text-gray-500 mt-2">
                                            {new Date(
                                                order.createdAt,
                                            ).toLocaleString()}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {order.orderItems?.length || 0}{" "}
                                            items - $
                                            {Number(order.totalAmount).toFixed(
                                                2,
                                            )}
                                        </p>
                                    </div>

                                    <div className="flex gap-2">
                                        {getNextStatus(order.status) && (
                                            <Button
                                                size="sm"
                                                onClick={() =>
                                                    handleUpdateStatus(
                                                        order.id,
                                                        getNextStatus(
                                                            order.status,
                                                        )!,
                                                    )
                                                }
                                                disabled={
                                                    updating ===
                                                    order.id +
                                                        getNextStatus(
                                                            order.status,
                                                        )!
                                                }
                                            >
                                                {updating ===
                                                order.id +
                                                    getNextStatus(
                                                        order.status,
                                                    )! ? (
                                                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                                ) : (
                                                    <Check className="h-4 w-4 mr-2" />
                                                )}
                                                {getNextStatus(
                                                    order.status,
                                                )?.replace("_", " ")}
                                            </Button>
                                        )}
                                        {order.status !==
                                            OrderStatus.COMPLETED &&
                                            order.status !==
                                                OrderStatus.CANCELLED && (
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() =>
                                                        handleUpdateStatus(
                                                            order.id,
                                                            OrderStatus.CANCELLED,
                                                        )
                                                    }
                                                    disabled={
                                                        updating ===
                                                        order.id +
                                                            OrderStatus.CANCELLED
                                                    }
                                                >
                                                    <X className="h-4 w-4 mr-2" />
                                                    Cancel
                                                </Button>
                                            )}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="border-t pt-4 space-y-2">
                                    {order.orderItems?.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center gap-4 text-sm"
                                        >
                                            <span className="font-semibold">
                                                {item.meal?.title}
                                            </span>
                                            <span className="text-gray-500">
                                                x{item.quantity}
                                            </span>
                                            <span className="ml-auto">
                                                $
                                                {(
                                                    item.price * item.quantity
                                                ).toFixed(2)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </>
    );
}
