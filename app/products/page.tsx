'use client';

import { useState, useMemo } from 'react';
import { useProducts } from '@/lib/useProducts';
import { useAllCategories } from '@/lib/useCategories';
import { ProductGrid } from '@/lib/ProductCard';
import { productRepository } from '@/lib/product.repository';
import { FilterProductDto, SortDto, Category } from '@/lib/types';
import Link from 'next/link';

// Category Tree Component for hierarchical display
interface CategoryTreeProps {
  categories: Category[];
  selectedCategoryIds: string[];
  onCategoryToggle: (categoryId: string) => void;
  level?: number;
}

function CategoryTree({
  categories,
  selectedCategoryIds,
  onCategoryToggle,
  level = 0,
}: CategoryTreeProps) {
  return (
    <div className="space-y-1">
      {categories.map((category) => {
        const isSelected = selectedCategoryIds.includes(category.id);
        const hasChildren = category.children && category.children.length > 0;

        return (
          <div key={category.id}>
            <label className="flex items-center space-x-2 cursor-pointer hover:bg-gray-100 p-2 rounded">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onCategoryToggle(category.id)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className={`text-sm ${isSelected ? 'font-semibold text-blue-700' : 'text-gray-700'}`}>
                {level > 0 && <span className="text-gray-400 mr-1">└─</span>}
                {category.name}
                {category.productCount !== undefined && (
                  <span className="text-xs text-gray-500 ml-2">
                    ({category.productCount})
                  </span>
                )}
              </span>
            </label>
            {hasChildren && (
              <div className="ml-6 mt-1 border-l-2 border-gray-200 pl-2">
                <CategoryTree
                  categories={category.children!}
                  selectedCategoryIds={selectedCategoryIds}
                  onCategoryToggle={onCategoryToggle}
                  level={level + 1}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(12);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<{ orderBy: string; order: 'asc' | 'desc' }>({
    orderBy: 'createdAt',
    order: 'desc',
  });

  // Fetch all categories for the filter dropdown
  const { data: categories, loading: categoriesLoading } = useAllCategories();

  // Build filters object
  const filters: FilterProductDto = useMemo(() => {
    const filterObj: FilterProductDto = {};

    if (selectedCategoryIds.length > 0) {
      filterObj.categories = selectedCategoryIds.map((id) => ({ id }));
    }

    if (searchTerm.trim()) {
      filterObj.search = searchTerm.trim();
    }

    if (minPrice !== null && minPrice > 0) {
      filterObj.minPrice = minPrice;
    }

    if (maxPrice !== null && maxPrice > 0) {
      filterObj.maxPrice = maxPrice;
    }

    return filterObj;
  }, [selectedCategoryIds, searchTerm, minPrice, maxPrice]);

  // Build sort array
  const sort: SortDto[] = useMemo(() => {
    return [sortBy];
  }, [sortBy]);

  // Build query params
  const queryParams = useMemo(() => {
    const params: any = {
      page,
      limit,
    };

    if (Object.keys(filters).length > 0) {
      params.filters = productRepository.buildFilters(filters);
    }

    if (sort.length > 0) {
      params.sort = productRepository.buildSort(sort);
    }

    return params;
  }, [page, limit, filters, sort]);

  // Fetch products
  const { data, loading, error } = useProducts(queryParams);

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
    setPage(1); // Reset to first page when filters change
  };

  const handleClearFilters = () => {
    setSelectedCategoryIds([]);
    setSearchTerm('');
    setMinPrice(null);
    setMaxPrice(null);
    setSortBy({ orderBy: 'createdAt', order: 'desc' });
    setPage(1);
  };

  const hasActiveFilters =
    selectedCategoryIds.length > 0 ||
    searchTerm.trim() !== '' ||
    minPrice !== null ||
    maxPrice !== null;

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:underline mb-4 inline-block"
          >
            ← Back to home
          </Link>
          <h1 className="text-4xl font-bold mb-2">Products</h1>
          <p className="text-gray-600">
            {data
              ? `Showing ${data.data.length} of ${data.total} products`
              : 'Browse our product catalog'}
          </p>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Filters</h2>
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="text-sm text-blue-600 hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
                placeholder="Search products..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Price
              </label>
              <input
                type="number"
                value={minPrice || ''}
                onChange={(e) => {
                  const value = e.target.value ? parseFloat(e.target.value) : null;
                  setMinPrice(value);
                  setPage(1);
                }}
                placeholder="Min"
                min="0"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Price
              </label>
              <input
                type="number"
                value={maxPrice || ''}
                onChange={(e) => {
                  const value = e.target.value ? parseFloat(e.target.value) : null;
                  setMaxPrice(value);
                  setPage(1);
                }}
                placeholder="Max"
                min="0"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                value={`${sortBy.orderBy}-${sortBy.order}`}
                onChange={(e) => {
                  const [orderBy, order] = e.target.value.split('-');
                  setSortBy({ orderBy, order: order as 'asc' | 'desc' });
                  setPage(1);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="createdAt-desc">Newest First</option>
                <option value="createdAt-asc">Oldest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categories
            </label>
            {categoriesLoading ? (
              <p className="text-sm text-gray-500">Loading categories...</p>
            ) : (
              <div className="max-h-64 overflow-y-auto p-3 border border-gray-200 rounded-lg bg-gray-50">
                {categories && categories.length > 0 ? (
                  <CategoryTree
                    categories={categories.filter((cat) => !cat.parent)}
                    selectedCategoryIds={selectedCategoryIds}
                    onCategoryToggle={handleCategoryToggle}
                  />
                ) : (
                  <p className="text-sm text-gray-500">No categories available</p>
                )}
              </div>
            )}
            {selectedCategoryIds.length > 0 && (
              <p className="text-xs text-gray-500 mt-2">
                {selectedCategoryIds.length} categor{selectedCategoryIds.length === 1 ? 'y' : 'ies'} selected
              </p>
            )}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <p className="text-red-500 text-xl mb-4">Error: {error.message}</p>
              <button
                onClick={() => window.location.reload()}
                className="text-blue-600 hover:underline"
              >
                Try again
              </button>
            </div>
          </div>
        ) : data ? (
          <>
            <ProductGrid products={data.data} />
            {/* Pagination */}
            {data.total > 0 && (
              <div className="mt-8 flex justify-center items-center gap-4">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
                >
                  Previous
                </button>
                <span className="text-gray-600">
                  Page {data.page} of {Math.ceil(data.total / data.limit)}
                </span>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page >= Math.ceil(data.total / data.limit)}
                  className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : null}
      </div>
    </main>
  );
}

