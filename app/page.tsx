import Footer from "@/components/footer";
import Header from "@/components/header";
import { getCategoryCards } from "@/models/category-cards";
import ShoppingList from "./shopping-list";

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

          <ShoppingList initialCategories={categories} />
        </div>
      </main>
      <Footer />
    </>
  );
}
