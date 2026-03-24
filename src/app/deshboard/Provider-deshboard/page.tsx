"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { mealService, orderService } from "@/services";
import { useAuthStore } from "@/store";
import { Meal, Order } from "@/types";
import {
    DollarSign,
    Loader2,
    ShoppingBag,
    TrendingUp,
    Utensils,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ProviderDeshboardPage() {
    const { user } = useAuthStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const [meals, setMeals] = useState<Meal[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            try {
                const [ordersRes, mealsRes] = await Promise.all([
                    orderService.getByProvider(user.id),
                    mealService.getByProvider(user.id),
                ]);
                setOrders(ordersRes.data || []);
                setMeals(mealsRes.data || []);
            } catch (error) {
                console.error("Error fetching provider dashboard", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    const totalRevenue = orders.reduce(
        (sum, order) => sum + Number(order.totalAmount),
        0,
    );
    const pendingOrders = orders.filter(
        (item) => item.status === "PENDING",
    ).length;

    return (
        <>
            <div className="mb-8">
                <h1 className="text-3xl font-bold">Provider Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                    Manage meals, orders, and your provider account.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Orders</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <p className="text-2xl font-bold">{orders.length}</p>
                        <ShoppingBag className="h-4 w-4 text-orange-500" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Revenue</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <p className="text-2xl font-bold">
                            ${totalRevenue.toFixed(2)}
                        </p>
                        <DollarSign className="h-4 w-4 text-emerald-500" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Pending</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <p className="text-2xl font-bold">{pendingOrders}</p>
                        <TrendingUp className="h-4 w-4 text-amber-500" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Meals</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <p className="text-2xl font-bold">{meals.length}</p>
                        <Utensils className="h-4 w-4 text-blue-500" />
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/deshboard/Provider-deshboard/meals">
                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader>
                            <CardTitle>Manage Meals</CardTitle>
                            <CardDescription>
                                Update your menu items
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link href="/deshboard/Provider-deshboard/orders">
                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader>
                            <CardTitle>Manage Orders</CardTitle>
                            <CardDescription>
                                Update incoming order status
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link href="/deshboard/Provider-deshboard/account">
                    <Card className="hover:shadow-md transition-shadow">
                        <CardHeader>
                            <CardTitle>Account Management</CardTitle>
                            <CardDescription>
                                Update your profile
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
            </div>
        </>
    );
}
