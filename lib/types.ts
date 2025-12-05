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

