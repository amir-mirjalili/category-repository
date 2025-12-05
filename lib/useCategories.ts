'use client';

import { useState, useEffect } from 'react';
import { Category, PaginationResponse, GetCategoriesParams } from './types';
import { categoryRepository } from './category.repository';

/**
 * React hook to fetch categories with pagination
 * @param params - Query parameters for fetching categories
 * @returns Object with categories data, loading state, and error
 */
export function useCategories(params?: GetCategoriesParams) {
  const [data, setData] = useState<PaginationResponse<Category> | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await categoryRepository.getCategories(params);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [params?.page, params?.limit, params?.filters, params?.sort]);

  return { data, loading, error };
}

/**
 * React hook to fetch a single category by ID
 * @param id - Category ID
 * @returns Object with category data, loading state, and error
 */
export function useCategory(id: string | null) {
  const [data, setData] = useState<Category | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const fetchCategory = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await categoryRepository.getCategoryById(id);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [id]);

  return { data, loading, error };
}

/**
 * React hook to fetch all categories (no pagination)
 * @param limit - Items per page when fetching (default: 100)
 * @returns Object with categories array, loading state, and error
 */
export function useAllCategories(limit: number = 100) {
  const [data, setData] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchAllCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await categoryRepository.getAllCategories(limit);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchAllCategories();
  }, [limit]);

  return { data, loading, error };
}

