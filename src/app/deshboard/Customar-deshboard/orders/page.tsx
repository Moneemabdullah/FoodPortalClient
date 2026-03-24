"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { orderService } from "@/services";
import { useAuthStore } from "@/store";
import { Order, OrderStatus } from "@/types";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CustomerDashboardOrdersPage() {
    const { user } = useAuthStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            if (!user) return;
            try {
                const response = await orderService.getAll({
                    userId: user.id,
                    limit: 100,
                });
                setOrders(response.data || []);
            } catch (error) {
                console.error("Error loading orders", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [user]);

    const getStatusVariant = (status: OrderStatus) => {
        if (status === OrderStatus.COMPLETED) return "default";
        if (status === OrderStatus.CANCELLED) return "destructive";
        if (status === OrderStatus.PENDING) return "secondary";
        return "outline";
    };

    if (loading) {
        return (
            <div className="text-sm text-muted-foreground">
                Loading orders...
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold">My Orders</h1>
            {orders.length === 0 ? (
                <Card>
                    <CardContent className="py-10 text-center text-muted-foreground">
                        No orders yet. Start by exploring meals.
                    </CardContent>
                </Card>
            ) : (
                orders.map((order) => (
                    <Link key={order.id} href={`/orders/${order.id}`}>
                        <Card className="hover:shadow-md transition-shadow">
                            <CardHeader>
                                <CardTitle className="text-base flex items-center justify-between">
                                    <span>Order #{order.id.slice(0, 8)}</span>
                                    <Badge
                                        variant={getStatusVariant(order.status)}
                                    >
                                        {order.status}
                                    </Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                <div className="flex items-center justify-between gap-3">
                                    <span>
                                        {new Date(
                                            order.createdAt,
                                        ).toLocaleString()}
                                    </span>
                                    <span className="font-semibold text-foreground">
                                        ${Number(order.totalAmount).toFixed(2)}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))
            )}
        </div>
    );
}
