import Image from "next/image";
import Link from "next/link";
import {
  Flame,
  Shield,
  Bell,
  Wrench,
  Wind,
  Check,
  Phone,
  Mail,
  MapPin,
  Award,
  Users,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { ButtonLink, TextLink } from "./components/ui";

const ICON = { className: "h-5 w-5", strokeWidth: 1.75 } as const;

const services = [
  {
    icon: <Flame {...ICON} />,
    title: "Hose Reel Systems",
    description:
      "Designed & installed for industrial and commercial applications.",
    link: "/services#hose-reel",
  },
  {
    icon: <Shield {...ICON} />,
    title: "Fire Hydrant Systems",
    description:
      "Reliable underground network + hydrants for firefighting readiness.",
    link: "/services#hydrant",
  },
  {
    icon: <Bell {...ICON} />,
    title: "Fire Alarm Systems",
    description:
      "Conventional & addressable systems for early detection & alert.",
    link: "/services#alarm",
  },
  {
    icon: <Wrench {...ICON} />,
    title: "Refilling & New Installation",
    description: "Fire extinguisher servicing, refilling and new setup.",
    link: "/services#refilling",
  },
  {
    icon: <Wind {...ICON} />,
    title: "CO₂ & FM200 Flooding Systems",
    description: "Sensitive-area suppression without collateral damage.",
    link: "/services#flooding",
  },
  {
    icon: <Shield {...ICON} />,
    title: "Fire Blankets & Automated Fire Balls",
    description:
      "Innovative solutions for smothering fires before they spread.",
    link: "/services#blankets",
  },
];

const credentials = [
  {
    icon: <Award {...ICON} />,
    title: "Founded in 2015",
    description: "Nearly a decade of expertise",
  },
  {
    icon: <MapPin {...ICON} />,
    title: "Nationwide Coverage",
    description: "Serving all of Sri Lanka",
  },
  {
    icon: <Users {...ICON} />,
    title: "Certified Engineers",
    description: "Expert fire safety professionals",
  },
  {
    icon: <Clock {...ICON} />,
    title: "24/7 Support",
    description: "Rapid emergency response",
  },
];

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Projects Done" },
  { value: "24/7", label: "Support" },
  { value: "NFPA", label: "Certified by NFPA standards" },
];

// Border/padding per stat cell: 2x2 grid on mobile, single row on desktop
const statCellClasses = [
  "border-b border-line md:border-b-0",
  "border-b border-l border-line pl-6 md:border-b-0 md:pl-8",
  "md:border-l md:border-line md:pl-8",
  "border-l border-line pl-6 md:pl-8",
];

const projects = [
  {
    name: "Hela",
    category: "Manufacturing",
    description:
      "Complete fire safety system installation including fire extinguishers, alarm systems, and emergency evacuation planning for Sri Lanka's leading apparel manufacturer.",
    image: "/images/projects/hela.png",
  },
  {
    name: "One Galle Face",
    category: "Hospitality & Retail",
    description:
      "Comprehensive fire protection systems for the iconic mixed-use development, including advanced fire alarm systems and hydrant networks.",
    image: "/images/projects/onegalleface.jpg",
  },
  {
    name: "Crysbro",
    category: "Food Processing",
    description:
      "Industrial-grade fire suppression systems and safety equipment installation for one of Sri Lanka's largest poultry processing facilities.",
    image: "/images/projects/crysbro.webp",
  },
  {
    name: "Delight",
    category: "Food & Beverage",
    description:
      "Fire safety solutions including kitchen suppression systems, fire extinguishers, and staff training programs for the popular restaurant chain.",
    image: "/images/projects/images.png",
  },
  {
    name: "Seetha",
    category: "Manufacturing",
    description:
      "Complete fire detection and suppression system installation with regular maintenance services for the manufacturing facility.",
    image: "/images/projects/seetha.png",
  },
  {
    name: "Suwasevana Hospital",
    category: "Healthcare",
    description:
      "Advanced fire alarm systems, emergency lighting, and evacuation systems ensuring patient safety and regulatory compliance.",
    image: "/images/projects/suwasevana.jpg",
  },
];

const training = [
  "Practical fire drill training",
  "Emergency evacuation procedures",
  "Fire extinguisher operation",
  "First aid and safety protocols",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-10 sm:px-6 md:pt-14 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-7">
            <p className="nkf-rise inline-flex items-center gap-2 text-sm font-medium text-brand">
              <Shield className="h-4 w-4" strokeWidth={2} />
              Certified Fire Safety Experts Since 2015
            </p>
            <h1
              className="nkf-rise mt-5 text-[2.4rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl xl:text-[3.5rem]"
              style={{ animationDelay: "60ms" }}
            >
              Reliable fire protection{" "}
              <span className="text-brand">you can trust.</span>
            </h1>
            <p
              className="nkf-rise mt-6 max-w-[52ch] text-lg leading-relaxed text-muted"
              style={{ animationDelay: "120ms" }}
            >
              Complete fire protection solutions across Sri Lanka. From advanced
              detection systems to comprehensive training programs, we protect
              what matters most.
            </p>
            <div
              className="nkf-rise mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "180ms" }}
            >
              <ButtonLink href="/contact" arrow>
                Get Emergency Service
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                View Services
              </ButtonLink>
            </div>
          </div>

          <div
            className="nkf-rise lg:col-span-5"
            style={{ animationDelay: "100ms" }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
              <Image
                src="/images/home-training.jpg"
                alt="New Kandy Fire running an on-site fire safety training session"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="border-t border-line">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-6 md:py-8 ${statCellClasses[i]}`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                  {s.value}
                </dd>
                <dd className="mt-1 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-[2.6rem] md:leading-[1.1]">
                Our Services
              </h2>
              <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted">
                Comprehensive fire safety solutions tailored to your needs
              </p>
              <div className="mt-8">
                <TextLink href="/services">All services</TextLink>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.link}
                className="group border-t border-line py-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    {service.icon}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-muted transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    strokeWidth={1.75}
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 max-w-[42ch] text-[15px] leading-relaxed text-muted">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-surface py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-[2.6rem] md:leading-[1.1]">
            Why Choose Us
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Your trusted partner in fire safety excellence
          </p>

          <div className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((c, i) => (
              <div
                key={c.title}
                className={`sm:pr-8 ${
                  i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""
                }`}
              >
                <span className="text-brand">{c.icon}</span>
                <h3 className="mt-4 text-base font-semibold text-ink">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-[15px] text-muted">
                  {c.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-2">
            <a
              href="tel:+94771202780"
              className="group flex items-center gap-4 rounded-xl border border-line bg-white p-5 transition-colors hover:border-ink/25"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
                <Phone className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">Call Us Now</span>
                <span className="block text-lg font-semibold text-ink">
                  077-120-2780
                </span>
              </span>
            </a>
            <a
              href="mailto:info@newkandyfire.lk"
              className="group flex items-center gap-4 rounded-xl border border-line bg-white p-5 transition-colors hover:border-ink/25"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink text-white">
                <Mail className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">Email Us</span>
                <span className="block break-all text-lg font-semibold text-ink">
                  info@newkandyfire.lk
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-[2.6rem] md:leading-[1.1]">
              About New Kandy Fire
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              New Kandy Fire has been dedicated since 2015 to delivering
              end-to-end fire protection in Sri Lanka, from system design and
              installation to maintenance and training.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Based in Kadugannawa, we support residential, commercial and
              industrial clients with prompt service and certified equipment.
              Our commitment to safety excellence has made us a trusted name
              across the nation.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="secondary" arrow>
                Learn More About Us
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-surface">
              <Image
                src="/images/home-team.jpg"
                alt="New Kandy Fire Team"
                fill
                sizes="(min-width: 1024px) 700px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Training */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-xl bg-ink px-6 py-14 text-white md:px-12 md:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-white/60">Training</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-[2.4rem] md:leading-[1.1]">
                Fire Safety Training Programs
              </h2>
              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-white/75">
                We provide comprehensive fire safety training for your staff,
                including practical drills and emergency preparedness. Equip
                your team with the knowledge and skills to respond effectively
                in critical situations.
              </p>
              <div className="mt-8">
                <ButtonLink href="/contact" variant="inverse" arrow>
                  Book Training Session
                </ButtonLink>
              </div>
            </div>
            <ul className="grid grid-cols-1 gap-px self-center overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2 lg:col-span-6">
              {training.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 bg-ink p-6 text-[15px] text-white/90"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Past projects */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-[2.6rem] md:leading-[1.1]">
                Our Past Projects
              </h2>
              <p className="mt-4 max-w-xl text-lg text-muted">
                Trusted by Sri Lanka&apos;s leading brands and organizations
              </p>
            </div>
            <TextLink href="/projects">View All Projects</TextLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.name}>
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-line bg-white">
                  <Image
                    src={project.image}
                    alt={`${project.name} logo`}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-10"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold text-ink">
                    {project.name}
                  </h3>
                  <span className="shrink-0 text-sm text-muted">
                    {project.category}
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between md:py-20 lg:px-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Need Fire Safety Consultation?
            </h2>
            <p className="mt-3 max-w-xl text-lg text-muted">
              Get a free safety audit and expert recommendations for your
              property
            </p>
          </div>
          <ButtonLink href="/contact" arrow className="self-start md:self-auto">
            Request Free Audit
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
