import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Category Repository
        </h1>
        <p className="text-xl text-gray-600 mb-12 text-center">
          Browse categories from the Lookrooz API
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/categories"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">Browse Categories</h2>
            <p className="text-gray-600">
              View all categories with pagination support
            </p>
          </Link>

          <Link
            href="/categories/all"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">All Categories</h2>
            <p className="text-gray-600">
              View all categories in a single page
            </p>
          </Link>

          <Link
            href="/products"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">Browse Products</h2>
            <p className="text-gray-600">
              Filter and search products by categories and more
            </p>
          </Link>
        </div>

        <div className="mt-12 p-6 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Features</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>TypeScript type definitions</li>
            <li>React hooks for easy integration</li>
            <li>Reusable UI components</li>
            <li>Pagination support</li>
            <li>Error handling and loading states</li>
          </ul>
        </div>
      </div>
    </main>
  );
}

