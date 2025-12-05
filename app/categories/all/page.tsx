'use client';

import { useAllCategories } from '@/lib/useCategories';
import { CategoryGrid } from '@/lib/CategoryCard';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AllCategoriesPage() {
  const router = useRouter();
  const { data, loading, error } = useAllCategories();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading all categories...</p>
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
          <h1 className="text-4xl font-bold mb-2">All Categories</h1>
          <p className="text-gray-600">
            {data.length} {data.length === 1 ? 'category' : 'categories'} total
          </p>
        </div>

        <CategoryGrid
          categories={data}
          onCategoryClick={(category) => {
            router.push(`/categories/${category.id}`);
          }}
        />
      </div>
    </main>
  );
}

