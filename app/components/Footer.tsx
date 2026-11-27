import Link from "next/link";
import Image from "next/image";
import { SocialLinks } from "./ui";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Image
              src="/images/logo-no-bg.png"
              alt="New Kandy Fire"
              width={1406}
              height={399}
              className="h-10 w-auto"
            />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              Leading fire safety equipment and solutions provider in Sri Lanka.
              Protecting lives and property with cutting-edge fire safety
              systems.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-ink">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[15px] text-muted transition-colors hover:text-ink"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-ink">Contact Us</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-muted">
              <li>
                <a
                  href="tel:+94812222633"
                  className="transition-colors hover:text-ink"
                >
                  +94 81 222 2633
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@newkandyfire.lk"
                  className="transition-colors hover:text-ink"
                >
                  info@newkandyfire.lk
                </a>
              </li>
              <li>Kandy, Sri Lanka</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-ink">Follow Us</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Stay connected with us on social media for updates and safety
              tips.
            </p>
            <div className="-ml-2 mt-3">
              <SocialLinks size="md" />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            Copyright &copy;{new Date().getFullYear()} New Kandy Fire. All
            Rights Reserved
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ink">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
