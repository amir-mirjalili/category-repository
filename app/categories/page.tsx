'use client';

import { useCategories } from '@/lib/useCategories';
import { CategoryGrid } from '@/lib/CategoryCard';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CategoriesPage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const limit = 12;
  const { data, loading, error } = useCategories({ page, limit });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading categories...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-xl mb-4">Error: {error.message}</p>
          <Link
            href="/"
            className="text-blue-600 hover:underline"
          >
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <main className="min-h-screen p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:underline mb-4 inline-block"
          >
            ← Back to home
          </Link>
          <h1 className="text-4xl font-bold mb-2">Categories</h1>
          <p className="text-gray-600">
            Showing {data.data.length} main categories
            {data.data.some((cat) => cat.children && cat.children.length > 0) &&
              ` (with ${data.data.reduce(
                (sum, cat) => sum + (cat.children?.length || 0),
                0
              )} subcategories)`}
          </p>
        </div>

        <CategoryGrid
          categories={data?.data || []}
          onCategoryClick={(category) => {
            router.push(`/categories/${category.id}`);
          }}
        />

        <div className="mt-8 flex justify-center items-center gap-4">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
          >
            Previous
          </button>
          <span className="text-gray-600">
            Page {data.page} of {Math.ceil(data.count / data.limit)}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={!data.hasNextPage}
            className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}

