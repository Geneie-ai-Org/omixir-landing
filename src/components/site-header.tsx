import { hashScroll } from "@/lib/scroll";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const CTA =
  "press inline-flex items-center rounded-md gradient-brand px-4 py-2 text-sm font-medium text-primary-foreground shadow-md shadow-primary/20 glow";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const openProducts = () => {
    window.clearTimeout(closeTimer.current);
    setProdOpen(true);
  };
  const closeProducts = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setProdOpen(false), 120);
  };

  useEffect(() => {
    if (!prodOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setProdOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [prodOpen]);

  return (
    <header
      className="sticky top-0 z-50 bg-background/85 backdrop-blur-md"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2" aria-label="Omixir Bioinformatics home">
          <img
            src="/image.svg"
            alt="Omixir Bioinformatics"
            className="h-14 w-auto"
            width={164}
            height={56}
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/">Home</NavLink>
          <SectionLink hash="about">About</SectionLink>
          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={openProducts}
            onMouseLeave={closeProducts}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setProdOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setProdOpen(false);
                triggerRef.current?.focus();
              }
            }}
          >
            <button
              ref={triggerRef}
              type="button"
              aria-haspopup="true"
              aria-expanded={prodOpen}
              aria-controls="products-menu"
              onClick={openProducts}
              className="flex items-center gap-1 rounded-sm text-sm font-medium text-foreground/80 transition-colors duration-150 hover:text-primary"
            >
              Products
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${prodOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              id="products-menu"
              className={`absolute left-1/2 top-full -ml-28 w-56 pt-3 transition-[visibility] duration-100 ${prodOpen ? "visible" : "invisible"}`}
            >
              <div
                className={`origin-top overflow-hidden rounded-xl border border-border bg-popover shadow-xl shadow-black/40 transition-[opacity,translate,scale] ease-out ${prodOpen ? "translate-y-0 scale-100 opacity-100 duration-[160ms]" : "-translate-y-1 scale-[0.985] opacity-0 duration-100"}`}
              >
                <Link
                  to="/products/assure"
                  onClick={() => setProdOpen(false)}
                  className="block px-4 py-3 transition-colors duration-150 hover:bg-muted"
                >
                  <div className="text-sm font-semibold text-foreground">Assure</div>
                  <div className="text-xs text-muted-foreground">Prenatal & rare disease</div>
                </Link>
                <a
                  href="https://geneie.chat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setProdOpen(false)}
                  className="block border-t border-border px-4 py-3 transition-colors duration-150 hover:bg-muted"
                >
                  <div className="text-sm font-semibold text-foreground">Geneie</div>
                  <div className="text-xs text-muted-foreground">AI genomics assistant</div>
                </a>
              </div>
            </div>
          </div>
          <SectionLink hash="technology">Technology</SectionLink>
          <SectionLink hash="contact">Contact</SectionLink>
        </nav>

        <div className="hidden md:block">
          <Link to="/" hash="contact" hashScrollIntoView={hashScroll()} className={CTA}>
            Request a Demo
          </Link>
        </div>

        <button
          className="-mr-2 rounded-md p-3 text-foreground transition-colors duration-150 hover:bg-muted md:hidden"
          ref={toggleRef}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full border-t border-border bg-background shadow-xl shadow-black/40 transition-[opacity,translate,visibility] ease-out md:hidden ${open ? "visible translate-y-0 opacity-100 duration-200" : "invisible -translate-y-1 opacity-0 duration-100"}`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
          <MobileLink to="/" onClick={() => setOpen(false)}>
            Home
          </MobileLink>
          <MobileSectionLink hash="about" onClick={() => setOpen(false)}>
            About
          </MobileSectionLink>
          <MobileLink to="/products/assure" onClick={() => setOpen(false)}>
            Assure
          </MobileLink>
          <a
            href="https://geneie.chat/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted"
          >
            Geneie
          </a>
          <MobileSectionLink hash="technology" onClick={() => setOpen(false)}>
            Technology
          </MobileSectionLink>
          <MobileSectionLink hash="contact" onClick={() => setOpen(false)}>
            Contact
          </MobileSectionLink>
          <Link
            to="/"
            hash="contact"
            hashScrollIntoView={hashScroll()}
            onClick={() => setOpen(false)}
            className={`${CTA} mt-2 justify-center py-3`}
          >
            Request a Demo
          </Link>
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="rounded-sm text-sm font-medium text-foreground/80 transition-colors duration-150 hover:text-primary"
      activeProps={{ className: "text-primary" }}
      activeOptions={{ exact: to === "/" }}
    >
      {children}
    </Link>
  );
}

function MobileLink({
  to,
  children,
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted"
    >
      {children}
    </Link>
  );
}

function SectionLink({ hash, children }: { hash: string; children: React.ReactNode }) {
  return (
    <Link
      to="/"
      hash={hash}
      hashScrollIntoView={hashScroll()}
      className="rounded-sm text-sm font-medium text-foreground/80 transition-colors duration-150 hover:text-primary"
    >
      {children}
    </Link>
  );
}

function MobileSectionLink({
  hash,
  children,
  onClick,
}: {
  hash: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      to="/"
      hash={hash}
      hashScrollIntoView={hashScroll()}
      onClick={onClick}
      className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted"
    >
      {children}
    </Link>
  );
}
