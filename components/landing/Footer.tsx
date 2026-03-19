import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-neutral-800/60">
      <Container>
        <div className="py-10 text-sm text-neutral-400">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} Dinky. All rights reserved.</div>
            <div className="flex items-center gap-5">
              <a href="#" className="hover:text-neutral-200">
                Privacy
              </a>
              <a href="#" className="hover:text-neutral-200">
                Security
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

