import mockData from "./groceries-dairy.mock.json";
import type { Category, Item, ItemToBuy } from "./shopping";

export interface CategoryTodoPreview {
  id: string;
  itemId: string;
  name: string;
  done: boolean;
  dateAdded: string;
  doneDate: string | null;
}

export interface CategoryItemPreview {
  id: string;
  name: string;
}

export interface CategoryCard {
  id: string;
  name: string;
  totalTodos: number;
  remainingTodos: number;
  todos: CategoryTodoPreview[];
  remainingItems: CategoryItemPreview[];
}

function buildCategoryCard(
  category: Category,
  items: Item[],
  itemsToBuy: ItemToBuy[],
): CategoryCard {
  const categoryItems = items.filter(({ category: itemCategory }) => {
    return itemCategory.id === category.id;
  });
  const categoryTodos = itemsToBuy.filter(
    ({ item }) => item.category.id === category.id,
  );
  const todoItemIds = new Set(categoryTodos.map(({ item }) => item.id));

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
    remainingItems: categoryItems
      .filter((item) => !todoItemIds.has(item.id))
      .map(({ id, name }) => ({
        id,
        name,
      })),
  };
}

export function getCategoryCards(): CategoryCard[] {
  return mockData.categories.map((category) =>
    buildCategoryCard(category, mockData.items, mockData.itemsToBuy),
  );
}
