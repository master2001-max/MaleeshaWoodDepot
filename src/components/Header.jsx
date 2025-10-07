import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-foreground-light/10 dark:border-foreground-dark/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <svg
              className="h-8 w-8 text-primary"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                fill="currentColor"
                d="M12.08 24L4 19.25 9.96 8.75l8.08 4.74V4h11.91v9.5l8.08-4.75L44 19.25 35.92 24 44 28.75 38.04 39.25l-8.08-4.74V44H18.04v-9.5l-8.08 4.75L4 28.75 12.08 24Z"
              />
            </svg>
            <h1 className="text-xl font-bold">Wood Depot</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              className="text-sm font-medium hover:text-primary transition-colors"
              href="/"
            >
              Home
            </Link>
            <Link
              className="text-sm font-medium hover:text-primary transition-colors"
              href="/catalog"
            >
              Catalog
            </Link>
            <Link
              className="text-sm font-medium hover:text-primary transition-colors"
              href="/about"
            >
              About Us
            </Link>
            <Link
              className="text-sm font-medium hover:text-primary transition-colors"
              href="/contact"
            >
              Contact
            </Link>
          </nav>

          {/* Icons / Language */}
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 rounded-lg text-sm font-bold bg-foreground-light/5 dark:bg-foreground-dark/5 hover:bg-foreground-light/10 dark:hover:bg-foreground-dark/10 transition-colors">
              EN/SI
            </button>
            <button className="p-2 rounded-lg bg-foreground-light/5 dark:bg-foreground-dark/5 hover:bg-foreground-light/10 dark:hover:bg-foreground-dark/10 transition-colors">
              🔍
            </button>
            <button className="p-2 rounded-lg bg-foreground-light/5 dark:bg-foreground-dark/5 hover:bg-foreground-light/10 dark:hover:bg-foreground-dark/10 transition-colors">
              🛒
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
