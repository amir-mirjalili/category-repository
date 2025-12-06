"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "./types";

interface ProductCardProps {
  product: Product;
  onClick?: (product: Product) => void;
}

/**
 * Product Card Component
 * Displays a product with its photo, name, price, and other details
 */
export function ProductCard({ product, onClick }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  // Get the main photo - check photo (singular), then photos (plural), then gallery
  const mainPhoto = product.photo?.path 
    || (product.photos && product.photos.length > 0 ? product.photos[0].path : null)
    || (product.gallery && product.gallery.length > 0 ? product.gallery[0].path : null);

  // Check if the photo path is a full URL or relative
  const getImageUrl = (path: string | null): string | null => {
    if (!path) return null;
    // If it's already a full URL, return as is
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }
    // If it's a relative path, combine with base URL
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.lookrooz.com';
    // Remove leading slash if present to avoid double slashes
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${baseUrl}${cleanPath}`;
  };

  const imageUrl = getImageUrl(mainPhoto);
  const showPlaceholder = !imageUrl || imageError;

  return (
    <div
      className="product-card cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow bg-white"
      onClick={() => onClick?.(product)}
    >
      <div className="relative w-full aspect-square bg-gray-200 flex items-center justify-center">
        {showPlaceholder ? (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <svg
              className="w-16 h-16 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        ) : (
          <Image
            src={imageUrl}
            alt={product.title || product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImageError(true)}
          />
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
          {product.title || product.name}
        </h3>
        {product.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.brand && (
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {product.brand.name}
            </span>
          )}
        </div>
        {product.categories && product.categories.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {product.categories.slice(0, 2).map((category) => (
              <span
                key={category.id}
                className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded"
              >
                {category.name}
              </span>
            ))}
            {product.categories.length > 2 && (
              <span className="text-xs text-gray-500">
                +{product.categories.length - 2} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface ProductGridProps {
  products: Product[];
  onProductClick?: (product: Product) => void;
}

/**
 * Product Grid Component
 * Displays products in a responsive grid layout
 */
export function ProductGrid({
  products,
  onProductClick,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No products found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onClick={onProductClick}
        />
      ))}
    </div>
  );
}

