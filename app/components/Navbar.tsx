"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import GoogleTranslate from "./GoogleTranslate";
import { SocialLinks } from "./ui";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Utility bar */}
      <div className="border-b border-line bg-surface text-[13px] text-ink-soft">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <a
              href="tel:+94812222633"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-brand"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={2} />
              +94 81 222 2633
            </a>
            <a
              href="mailto:info@newkandyfire.lk"
              className="hidden items-center gap-1.5 transition-colors hover:text-brand md:inline-flex"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={2} />
              info@newkandyfire.lk
            </a>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
              Kandy, Sri Lanka
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <SocialLinks />
            </div>
            <GoogleTranslate />
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/80">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="New Kandy Fire home">
            <Image
              src="/images/logo-no-bg.png"
              alt="New Kandy Fire - Fire Safety Solutions"
              width={1406}
              height={399}
              className="h-10 w-auto sm:h-11"
              priority
            />
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-lg px-3.5 py-2 text-[15px] font-medium transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute inset-x-3.5 -bottom-[15px] h-[2px] bg-brand transition-opacity ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-lg bg-brand px-4 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-brand-dark active:translate-y-px"
            >
              Get Quote
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:bg-surface lg:hidden"
          >
            {isOpen ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>

        {isOpen && (
          <div
            id="mobile-menu"
            className="animate-slideDown border-t border-line bg-canvas lg:hidden"
          >
            <nav className="mx-auto max-w-7xl px-4 py-3 sm:px-6" aria-label="Mobile">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between border-b border-line py-3.5 text-base font-medium last:border-b-0 ${
                      active ? "text-brand" : "text-ink"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex w-full items-center justify-center rounded-lg bg-brand px-4 py-3 text-base font-medium text-white"
              >
                Get Quote
              </Link>
              <div className="mt-4 flex justify-center pb-2">
                <SocialLinks size="md" />
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
