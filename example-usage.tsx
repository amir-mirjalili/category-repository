"use client";

/**
 * Example usage of the Category Repository in Next.js
 *
 * This file demonstrates how to use the category repository
 * and hooks in your Next.js components.
 *
 * Note: The actual working pages are in the app/ directory.
 * This file is kept as a reference for using the library components.
 */

import {
  useCategories,
  useCategory,
  useAllCategories,
} from "@/lib/useCategories";
import { CategoryGrid, CategoryCard } from "@/lib/CategoryCard";
import { Category } from "@/lib/types";

// Example 1: Using useCategories hook with pagination
export function CategoriesPage() {
  const { data, loading, error } = useCategories({
    page: 1,
    limit: 12,
  });

  if (loading) {
    return <div className="text-center py-12">Loading categories...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        Error: {error.message}
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Categories</h1>

      <CategoryGrid categories={data.data} />

      {data.hasNextPage && (
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Showing {data.data.length} of {data.count} categories
          </p>
        </div>
      )}
    </div>
  );
}

// Example 2: Using useAllCategories hook (fetches all categories)
export function AllCategoriesPage() {
  const { data, loading, error } = useAllCategories();

  if (loading) {
    return <div className="text-center py-12">Loading all categories...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        Error: {error.message}
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">All Categories</h1>
      <CategoryGrid categories={data} />
    </div>
  );
}

// Example 3: Using useCategory hook to fetch a single category
export function CategoryDetailPage({ categoryId }: { categoryId: string }) {
  const { data, loading, error } = useCategory(categoryId);

  if (loading) {
    return <div className="text-center py-12">Loading category...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        Error: {error.message}
      </div>
    );
  }

  if (!data) {
    return <div className="text-center py-12">Category not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {data.photo && (
          <div className="relative w-full h-96 mb-6 rounded-lg overflow-hidden">
            <img
              src={data.photo.path}
              alt={data.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <h1 className="text-4xl font-bold mb-4">{data.name}</h1>
        {data.description && (
          <p className="text-lg text-gray-600 mb-4">{data.description}</p>
        )}
        {data.productCount !== undefined && (
          <p className="text-gray-500">
            {data.productCount}{" "}
            {data.productCount === 1 ? "product" : "products"}
          </p>
        )}
      </div>
    </div>
  );
}

// Example 4: Using the repository directly (for server components or API routes)
export async function getCategoriesServerSide() {
  const { categoryRepository } = await import("@/lib/category.repository");

  try {
    const categories = await categoryRepository.getCategories({
      page: 1,
      limit: 20,
    });
    return categories;
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return null;
  }
}
