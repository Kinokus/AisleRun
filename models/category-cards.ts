import mockData from "./groceries-dairy.mock.json";
import type { Category, ItemToBuy } from "./shopping";

export interface CategoryTodoPreview {
  id: string;
  itemId: string;
  name: string;
  done: boolean;
  dateAdded: string;
  doneDate: string | null;
}

export interface CategoryCard {
  id: string;
  name: string;
  totalTodos: number;
  remainingTodos: number;
  todos: CategoryTodoPreview[];
}

function buildCategoryCard(category: Category, itemsToBuy: ItemToBuy[]): CategoryCard {
  const categoryTodos = itemsToBuy.filter(
    ({ item }) => item.category.id === category.id,
  );

  return {
    id: category.id,
    name: category.name,
    totalTodos: categoryTodos.length,
    remainingTodos: categoryTodos.filter(({ done }) => !done).length,
    todos: categoryTodos.map(({ item, dateAdded, done, doneDate }) => ({
      id: `${item.id}-${dateAdded}`,
      itemId: item.id,
      name: item.name,
      done,
      dateAdded,
      doneDate,
    })),
  };
}

export function getCategoryCards(): CategoryCard[] {
  return mockData.categories.map((category) =>
    buildCategoryCard(category, mockData.itemsToBuy),
  );
}
