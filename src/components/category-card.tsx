import { Category } from "@/types";

interface CategoryCardProps {
  category: Category;
  onClick?: () => void;
}

export function CategoryCard({ category, onClick }: CategoryCardProps) {
  return (
    <div 
      className="card bg-base-200 hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      <div className="card-body items-center justify-center py-6">
        <h3 className="font-semibold text-center">{category.name}</h3>
      </div>
    </div>
  );
}
