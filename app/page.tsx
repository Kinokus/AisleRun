import Footer from "@/components/footer";
import Header from "@/components/header";
import { getCategoryCards } from "@/models/category-cards";

export default function Home() {
  const categories = getCategoryCards();

  return (
    <>
      <Header />
      <main
        id="shopping-list"
        className="
        flex 
        w-full 
        max-w-3xl 
        flex-col 
        items-center 
        justify-between 
        bg-white 
        px-2 
        py-2 
        dark:bg-black 
        sm:items-start 
        h-full 
        flex-grow 
        flex-shrink"
      >
        <div className="w-full space-y-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Grocery Categories
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Shopping List
            </h1>
          </div>

          <section
            aria-label="Shopping categories"
            className="grid w-full gap-4 sm:grid-cols-2"
          >
            {categories.map((category) => (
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
                      {category.remainingTodos} of {category.totalTodos} left
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200 dark:bg-black dark:text-zinc-300 dark:ring-zinc-800">
                    Mini todo
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {category.todos.map((todo) => (
                    <li
                      key={todo.id}
                      className="flex items-center gap-3 rounded-xl bg-white px-3 py-2 text-sm text-zinc-800 ring-1 ring-zinc-200 dark:bg-black dark:text-zinc-200 dark:ring-zinc-800"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 rounded-full ${
                          todo.done ? "bg-emerald-500" : "bg-amber-500"
                        }`}
                      />
                      <span className={todo.done ? "line-through opacity-60" : ""}>
                        {todo.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
