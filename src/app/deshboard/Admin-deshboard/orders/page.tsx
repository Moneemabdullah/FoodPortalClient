"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { orderService } from "@/services";
import { Order, OrderStatus } from "@/types";
import { Loader2, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<string | null>(null);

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
        setDeleting(id);
        try {
            await orderService.delete(id);
            setOrders(orders.filter((o) => o.id !== id));
        } catch (error) {
            console.error("Error deleting order:", error);
        } finally {
            setDeleting(null);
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
                    Track and manage platform-wide orders.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Orders</CardTitle>
                    <CardDescription>
                        Total orders: {orders.length}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-lg border overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-gray-50">
                                    <TableHead>Order ID</TableHead>
                                    <TableHead>User ID</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orders.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={6}
                                            className="text-center py-8 text-gray-500"
                                        >
                                            No orders found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    orders.map((order) => (
                                        <TableRow key={order.id}>
                                            <TableCell className="font-mono text-xs">
                                                #{order.id.slice(0, 8)}
                                            </TableCell>
                                            <TableCell className="font-mono text-xs">
                                                #{order.userId.slice(0, 8)}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={getStatusVariant(
                                                        order.status,
                                                    )}
                                                >
                                                    {order.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="font-semibold">
                                                $
                                                {Number(
                                                    order.totalAmount,
                                                ).toFixed(2)}
                                            </TableCell>
                                            <TableCell>
                                                {new Date(
                                                    order.createdAt,
                                                ).toLocaleDateString()}
                                            </TableCell>
                                            <TableCell>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() =>
                                                        handleDelete(order.id)
                                                    }
                                                    disabled={
                                                        deleting === order.id
                                                    }
                                                >
                                                    {deleting === order.id ? (
                                                        <Loader2 className="h-4 w-4 animate-spin" />
                                                    ) : (
                                                        <Trash2 className="h-4 w-4" />
                                                    )}
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </>
    );
}
