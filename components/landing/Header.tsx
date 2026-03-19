import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800/50 bg-neutral-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-neutral-100">
          Dinky
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <a
            href="#what-you-get"
            className="text-sm text-neutral-300 transition-colors hover:text-neutral-100"
          >
            What you get
          </a>
          <a
            href="#how-it-works"
            className="text-sm text-neutral-300 transition-colors hover:text-neutral-100"
          >
            How it works
          </a>
          <a
            href="#faq"
            className="text-sm text-neutral-300 transition-colors hover:text-neutral-100"
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a href="#free-audit-form" className="hidden sm:block">
            <Button variant="default" size="sm">
              Request your free audit
            </Button>
          </a>
          <a href="#free-audit-form" className="sm:hidden">
            <Button variant="default" size="sm">
              Free audit
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}

