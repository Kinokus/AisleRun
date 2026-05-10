export default function Header() {
  return (
    <header className="flex w-full items-center justify-between border-b border-black/[.08] bg-white px-6 py-4 dark:border-white/[.145] dark:bg-black">
      <a
        href="/"
        className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
      >
        AisleRun
      </a>
      <nav aria-label="Primary navigation">
        <a
          href="https://github.com"
          className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}
