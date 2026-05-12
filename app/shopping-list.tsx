"use client";

import { useState } from "react";
import type {
  CategoryCard,
  CategoryItemPreview,
  CategoryTodoPreview,
} from "@/models/category-cards";

interface ShoppingTodo extends CategoryTodoPreview {
  archived?: boolean;
}

interface ShoppingCategory
  extends Omit<CategoryCard, "remainingTodos" | "todos" | "totalTodos"> {
  todos: ShoppingTodo[];
}

function getVisibleTodos(todos: ShoppingTodo[]) {
  const activeTodos = todos.filter((todo) => !todo.archived);

  return [
    ...activeTodos.filter((todo) => !todo.done),
    ...activeTodos.filter((todo) => todo.done),
  ];
}

function createUndoneTodo(
  item: Pick<CategoryItemPreview, "id" | "name">,
  dateAdded: string,
): ShoppingTodo {
  return {
    id: `${item.id}-${crypto.randomUUID()}`,
    itemId: item.id,
    name: item.name,
    done: false,
    dateAdded,
    doneDate: null,
  };
}

export default function ShoppingList({
  initialCategories,
}: {
  initialCategories: CategoryCard[];
}) {
  const [categories, setCategories] = useState<ShoppingCategory[]>(() =>
    initialCategories.map(({ todos, ...category }) => ({
      ...category,
      todos,
    })),
  );

  function handleTodoClick(categoryId: string, todoId: string) {
    const now = new Date().toISOString();

    setCategories((currentCategories) =>
      currentCategories.map((category) => {
        if (category.id !== categoryId) {
          return category;
        }

        const clickedTodo = category.todos.find((todo) => todo.id === todoId);

        if (!clickedTodo) {
          return category;
        }

        if (!clickedTodo.done) {
          return {
            ...category,
            todos: category.todos.map((todo) =>
              todo.id === todoId
                ? {
                    ...todo,
                    done: true,
                    doneDate: now,
                  }
                : todo,
            ),
          };
        }

        return {
          ...category,
          todos: [
            ...category.todos.map((todo) =>
              todo.id === todoId ? { ...todo, archived: true } : todo,
            ),
            createUndoneTodo(
              { id: clickedTodo.itemId, name: clickedTodo.name },
              now,
            ),
          ],
        };
      }),
    );
  }

  function handleRemainingItemClick(categoryId: string, itemId: string) {
    const now = new Date().toISOString();

    setCategories((currentCategories) =>
      currentCategories.map((category) => {
        if (category.id !== categoryId) {
          return category;
        }

        const clickedItem = category.remainingItems.find(
          (item) => item.id === itemId,
        );

        if (!clickedItem) {
          return category;
        }

        return {
          ...category,
          todos: [...category.todos, createUndoneTodo(clickedItem, now)],
          remainingItems: category.remainingItems.filter(
            (item) => item.id !== itemId,
          ),
        };
      }),
    );
  }

  return (
    <section
      aria-label="Shopping categories"
      className="grid w-full gap-4 sm:grid-cols-2"
    >
      {categories.map((category) => {
        const activeTodos = category.todos.filter((todo) => !todo.archived);
        const remainingTodos = activeTodos.filter((todo) => !todo.done).length;
        const visibleTodos = getVisibleTodos(category.todos);

        return (
          <article
            key={category.id}
            className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                  {category.name}
                </h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {remainingTodos} of {activeTodos.length} left
                </p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200 dark:bg-black dark:text-zinc-300 dark:ring-zinc-800">
                Mini todo
              </span>
            </div>

            <ul className="mt-4 space-y-2">
              {visibleTodos.map((todo) => (
                <li key={todo.id}>
                  <button
                    type="button"
                    onClick={() => handleTodoClick(category.id, todo.id)}
                    className="flex w-full items-center gap-3 rounded-xl bg-white px-3 py-2 text-left text-sm text-zinc-800 ring-1 ring-zinc-200 transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:bg-black dark:text-zinc-200 dark:ring-zinc-800 dark:hover:bg-zinc-900 dark:focus-visible:outline-zinc-50"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full ${
                        todo.done ? "bg-emerald-500" : "bg-amber-500"
                      }`}
                    />
                    <span
                      className={todo.done ? "line-through opacity-60" : ""}
                    >
                      {todo.name}
                    </span>
                  </button>
                </li>
              ))}
              {category.remainingItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() =>
                      handleRemainingItemClick(category.id, item.id)
                    }
                    className="flex w-full items-center gap-3 rounded-xl bg-zinc-100 px-3 py-2 text-left text-sm text-zinc-500 ring-1 ring-zinc-200 transition hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:bg-zinc-900 dark:text-zinc-500 dark:ring-zinc-800 dark:hover:bg-zinc-800 dark:focus-visible:outline-zinc-50"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700"
                    />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </section>
  );
}
