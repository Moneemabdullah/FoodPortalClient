"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categoryService } from "@/services";
import { Category } from "@/types";
import { Loader2, ChevronLeft, ChevronRight } from "lucide-react";

interface CategoryFilterProps {
  selectedCategory?: string;
  onSelectCategory?: (categoryId: string) => void;
}

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryService.getAll();
        setCategories(res.data || []);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) {
    return <div className="flex gap-2 overflow-x-auto py-2"><div className="skeleton w-24 h-12"></div></div>;
  }

  return (
    <div className="flex gap-2 overflow-x-auto py-2">
      <button
        className={`btn btn-sm ${!selectedCategory ? "btn-primary" : "btn-outline"}`}
        onClick={() => onSelectCategory?.("")}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          className={`btn btn-sm ${selectedCategory === category.id ? "btn-primary" : "btn-outline"}`}
          onClick={() => onSelectCategory?.(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
