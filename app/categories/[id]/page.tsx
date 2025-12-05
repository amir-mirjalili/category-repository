'use client';

import { useCategory } from '@/lib/useCategories';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';

export default function CategoryDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { data, loading, error } = useCategory(id);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading category...</p>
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
            href="/categories"
            className="text-blue-600 hover:underline"
          >
            Go back to categories
          </Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-xl mb-4">Category not found</p>
          <Link
            href="/categories"
            className="text-blue-600 hover:underline"
          >
            Go back to categories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen p-8">
      <div className="container mx-auto max-w-4xl">
        <Link
          href="/categories"
          className="text-blue-600 hover:underline mb-4 inline-block"
        >
          ← Back to categories
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {data.photo && (
            <div className="relative w-full h-96 bg-gray-200">
              <Image
                src={data.photo.path}
                alt={data.name}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
          )}
          <div className="p-8">
            <h1 className="text-4xl font-bold mb-4">{data.name}</h1>
            {data.description && (
              <p className="text-lg text-gray-600 mb-6">{data.description}</p>
            )}
            <div className="flex gap-6 text-sm text-gray-500">
              {data.productCount !== undefined && (
                <div>
                  <span className="font-semibold">Products: </span>
                  {data.productCount}
                </div>
              )}
              <div>
                <span className="font-semibold">Order: </span>
                {data.order}
              </div>
            </div>
            {data.parent && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">Parent Category:</p>
                <Link
                  href={`/categories/${data.parent.id}`}
                  className="text-blue-600 hover:underline"
                >
                  {data.parent.name}
                </Link>
              </div>
            )}
            {data.children && data.children.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">Subcategories:</p>
                <div className="flex flex-wrap gap-2">
                  {data.children.map((child) => (
                    <Link
                      key={child.id}
                      href={`/categories/${child.id}`}
                      className="px-3 py-1 bg-gray-100 rounded-lg text-blue-600 hover:bg-gray-200 transition-colors"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

