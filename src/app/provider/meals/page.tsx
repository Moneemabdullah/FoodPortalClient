"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store";
import { mealService, categoryService } from "@/services";
import { Meal, Category } from "@/types";
import { Loader2, Plus, Edit, Trash2 } from "lucide-react";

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
    setSaving(true);
    try {
      if (editingMeal) {
        await mealService.update({ id: editingMeal.id, ...formData });
      } else {
        await mealService.create(formData);
      }
      const res = await mealService.getByProvider(user!.id);
      setMeals(res.data || []);
      setShowModal(false);
      setEditingMeal(null);
      setFormData({ title: "", description: "", price: "", categoryId: "", image: "" });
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
    try {
      await mealService.delete(id);
      setMeals(meals.filter(m => m.id !== id));
    } catch (error) {
      console.error("Error deleting meal:", error);
    }
  };

  if (!user || user.role !== "PROVIDER") {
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Manage Meals</h1>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus className="w-5 h-5" />
            Add Meal
          </button>
        </div>

        {meals.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No meals yet</p>
            <button className="btn btn-primary mt-4" onClick={() => setShowModal(true)}>
              Add Your First Meal
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table bg-base-100 shadow-lg">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {meals.map((meal) => (
                  <tr key={meal.id}>
                    <td>
                      <div className="w-16 h-16 bg-base-200 rounded-lg overflow-hidden">
                        {meal.image ? (
                          <img src={meal.image} alt={meal.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">🍽️</div>
                        )}
                      </div>
                    </td>
                    <td className="font-semibold">{meal.title}</td>
                    <td>{meal.category?.name}</td>
                    <td className="font-bold text-primary">${meal.price}</td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-sm btn-ghost" onClick={() => handleEdit(meal)}>
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="btn btn-sm btn-ghost text-red-500" onClick={() => handleDelete(meal.id)}>
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="modal modal-open">
            <div className="modal-box">
              <h3 className="font-bold text-lg">{editingMeal ? "Edit Meal" : "Add New Meal"}</h3>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div className="form-control">
                  <label className="label"><span className="label-text">Title</span></label>
                  <input
                    type="text"
                    className="input input-bordered"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Description</span></label>
                  <textarea
                    className="textarea textarea-bordered"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Price</span></label>
                  <input
                    type="number"
                    step="0.01"
                    className="input input-bordered"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Category</span></label>
                  <select
                    className="select select-bordered"
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Image URL</span></label>
                  <input
                    type="url"
                    className="input input-bordered"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div className="modal-action">
                  <button type="button" className="btn" onClick={() => { setShowModal(false); setEditingMeal(null); }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? <span className="loading loading-spinner"></span> : "Save"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
