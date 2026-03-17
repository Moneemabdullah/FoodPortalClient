"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store";
import { orderService, userService, categoryService } from "@/services";
import { Order, User, Category } from "@/types";
import { Loader2, Users, ShoppingBag, Category as CategoryIcon, TrendingUp } from "lucide-react";

export default function AdminDashboardPage() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState({
    orders: 0,
    users: 0,
    categories: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [ordersRes, usersRes, categoriesRes] = await Promise.all([
          orderService.getAll({ limit: 100 }),
          userService.getAll(1, 100),
          categoryService.getAll(),
        ]);
        const orders = ordersRes.data || [];
        setStats({
          orders: orders.length,
          users: usersRes.meta?.total || 0,
          categories: categoriesRes.data?.length || 0,
          revenue: orders.reduce((sum, o) => sum + Number(o.totalAmount), 0),
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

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
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Orders</p>
                  <p className="text-2xl font-bold">{stats.orders}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Revenue</p>
                  <p className="text-2xl font-bold">${stats.revenue.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Users</p>
                  <p className="text-2xl font-bold">{stats.users}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center">
                  <CategoryIcon className="w-6 h-6 text-purple-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Categories</p>
                  <p className="text-2xl font-bold">{stats.categories}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/admin/users" className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div className="card-body">
              <h2 className="card-title">Manage Users</h2>
              <p className="text-gray-500">View and manage all users</p>
            </div>
          </Link>
          <Link href="/admin/orders" className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div className="card-body">
              <h2 className="card-title">Manage Orders</h2>
              <p className="text-gray-500">View all orders</p>
            </div>
          </Link>
          <Link href="/admin/categories" className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div className="card-body">
              <h2 className="card-title">Manage Categories</h2>
              <p className="text-gray-500">Add, edit or remove categories</p>
            </div>
          </Link>
          <Link href="/admin/providers" className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div className="card-body">
              <h2 className="card-title">Manage Providers</h2>
              <p className="text-gray-500">Approve and manage providers</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
