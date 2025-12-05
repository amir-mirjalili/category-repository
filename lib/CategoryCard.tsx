"use client";

import Image from "next/image";
import { Category } from "./types";
import { hasChildren, flattenCategories } from "./utils";

interface CategoryCardProps {
  category: Category;
  onClick?: (category: Category) => void;
  isChild?: boolean;
}

/**
 * Category Card Component
 * Displays a category with its photo, name, and product count
 */
export function CategoryCard({
  category,
  onClick,
  isChild = false,
}: CategoryCardProps) {
  const photoUrl = category.photo?.path || "/placeholder-category.png";
  const productCount = category.productCount || 0;
  const hasSubcategories = hasChildren(category);

  return (
    <div
      className={`category-card cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow ${
        isChild ? "opacity-90 border-l-4 border-blue-400" : ""
      }`}
      onClick={() => onClick?.(category)}
    >
      <div className="relative w-full aspect-square bg-gray-200">
        <Image
          src={photoUrl}
          alt={category.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {isChild && (
          <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">
            Subcategory
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-lg font-semibold text-gray-800">
            {category.name}
          </h3>
          {hasSubcategories && !isChild && (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
              {category.children?.length} subcategories
            </span>
          )}
        </div>
        {category.description && (
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
            {category.description}
          </p>
        )}
        <div className="flex items-center justify-between">
          {productCount > 0 && (
            <p className="text-xs text-gray-500">
              {productCount} {productCount === 1 ? "product" : "products"}
            </p>
          )}
          {category.parent && (
            <p className="text-xs text-gray-400 italic">
              {category.parent.name}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

interface CategoryGridProps {
  categories: Category[];
  onCategoryClick?: (category: Category) => void;
  showChildren?: boolean;
}

/**
 * Category Grid Component
 * Displays categories in a responsive grid layout
 * If showChildren is true, also displays child categories
 */
export function CategoryGrid({
  categories,
  onCategoryClick,
  showChildren = true,
}: CategoryGridProps) {
  // Safety check: ensure categories is an array
  const categoriesArray = Array.isArray(categories) ? categories : [];

  if (categoriesArray.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No categories found</p>
      </div>
    );
  }

  // Flatten categories to include children if showChildren is true
  const displayCategories = showChildren
    ? flattenCategories(categoriesArray)
    : categoriesArray;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {displayCategories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          onClick={onCategoryClick}
          isChild={!!category.parent}
        />
      ))}
    </div>
  );
}

// Export the flatten function for use in other components
export { flattenCategories } from "./utils";
