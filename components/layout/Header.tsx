import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-4 z-50 px-4 md:px-6">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between py-3">
        <Link href="/" className="group flex items-center gap-3">
          <span className="font-serif text-2xl font-extrabold tracking-tight text-indigo-charcoal transition-colors group-hover:text-primary dark:text-chai-cream md:text-3xl">
            Veenoe
          </span>
        </Link>
        <Link
          href="https://wa.me/917461810464"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-primary px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.24em] text-indigo-charcoal shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:-translate-y-0.5 active:scale-95 md:px-6 md:py-2.5 md:text-xs"
        >
          Contact Us
        </Link>
      </nav>
    </header>
  );
}
