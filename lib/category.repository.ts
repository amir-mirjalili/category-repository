import { Category, PaginationResponse, GetCategoriesParams } from "./types";

/**
 * Category Repository for Next.js
 * Handles API calls to fetch categories from the backend
 */
export class CategoryRepository {
  private baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl =
      baseUrl || process.env.NEXT_PUBLIC_API_URL || "https://api.lookrooz.com";
  }

  /**
   * Get all categories with pagination
   * @param params - Query parameters (page, limit, filters, sort)
   * @returns Paginated categories response
   */
  async getCategories(
    params?: GetCategoriesParams
  ): Promise<PaginationResponse<Category>> {
    const queryParams = new URLSearchParams();

    if (params?.page) {
      queryParams.append("page", params.page.toString());
    }
    if (params?.limit) {
      queryParams.append("limit", params.limit.toString());
    }
    if (params?.filters) {
      queryParams.append("filters", params.filters);
    }
    if (params?.sort) {
      queryParams.append("sort", params.sort);
    }

    // Handle both /api/v1 and /v1 paths
    const apiPath = this.baseUrl.includes("api.lookrooz.com")
      ? "/api/v1/customers/category"
      : "/v1/customers/category";
    const url = `${this.baseUrl}${apiPath}${
      queryParams.toString() ? `?${queryParams.toString()}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.statusText}`);
    }

    const result = await response.json();

    // Handle API response wrapper structure
    // API returns: { status, statusCode, message, data: { data: Category[], count, hasNextPage, page, limit } }
    if (result.data && result.data.data && Array.isArray(result.data.data)) {
      // Extract the pagination response from result.data
      return {
        data: result.data.data,
        hasNextPage: result.data.hasNextPage || false,
        count: result.data.count || result.data.data.length,
        page: result.data.page || params?.page || 1,
        limit: result.data.limit || params?.limit || 10,
      };
    }

    // Fallback: if structure is already correct, return as-is
    return result;
  }

  /**
   * Get a single category by ID
   * @param id - Category ID
   * @returns Category object
   */
  async getCategoryById(id: string): Promise<Category> {
    // Handle both /api/v1 and /v1 paths
    const apiPath = this.baseUrl.includes("api.lookrooz.com")
      ? "/api/v1/customers/category"
      : "/v1/customers/category";
    const url = `${this.baseUrl}${apiPath}/${id}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch category: ${response.statusText}`);
    }

    const result = await response.json();

    // Handle API response wrapper structure
    // API returns: { status, statusCode, message, data: Category }
    if (result.data && result.data.id) {
      return result.data;
    }

    // Fallback: if structure is already correct, return as-is
    return result;
  }

  /**
   * Get all categories (fetches all pages)
   * Useful when you want to display all categories at once
   * @param limit - Items per page (default: 100)
   * @returns All categories
   */
  async getAllCategories(limit: number = 100): Promise<Category[]> {
    const allCategories: Category[] = [];
    let page = 1;
    let hasNextPage = true;

    while (hasNextPage) {
      const response = await this.getCategories({ page, limit });
      allCategories.push(...response.data);
      hasNextPage = response.hasNextPage;
      page++;
    }

    return allCategories;
  }
}

// Export a singleton instance
export const categoryRepository = new CategoryRepository();
