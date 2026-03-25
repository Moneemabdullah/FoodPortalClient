"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    categoryService,
    orderService,
    providerService,
    userService,
} from "@/services";
import { Order } from "@/types";
import {
    BriefcaseBusiness,
    type LucideIcon,
    Loader2,
    ShoppingBag,
    Tag,
    TrendingUp,
    Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdminDashboardPage() {
    const [stats, setStats] = useState({
        orders: 0,
        users: 0,
        categories: 0,
        providers: 0,
        revenue: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [ordersRes, usersRes, categoriesRes, providersRes] =
                    await Promise.all([
                        orderService.getAll({ limit: 100 }),
                        userService.getAll(1, 100),
                        categoryService.getAll(),
                        providerService.getAll(),
                    ]);

                const orders = ordersRes.data || [];

                setStats({
                    orders: orders.length,
                    users: usersRes.meta?.total || 0,
                    categories: categoriesRes.data?.length || 0,
                    providers: providersRes.data?.length || 0,
                    revenue: orders.reduce(
                        (sum: number, item: Order) =>
                            sum + Number(item.totalAmount),
                        0,
                    ),
                });
            } catch (error) {
                console.error("Error fetching dashboard stats", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col h-[60vh] items-center justify-center space-y-4">
                <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
                <p className="text-sm text-muted-foreground animate-pulse">
                    Loading dashboard metrics...
                </p>
            </div>
        );
    }

    return (
        <div className="container mx-auto max-w-7xl py-6">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold tracking-tight">
                    Admin Dashboard
                </h1>
                <p className="text-muted-foreground mt-1">
                    Monitor users, providers, orders, and platform metrics.
                </p>
            </div>

            {/* Metric Summary Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 mb-10">
                <StatCard
                    title="Total Orders"
                    value={stats.orders}
                    icon={ShoppingBag}
                    iconClass="text-orange-500 bg-orange-100 dark:bg-orange-950/50"
                />
                <StatCard
                    title="Active Users"
                    value={stats.users}
                    icon={Users}
                    iconClass="text-blue-500 bg-blue-100 dark:bg-blue-950/50"
                />
                <StatCard
                    title="Providers"
                    value={stats.providers}
                    icon={BriefcaseBusiness}
                    iconClass="text-violet-500 bg-violet-100 dark:bg-violet-950/50"
                />
                <StatCard
                    title="Meal Categories"
                    value={stats.categories}
                    icon={Tag}
                    iconClass="text-emerald-500 bg-emerald-100 dark:bg-emerald-950/50"
                />
                <StatCard
                    title="Total Revenue"
                    value={`$${stats.revenue.toFixed(2)}`}
                    icon={TrendingUp}
                    iconClass="text-rose-500 bg-rose-100 dark:bg-rose-950/50"
                />
            </div>

            {/* Quick Navigation Links */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                <ManagementLink
                    href="/deshboard/Admin-deshboard/users"
                    title="User Management"
                    description="View and manage platform users"
                />
                <ManagementLink
                    href="/deshboard/Admin-deshboard/providers"
                    title="Provider Management"
                    description="Review and onboard food providers"
                />
                <ManagementLink
                    href="/deshboard/Admin-deshboard/orders"
                    title="Order Tracking"
                    description="Monitor all customer orders"
                />
                <ManagementLink
                    href="/deshboard/Admin-deshboard/categories"
                    title="Category Hub"
                    description="Add and maintain meal categories"
                />
            </div>
        </div>
    );
}

// Dry Sub-component for individual Metric Cards
function StatCard({
    title,
    value,
    icon: Icon,
    iconClass,
}: {
    title: string;
    value: string | number;
    icon: LucideIcon;
    iconClass: string;
}) {
    return (
        <Card className="overflow-hidden border-muted/60 shadow-sm">
            <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between pt-0 pb-6">
                <p className="text-2xl font-bold tracking-tight">{value}</p>
                <div className={`p-2.5 rounded-xl ${iconClass}`}>
                    <Icon className="h-5 w-5" />
                </div>
            </CardContent>
        </Card>
    );
}

// Dry Sub-component for Quick Links
function ManagementLink({
    href,
    title,
    description,
}: {
    href: string;
    title: string;
    description: string;
}) {
    return (
        <Link href={href} className="group">
            <Card className="h-full border-muted/60 hover:border-orange-500/50 hover:shadow-lg transition-all duration-200 group-active:scale-[0.98]">
                <CardHeader>
                    <CardTitle className="group-hover:text-orange-600 transition-colors text-lg">
                        {title}
                    </CardTitle>
                    <CardDescription className="text-sm mt-1">
                        {description}
                    </CardDescription>
                </CardHeader>
            </Card>
        </Link>
    );
}
