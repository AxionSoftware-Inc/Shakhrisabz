"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/site-content";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isScrolledRef = useRef(false);

  useEffect(() => {
    let frameId = 0;

    const syncScrolledState = () => {
      frameId = 0;
      const nextIsScrolled = window.scrollY > 24;

      if (nextIsScrolled !== isScrolledRef.current) {
        isScrolledRef.current = nextIsScrolled;
        setIsScrolled(nextIsScrolled);
      }
    };

    syncScrolledState();

    const onScroll = () => {
      if (frameId) {
        return;
      }

      frameId = window.requestAnimationFrame(syncScrolledState);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <header className={`nav-shell ${isScrolled ? "nav-shell--solid" : "nav-shell--overlay"}`}>
      <div className="container mx-auto flex items-center justify-between px-5 lg:px-8">
        <Link
          href="/"
          className={`font-playfair text-lg font-bold tracking-[0.16em] md:text-2xl ${
            isScrolled ? "text-dark" : "text-white"
          }`}
          aria-label="Bosh sahifa"
        >
          {site.brand}
        </Link>

        <nav className="hidden items-center gap-6 xl:gap-7 lg:flex">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  active
                    ? isScrolled
                      ? "text-primary"
                      : "text-gold"
                    : isScrolled
                      ? "text-dark/80 hover:text-primary"
                      : "text-white/90 hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border lg:hidden ${
            isScrolled
              ? "border-black/15 bg-white text-dark"
              : "border-white/35 bg-white/10 text-white"
          }`}
          aria-label="Menyu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`lg:hidden ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        } transition-opacity duration-300`}
      >
        <div className="container mx-auto px-5 pb-5 pt-3">
          <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-xl">
            <nav className="flex flex-col">
              {navigation.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                      active ? "bg-primary/10 text-primary" : "text-dark/80 hover:bg-black/5"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
