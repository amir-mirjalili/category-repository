// Type definitions for Category API

export interface File {
  id: string;
  path: string;
  fileName: string;
  originalName: string;
  size: number;
  type: string;
  title?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  photo?: File;
  parent?: Category;
  children?: Category[];
  order: number;
  productCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationResponse<T> {
  data: T[];
  hasNextPage: boolean;
  count: number;
  page: number;
  limit: number;
}

export interface GetCategoriesParams {
  page?: number;
  limit?: number;
  filters?: string; // JSON string
  sort?: string; // JSON string
}

// Product API Types
export interface FilterProductDto {
  search?: string;
  categories?: Array<{ id: string }>;
  brand?: { id: string };
  minPrice?: number;
  maxPrice?: number;
  tags?: Array<{ id: string }>;
}

export interface SortDto {
  orderBy: string;
  order: 'asc' | 'desc';
}

export interface GetProductsParams {
  page?: number;
  limit?: number;
  filters?: string; // JSON string of FilterProductDto
  sort?: string; // JSON string of SortDto[]
}

export interface Product {
  id: string | number;
  name: string;
  title?: string;
  description?: string;
  price: number;
  discount?: number;
  brand?: {
    id: string;
    name: string;
  };
  categories?: Array<{
    id: string;
    name: string;
  }>;
  tags?: Array<{
    id: string;
    name: string;
  }>;
  photo?: File; // Main product photo (singular)
  gallery?: File[]; // Additional product photos
  photos?: File[]; // Alias for backward compatibility
  stock?: number;
  reserved?: number;
  isAvailable?: boolean;
  maxPurchase?: number;
  minPurchase?: number;
  isFavorite?: boolean | null;
  status?: string | null;
  label?: string | null;
  startTime?: string | null;
  endTime?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductPaginationResponse {
  data: Product[];
  page: number;
  limit: number;
  total: number;
}

