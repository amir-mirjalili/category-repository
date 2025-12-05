# Category Repository - Next.js App

A complete Next.js application for fetching and displaying categories from the Lookrooz API.

## Features

- ✅ Full Next.js 14 App Router application
- ✅ TypeScript type definitions
- ✅ API client for fetching categories
- ✅ React hooks for easy integration
- ✅ Reusable UI components for displaying categories
- ✅ Support for pagination
- ✅ Error handling and loading states
- ✅ Tailwind CSS for styling
- ✅ Responsive design

## Getting Started

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```
   Or update it with your actual API URL.

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
category-repository/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── categories/        # Categories pages
│   │   ├── page.tsx       # Categories list with pagination
│   │   ├── all/           # All categories page
│   │   └── [id]/          # Category detail page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── lib/                   # Category repository library
│   ├── category.repository.ts
│   ├── types.ts
│   ├── useCategories.ts
│   ├── CategoryCard.tsx
│   └── index.ts
└── ...config files
```

## Pages

- **Home** (`/`) - Landing page with navigation
- **Categories** (`/categories`) - Paginated categories list
- **All Categories** (`/categories/all`) - All categories in one page
- **Category Detail** (`/categories/[id]`) - Individual category page

## Usage

The app includes working examples of all features. You can also use the library components in your own pages:

### Using React Hooks (Client Components)

```tsx
'use client';

import { useCategories } from '@/lib/useCategories';
import { CategoryGrid } from '@/lib/CategoryCard';

export default function MyCategoriesPage() {
  const { data, loading, error } = useCategories({
    page: 1,
    limit: 12,
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Categories</h1>
      <CategoryGrid categories={data?.data || []} />
    </div>
  );
}
```

### Using Repository Directly (Server Components)

```tsx
import { categoryRepository } from '@/lib/category.repository';

export default async function ServerCategoriesPage() {
  const categories = await categoryRepository.getCategories({
    page: 1,
    limit: 20,
  });

  return (
    <div>
      {categories.data.map((category) => (
        <div key={category.id}>
          {category.photo && <img src={category.photo.path} alt={category.name} />}
          <h2>{category.name}</h2>
        </div>
      ))}
    </div>
  );
}
```

## API Reference

### Types

- `Category` - Category object with id, name, description, photo, etc.
- `File` - File object with path, fileName, size, etc.
- `PaginationResponse<T>` - Paginated response structure
- `GetCategoriesParams` - Parameters for fetching categories

### Repository Methods

- `getCategories(params?)` - Get categories with pagination
- `getCategoryById(id)` - Get a single category by ID
- `getAllCategories(limit?)` - Get all categories (fetches all pages)

### React Hooks

- `useCategories(params?)` - Hook for fetching categories with pagination
- `useCategory(id)` - Hook for fetching a single category
- `useAllCategories(limit?)` - Hook for fetching all categories

### Components

- `CategoryCard` - Individual category card component
- `CategoryGrid` - Grid layout for multiple categories

## API Endpoints

The repository uses the following endpoints:

- `GET /v1/customers/category` - Get all categories (with pagination)
- `GET /v1/customers/category/:id` - Get a single category

## Query Parameters

- `page` (number) - Page number (default: 1)
- `limit` (number) - Items per page (default: 10)
- `filters` (string) - JSON string for filtering
- `sort` (string) - JSON string for sorting

## Example Response

```json
{
  "data": [
    {
      "id": "123",
      "name": "Electronics",
      "description": "Electronic products",
      "photo": {
        "id": "456",
        "path": "https://example.com/image.jpg",
        "fileName": "image.jpg",
        "originalName": "electronics.jpg",
        "size": 102400,
        "type": "image/jpeg"
      },
      "order": 1,
      "productCount": 42
    }
  ],
  "hasNextPage": true,
  "count": 100,
  "page": 1,
  "limit": 10
}
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Notes

- The API endpoints are public (no authentication required)
- Photo URLs are provided in the `photo.path` field
- Categories can have parent/child relationships
- The `productCount` field shows how many products are in each category
- Make sure to set `NEXT_PUBLIC_API_URL` in your `.env.local` file before running the app
