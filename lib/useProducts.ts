'use client';

import { useState, useEffect } from 'react';
import { Product, ProductPaginationResponse, GetProductsParams } from './types';
import { productRepository } from './product.repository';

/**
 * React hook to fetch products with pagination, filtering, and sorting
 * @param params - Query parameters for fetching products
 * @returns Object with products data, loading state, and error
 */
export function useProducts(params?: GetProductsParams) {
  const [data, setData] = useState<ProductPaginationResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await productRepository.getProducts(params);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [params?.page, params?.limit, params?.filters, params?.sort]);

  return { data, loading, error };
}

