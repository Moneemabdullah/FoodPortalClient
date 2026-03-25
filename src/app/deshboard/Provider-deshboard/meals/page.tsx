"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { categoryService, mealService } from "@/services";
import { useAuthStore } from "@/store";
import { Category, Meal } from "@/types";
import { Edit, Loader2, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProviderMealsPage() {
    const { user } = useAuthStore();
    const [meals, setMeals] = useState<Meal[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingMeal, setEditingMeal] = useState<Meal | null>(null);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        price: "",
        categoryId: "",
        image: "",
    });
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            try {
                const [mealsRes, categoriesRes] = await Promise.all([
                    mealService.getByProvider(user.id),
                    categoryService.getAll(),
                ]);
                setMeals(mealsRes.data || []);
                setCategories(categoriesRes.data || []);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setSaving(true);
        try {
            if (editingMeal) {
                await mealService.update({
                    id: editingMeal.id,
                    ...formData,
                    price: Number(formData.price),
                });
            } else {
                await mealService.create({
                    ...formData,
                    price: Number(formData.price),
                });
            }
            const res = await mealService.getByProvider(user.id);
            setMeals(res.data || []);
            setShowModal(false);
            setEditingMeal(null);
            setFormData({
                title: "",
                description: "",
                price: "",
                categoryId: "",
                image: "",
            });
        } catch (error) {
            console.error("Error saving meal:", error);
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (meal: Meal) => {
        setEditingMeal(meal);
        setFormData({
            title: meal.title,
            description: meal.description || "",
            price: String(meal.price),
            categoryId: meal.categoryId,
            image: meal.image || "",
        });
        setShowModal(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this meal?")) return;
        setDeleting(id);
        try {
            await mealService.delete(id);
            setMeals(meals.filter((m) => m.id !== id));
        } catch (error) {
            console.error("Error deleting meal:", error);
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

    const resetForm = () => {
        setShowModal(false);
        setEditingMeal(null);
        setFormData({
            title: "",
            description: "",
            price: "",
            categoryId: "",
            image: "",
        });
    };

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-bold text-gray-900">
                        Manage Meals
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Create and update your restaurant menu.
                    </p>
                </div>
                <Dialog open={showModal} onOpenChange={setShowModal}>
                    <DialogTrigger className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                        <Plus className="w-4 h-4" />
                        Add Meal
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>
                                {editingMeal ? "Edit Meal" : "Add New Meal"}
                            </DialogTitle>
                            <DialogDescription>
                                Provide details for this menu item.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            title: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <textarea
                                    id="description"
                                    className="w-full min-h-20 rounded-md border border-input px-3 py-2 text-sm"
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            description: e.target.value,
                                        })
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="price">Price</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            price: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <select
                                    id="category"
                                    className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
                                    value={formData.categoryId}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            categoryId: e.target.value,
                                        })
                                    }
                                    required
                                >
                                    <option value="">Select category</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="image">Image URL</Label>
                                <Input
                                    id="image"
                                    type="url"
                                    value={formData.image}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            image: e.target.value,
                                        })
                                    }
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>
                            <div className="flex justify-end gap-3 pt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={resetForm}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={saving}>
                                    {saving ? (
                                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                    ) : null}
                                    Save
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            {meals.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center">
                        <p className="text-gray-500 text-lg">No meals yet</p>
                        <Button
                            className="mt-4"
                            onClick={() => setShowModal(true)}
                        >
                            Add Your First Meal
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>Menu Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-lg border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-gray-50">
                                        <TableHead>Image</TableHead>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead>Price</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {meals.map((meal) => (
                                        <TableRow key={meal.id}>
                                            <TableCell>
                                                <div className="w-14 h-14 bg-gray-100 rounded-lg overflow-hidden">
                                                    {meal.image ? (
                                                        <img
                                                            src={meal.image}
                                                            alt={meal.title}
                                                            className="w-full h-full object-cover"
                                                            onError={(e) => {
                                                                const target = e.currentTarget;
                                                                target.style.display = "none";
                                                                target.nextElementSibling?.classList.remove("hidden");
                                                            }}
                                                        />
                                                    ) : null}
                                                    <div className={`w-full h-full flex items-center justify-center ${meal.image ? "hidden" : ""}`}>
                                                        🍽️
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="font-semibold">
                                                {meal.title}
                                            </TableCell>
                                            <TableCell>
                                                {meal.category?.name}
                                            </TableCell>
                                            <TableCell className="font-semibold">
                                                ${meal.price}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            handleEdit(meal)
                                                        }
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() =>
                                                            handleDelete(
                                                                meal.id,
                                                            )
                                                        }
                                                        disabled={
                                                            deleting === meal.id
                                                        }
                                                    >
                                                        {deleting ===
                                                        meal.id ? (
                                                            <Loader2 className="w-4 h-4 animate-spin" />
                                                        ) : (
                                                            <Trash2 className="w-4 h-4" />
                                                        )}
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            )}
        </>
    );
}
