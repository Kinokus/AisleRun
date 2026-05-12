import Footer from "@/components/footer";
import Header from "@/components/header";

export default function Home() {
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
        <h1>Shopping List</h1>
      </main>
      <Footer />
    </>
  )
}
