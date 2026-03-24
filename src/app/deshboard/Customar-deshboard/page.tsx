"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { orderService } from "@/services";
import { useAuthStore, useCartStore } from "@/store";
import { Order } from "@/types";
import { Loader2, Package, ShoppingCart, UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CustomarDeshboardPage() {
    const { user } = useAuthStore();
    const { getItemCount } = useCartStore();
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
                console.error("Error fetching customer orders", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [user]);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <>
            <div className="mb-8">
                <h1 className="text-3xl font-bold">Customer Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                    Track orders, manage cart, and keep your account updated.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">My Orders</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <p className="text-2xl font-bold">{orders.length}</p>
                        <Package className="h-4 w-4 text-orange-500" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Cart Items</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <p className="text-2xl font-bold">{getItemCount()}</p>
                        <ShoppingCart className="h-4 w-4 text-blue-500" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Account</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <p className="text-base font-semibold">
                            {user?.name || "Customer"}
                        </p>
                        <UserRound className="h-4 w-4 text-emerald-500" />
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/deshboard/Customar-deshboard/orders">
                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader>
                            <CardTitle>Track Orders</CardTitle>
                            <CardDescription>
                                View current and past orders
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link href="/cart">
                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader>
                            <CardTitle>Open Cart</CardTitle>
                            <CardDescription>
                                Checkout your selected meals
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link href="/deshboard/Customar-deshboard/account">
                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader>
                            <CardTitle>Account Management</CardTitle>
                            <CardDescription>
                                Update profile details
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
            </div>
        </>
    );
}
