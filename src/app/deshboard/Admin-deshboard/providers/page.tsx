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
import { providerService } from "@/services";
import { ProviderProfile } from "@/types";
import { Loader2, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminProvidersPage() {
    const [providers, setProviders] = useState<ProviderProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<string | null>(null);

    useEffect(() => {
        const fetchProviders = async () => {
            try {
                const response = await providerService.getAll();
                setProviders(response.data || []);
            } catch (error) {
                console.error("Error fetching providers", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProviders();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this provider?")) return;
        setDeleting(id);
        try {
            await providerService.delete(id);
            setProviders((prev) =>
                prev.filter((provider) => provider.id !== id),
            );
        } catch (error) {
            console.error("Failed to delete provider", error);
        } finally {
            setDeleting(null);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Provider Management</CardTitle>
                <CardDescription>
                    Total providers: {providers.length}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="rounded-lg border overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Restaurant</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Rating</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {providers.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="text-center py-8 text-muted-foreground"
                                    >
                                        No providers found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                providers.map((provider) => (
                                    <TableRow key={provider.id}>
                                        <TableCell className="font-medium">
                                            {provider.restaurantName}
                                        </TableCell>
                                        <TableCell>
                                            {provider.location?.thana},{" "}
                                            {provider.location?.district}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    provider.isApproved
                                                        ? "default"
                                                        : "secondary"
                                                }
                                            >
                                                {provider.isApproved
                                                    ? "Approved"
                                                    : "Pending"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {(
                                                provider.averageRating || 0
                                            ).toFixed(1)}{" "}
                                            ({provider.ratingCount || 0})
                                        </TableCell>
                                        <TableCell>
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() =>
                                                    handleDelete(provider.id)
                                                }
                                                disabled={
                                                    deleting === provider.id
                                                }
                                            >
                                                {deleting === provider.id ? (
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                ) : (
                                                    <>
                                                        <Trash2 className="h-4 w-4 mr-2" />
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
    );
}
