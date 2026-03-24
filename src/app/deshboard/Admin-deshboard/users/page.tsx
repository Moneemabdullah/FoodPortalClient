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
import { userService } from "@/services";
import { useAuthStore } from "@/store";
import { User } from "@/types";
import { Loader2, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminUsersPage() {
    const { user: currentUser } = useAuthStore();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await userService.getAll(1, 100);
                setUsers(res.data || []);
            } catch (error) {
                console.error("Error fetching users:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this user?")) return;
        setDeleting(id);
        try {
            await userService.delete(id);
            setUsers(users.filter((u) => u.id !== id));
        } catch (error) {
            console.error("Error deleting user:", error);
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

    const getRoleBadgeVariant = (role: string) => {
        switch (role) {
            case "ADMIN":
                return "destructive";
            case "PROVIDER":
                return "default";
            default:
                return "secondary";
        }
    };

    return (
        <>
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900">
                    Manage Users
                </h1>
                <p className="text-gray-600 mt-2">
                    View and manage all system users.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Users List</CardTitle>
                    <CardDescription>
                        Total users: {users.length}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto rounded-lg border">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-gray-50">
                                    <TableHead className="font-bold">
                                        User
                                    </TableHead>
                                    <TableHead className="font-bold">
                                        Email
                                    </TableHead>
                                    <TableHead className="font-bold">
                                        Role
                                    </TableHead>
                                    <TableHead className="font-bold">
                                        Status
                                    </TableHead>
                                    <TableHead className="font-bold">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="text-center py-8 text-gray-500"
                                        >
                                            No users found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    users.map((user) => (
                                        <TableRow
                                            key={user.id}
                                            className="hover:bg-gray-50"
                                        >
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                                        {user.name
                                                            ?.substring(0, 2)
                                                            .toUpperCase()}
                                                    </div>
                                                    <span>{user.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-gray-600">
                                                {user.email}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={getRoleBadgeVariant(
                                                        user.role,
                                                    )}
                                                >
                                                    {user.role}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        user.emailVerified
                                                            ? "default"
                                                            : "secondary"
                                                    }
                                                >
                                                    {user.emailVerified
                                                        ? "Verified"
                                                        : "Pending"}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() =>
                                                        handleDelete(user.id)
                                                    }
                                                    disabled={
                                                        user.id ===
                                                            currentUser?.id ||
                                                        deleting === user.id
                                                    }
                                                >
                                                    {deleting === user.id ? (
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                    ) : (
                                                        <>
                                                            <Trash2 className="w-4 h-4 mr-2" />
                                                            Delete
                                                        </>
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
