import Link from "next/link";

export default function Header() {
  return (
    <header className="flex w-full items-center justify-between border-b border-black/[.08] bg-white px-6 py-4 dark:border-white/[.145] dark:bg-black">
      <Link
        href="/"
        className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
      >
        AisleRun
      </Link>
      <nav aria-label="Primary navigation">
        <a
          href="#shopping-list"
          className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          Shopping List
        </a>
      </nav>
    </header>
  );
}
