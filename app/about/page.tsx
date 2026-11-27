import NextImage from "next/image";
import {
  Shield,
  Bell,
  Flame,
  AlertTriangle,
  Check,
} from "lucide-react";
import { ButtonLink, PageHeader } from "../components/ui";

const ICON = { className: "h-5 w-5", strokeWidth: 1.75 } as const;

const services = [
  {
    icon: <Shield {...ICON} />,
    title: "Detection Service",
    description:
      "The quicker you know about the fire, the quicker you can fight the fire.",
  },
  {
    icon: <Bell {...ICON} />,
    title: "Alarm & Evacuation",
    description:
      "Protecting your people from fire means getting them away from the fire.",
  },
  {
    icon: <Flame {...ICON} />,
    title: "Extinguishing Services",
    description:
      "Protecting what matters. Extinguish the fire to protect people and places.",
  },
  {
    icon: <AlertTriangle {...ICON} />,
    title: "Danger Management",
    description:
      "Managing your building means managing your building's fire protection.",
  },
];

const team = [
  {
    name: "Jayalal Wasalthilake",
    role: "Managing Director",
    image: "/images/team/director.jpg",
  },
  {
    name: "Minidu Wasalthilaka",
    role: "Board of Directors",
    image: "/images/team/minidu.jpg",
  },
  {
    name: "Nishanthi Wasalthilake",
    role: "Board of Directors",
    image: "/images/team/nishanthi.jpg",
  },
];

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Available" },
];

const highlights = [
  "Certified Professionals",
  "Quality Guaranteed",
  "Nationwide Service",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About Us"
        title="About Us"
        description="Your Trusted Fire Safety Partner Since 2015 Protecting Lives and Property Across Sri Lanka"
      />

      {/* Who we are */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-7">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-surface">
              <NextImage
                src="/images/home-team.jpg"
                alt="New Kandy Fire Team"
                fill
                sizes="(min-width: 1024px) 700px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-[2.6rem] md:leading-[1.1]">
              Who We Are
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Our Company is managed according to the policy of good quality and
              rigorous management. We are offering a wide range of services
              including design consultation, supply, installation, inspection,
              and commissioning.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Since 2015, New Kandy Fire has been Sri Lanka&apos;s trusted
              partner in fire safety solutions. We combine technical expertise
              with a commitment to protecting lives and property across
              industrial, commercial, and residential sectors.
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-ink"
                >
                  <Check className="h-4 w-4 text-brand" strokeWidth={2.5} />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-surface">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-ink">
                {s.value}
              </dd>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* What we do */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-[2.6rem] md:leading-[1.1]">
            What We Do
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Comprehensive fire safety services tailored to your needs
          </p>

          <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl border border-line md:grid-cols-2">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`bg-white p-8 md:p-10 ${
                  i > 0 ? "border-t border-line" : ""
                } ${i === 1 ? "md:border-t-0" : ""} ${
                  i % 2 === 1 ? "md:border-l md:border-line" : ""
                }`}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  {service.icon}
                </span>
                <h3 className="mt-6 text-xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 max-w-[44ch] leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 md:grid-cols-2 md:gap-16 lg:px-8">
          <div className="border-l-2 border-brand pl-6 md:pl-8">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              Our Mission
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              To provide innovative, reliable, and cost-effective fire safety
              solutions that protect lives, property, and the environment. We
              strive to exceed industry standards through continuous
              improvement and exceptional customer service.
            </p>
          </div>
          <div className="border-l-2 border-ink pl-6 md:pl-8">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              Our Vision
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              To be Sri Lanka&apos;s most trusted fire safety partner,
              recognized for excellence in service delivery, technical
              expertise, and commitment to safeguarding communities. We aim to
              set new benchmarks in fire protection across all sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-[2.6rem] md:leading-[1.1]">
            Our Leadership Team
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Meet the experts behind New Kandy Fire
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <figure key={member.name}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface">
                  <NextImage
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="text-lg font-semibold text-ink">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-[15px] text-muted">
                    {member.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-xl bg-ink px-6 py-12 text-white md:flex-row md:items-center md:justify-between md:px-12 md:py-14">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              Partner With Us Today
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-white/70">
              Experience the difference of working with Sri Lanka&apos;s
              leading fire safety experts. Get a free consultation and discover
              how we can protect what matters most to you.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="inverse" arrow>
              Contact Us
            </ButtonLink>
            <ButtonLink href="/services" variant="ghostInverse">
              View Services
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
