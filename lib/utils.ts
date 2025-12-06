import { Category } from "./types";

/**
 * Flattens categories and their children into a single array
 * @param categories - Array of categories (may have children)
 * @returns Flattened array of all categories (parents and children)
 */
export function flattenCategories(categories: Category[]): Category[] {
  const flattened: Category[] = [];

  function traverse(category: Category) {
    // Add the category itself
    flattened.push(category);

    // If it has children, add them recursively
    if (category.children && category.children.length > 0) {
      category.children.forEach((child) => {
        traverse(child);
      });
    }
  }

  categories.forEach((category) => {
    traverse(category);
  });

  return flattened;
}

/**
 * Checks if a category has children
 */
export function hasChildren(category: Category): boolean {
  return !!(category.children && category.children.length > 0);
}



