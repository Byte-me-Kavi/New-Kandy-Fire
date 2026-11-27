import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "inverse" | "ghostInverse";
  arrow?: boolean;
  className?: string;
};

const buttonBase =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-3 text-[15px] font-medium transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px";

const buttonVariants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary:
    "border border-line bg-white text-ink hover:border-ink/30 hover:bg-surface",
  inverse: "bg-white text-ink hover:bg-surface",
  ghostInverse:
    "border border-white/20 text-white hover:border-white/40 hover:bg-white/10",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`${buttonBase} ${buttonVariants[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={2}
        />
      )}
    </Link>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-ink underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:decoration-brand"
    >
      {children}
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        strokeWidth={2}
      />
    </Link>
  );
}

export function PageHeader({
  title,
  description,
  crumb,
}: {
  title: string;
  description: string;
  crumb: string;
}) {
  return (
    <section className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 md:pb-20 md:pt-16 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-1.5 text-sm text-muted"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
          <span className="text-ink">{crumb}</span>
        </nav>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
          {description}
        </p>
      </div>
    </section>
  );
}

export const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebookF },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
  { label: "Instagram", href: "https://instagram.com", Icon: FaInstagram },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@NewKandyFireOfficial",
    Icon: FaYoutube,
  },
];

export function SocialLinks({ size = "sm" }: { size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const icon = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <div className="flex items-center gap-1">
      {socialLinks.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={`${box} inline-flex items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-ink`}
        >
          <Icon className={icon} />
        </a>
      ))}
    </div>
  );
}
