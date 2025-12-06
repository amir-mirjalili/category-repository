import {
  Product,
  ProductPaginationResponse,
  GetProductsParams,
  FilterProductDto,
  SortDto,
} from "./types";

/**
 * Product Repository for Next.js
 * Handles API calls to fetch products from the backend
 */
export class ProductRepository {
  private baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl =
      baseUrl || process.env.NEXT_PUBLIC_API_URL || "https://api.lookrooz.com";
  }

  /**
   * Build query URL for products endpoint
   * @param params - Query parameters
   * @returns URL string
   */
  private buildQueryUrl(params?: GetProductsParams): string {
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

    // Product endpoint: GET /api/v1/customers/product
    // Handle both /api/v1 and /v1 paths for consistency with category endpoint
    const apiPath = this.baseUrl.includes("api.lookrooz.com")
      ? "/api/v1/customers/product"
      : "/v1/customers/product";
    return `${this.baseUrl}${apiPath}${
      queryParams.toString() ? `?${queryParams.toString()}` : ""
    }`;
  }

  /**
   * Get products with pagination, filtering, and sorting
   * @param params - Query parameters (page, limit, filters, sort)
   * @returns Paginated products response
   */
  async getProducts(
    params?: GetProductsParams
  ): Promise<ProductPaginationResponse> {
    const url = this.buildQueryUrl(params);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.statusText}`);
    }

    const result = await response.json();

    // Handle API response wrapper structure
    // API returns: { status, statusCode, message, data: { data: Product[], page, limit, count } }
    if (result.data && result.data.data && Array.isArray(result.data.data)) {
      return {
        data: result.data.data,
        page: result.data.page || params?.page || 1,
        limit: result.data.limit || params?.limit || 10,
        total: result.data.count || result.data.total || result.data.data.length,
      };
    }

    // Fallback: if structure is already correct, return as-is
    return result;
  }

  /**
   * Helper method to build filters JSON string
   * @param filters - FilterProductDto object
   * @returns JSON string
   */
  buildFilters(filters: FilterProductDto): string {
    return JSON.stringify(filters);
  }

  /**
   * Helper method to build sort JSON string
   * @param sort - Array of SortDto objects
   * @returns JSON string
   */
  buildSort(sort: SortDto[]): string {
    return JSON.stringify(sort);
  }
}

// Export a singleton instance
export const productRepository = new ProductRepository();

