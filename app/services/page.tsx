import NextImage from "next/image";
import {
  Flame,
  Shield,
  Bell,
  Wrench,
  Wind,
  CheckCircle,
  Check,
  Play,
  ScanSearch,
  Hammer,
} from "lucide-react";
import { ButtonLink, PageHeader } from "../components/ui";

const ICON = { className: "h-5 w-5", strokeWidth: 1.75 } as const;

const services = [
  {
    id: "hose-reel",
    title: "Hose Reel Systems",
    image: "/images/services/hose-reel.jpg",
    short: "Designed & installed for industrial and commercial applications.",
    long: [
      "Hose reel systems provide a controlled reel of hose for fast firefighting response inside buildings. We design systems to meet NFPA standards and local regulations, specifying hose length, diameter and mounting suitable for the building type.",
      "Installation includes wall-mounted cabinets, pressure testing, and a full commissioning report. We also provide user training so staff know how to access and operate hose reels safely during an emergency.",
    ],
    icon: <Flame {...ICON} />,
  },
  {
    id: "hydrant",
    title: "Fire Hydrant Systems",
    image: "/images/services/fire-hydrant.jpg",
    short:
      "Reliable underground network + hydrants for firefighting readiness.",
    long: [
      "Our fire hydrant systems include underground mains, branch lines, hydrant posts and valves designed for optimal flow rates. We model hydraulic performance to ensure adequate pressure and coverage for expected fire scenarios.",
      "We offer installation, testing (flushing and flow tests), and regular maintenance contracts to keep hydrants operational and compliant with local codes.",
    ],
    icon: <Shield {...ICON} />,
  },
  {
    id: "alarm",
    title: "Fire Alarm Systems",
    image: "/images/services/fire-alarm.jpg",
    short: "Conventional & addressable systems for early detection & alert.",
    long: [
      "We supply and install both conventional and addressable fire alarm systems. Addressable systems provide precise device-level diagnostics and faster fault isolation, making them ideal for larger or more complex buildings.",
      "Services include detector selection (optical, heat, multi-sensor), control panel installation, notification appliances, emergency voice alarm systems (EVAS) and integration with building management systems where required.",
    ],
    icon: <Bell {...ICON} />,
  },
  {
    id: "refilling",
    title: "Refilling & New Installation",
    image: "/images/services/refilling.jpg",
    short: "Fire extinguisher servicing, refilling and new setup.",
    long: [
      "We service and refill handheld extinguishers (ABC, CO₂, water, foam) following manufacturer recommendations and regulatory requirements. Each service includes pressure checks, cylinder inspection, and recharging with certified agents.",
      "New installations are carried out to suit risk profiles, selecting correct capacities and types for kitchens, electrical rooms, machinery spaces and public areas.",
    ],
    icon: <Wrench {...ICON} />,
  },
  {
    id: "flooding",
    title: "CO₂ & FM200 Flooding Systems",
    image: "/images/services/co2.jpg",
    short: "Sensitive-area suppression without collateral damage.",
    long: [
      "Clean agent systems such as CO₂ and FM-200 are suitable for server rooms, archives, and other sensitive areas where water would cause unacceptable damage. We design gas distribution networks, cylinders, and control sequences to ensure fast, safe discharge.",
      "Our services include risk assessment, system design, installation, gas charge, and annual maintenance checks to verify concentrations and integrity.",
    ],
    icon: <Wind {...ICON} />,
  },
  {
    id: "blankets",
    title: "Fire Blankets & Automated Fire Balls",
    image: "/images/services/fire-ball.jpg",
    short: "Innovative solutions for smothering fires before they spread.",
    long: [
      "Fire blankets are a low-cost, easy-to-use solution for small kitchen fires and personal protection. Automated fire balls are novel devices that self-activate when exposed to flame and can rapidly suppress small localized fires.",
      "We supply certified fire blankets, demo their correct use, and recommend suitable placements for maximum effectiveness.",
    ],
    icon: <CheckCircle {...ICON} />,
  },
  {
    id: "protection-detection",
    title: "Fire Protection & Detection",
    image: "/images/services/detect.jpg",
    short:
      "Comprehensive measures and systems to prevent, detect, and suppress fires.",
    long: [
      "Fire protection and detection services encompass a range of measures and systems aimed at preventing, detecting, and suppressing fires to ensure the safety of people and property. Our comprehensive approach includes risk assessment, system design, and implementation of cutting-edge technology.",
      "We provide complete solutions including smoke detectors, heat sensors, flame detectors, manual call points, and integrated monitoring systems that work together to provide early warning and rapid response to fire incidents.",
    ],
    icon: <ScanSearch {...ICON} />,
  },
  {
    id: "repair",
    title: "All Items Repair",
    image: "/images/services/repair.jpg",
    short: "Expert repair services for all fire safety equipment and systems.",
    long: [
      "These repair services typically involve diagnosing the issue, replacing faulty components, fixing damaged parts, and restoring the item to its working condition. Our experienced technicians are equipped to handle repairs for all types of fire safety equipment.",
      "We offer comprehensive repair services for fire extinguishers, alarm systems, sprinkler systems, hydrant systems, and all associated components. Each repair includes thorough testing and certification to ensure equipment meets safety standards and operates reliably.",
    ],
    icon: <Hammer {...ICON} />,
  },
];

const included = [
  "Site survey & risk assessment",
  "Custom design & specification",
  "Professional installation and testing",
  "Commissioning report & certification",
  "Planned maintenance & emergency support",
];

const trainingTopics = [
  "Fire risk awareness & legal responsibilities",
  "Fire extinguisher types, selection & hands-on use",
  "Evacuation procedures and assembly point management",
  "Use of hose reels and hydrant outlets",
  "Practical drills tailored to your site layout",
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumb="Services"
        title="Our Services"
        description="Comprehensive fire safety solutions tailored to protect your people, property and peace of mind"
      />

      {/* Included with every service */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-ink-soft">
            {included.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-brand" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
        {/* Index */}
        <aside className="hidden lg:col-span-3 lg:block">
          <nav
            aria-label="Services on this page"
            className="sticky top-28 border-l border-line"
          >
            <ul className="space-y-1">
              {services.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-brand hover:text-ink"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#training"
                  className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-brand hover:text-ink"
                >
                  Training Programs
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Detailed services */}
        <div className="lg:col-span-9">
          {services.map((s, i) => (
            <article
              id={s.id}
              key={s.id}
              className={`grid grid-cols-1 gap-8 md:grid-cols-12 ${
                i === 0 ? "" : "mt-14 border-t border-line pt-14"
              }`}
            >
              <div className="md:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    {s.icon}
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight text-ink">
                    {s.title}
                  </h2>
                </div>
                <p className="mt-3 text-[15px] font-medium text-ink-soft">
                  {s.short}
                </p>
                <p className="mt-5 leading-relaxed text-muted">{s.long[0]}</p>
                <p className="mt-4 leading-relaxed text-muted">{s.long[1]}</p>
              </div>
              <div className="md:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
                  <NextImage
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </article>
          ))}

          {/* Training */}
          <section
            id="training"
            className="mt-20 rounded-xl border border-line bg-surface p-6 md:p-10"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-ink">
              Fire Safety Training Programs
            </h2>
            <p className="mt-3 max-w-[60ch] text-lg text-muted">
              Equip your team with the knowledge and skills to respond
              effectively in critical situations
            </p>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white">
                <NextImage
                  src="/images/home-training.jpg"
                  alt="Fire Safety Training"
                  fill
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-ink">
                  Industry Training Programs
                </h3>
                <p className="mt-3 leading-relaxed text-muted">
                  We deliver practical, industry-focused fire safety training
                  designed to prepare your staff for real emergencies. Programs
                  are available for manufacturing facilities, commercial
                  properties, hospitality sites and institutional clients.
                </p>

                <h4 className="mt-7 text-sm font-semibold text-ink">
                  What We Cover
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {trainingTopics.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] text-ink-soft"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-brand"
                        strokeWidth={2.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-l-2 border-brand pl-4 text-sm leading-relaxed text-muted">
                  Courses can be run on-site at your facility or at our training
                  centre. We tailor the length and content to your workforce,
                  from short awareness sessions to full practical drills.
                </p>

                <div className="mt-8">
                  <ButtonLink href="/contact" arrow>
                    Book Training Session
                  </ButtonLink>
                </div>
              </div>
            </div>

            {/* Training video */}
            <div className="mt-12 border-t border-line pt-10">
              <h3 className="text-xl font-semibold text-ink">
                Training Videos
              </h3>
              <p className="mt-2 text-muted">
                Watch our recent on-site training sessions and practical
                demonstrations
              </p>

              <a
                href="https://youtu.be/_7FezXBCPaQ?si=3ZiOHTuRb-CSOfxd"
                target="_blank"
                rel="noreferrer"
                className="group mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-2"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl bg-ink">
                  <NextImage
                    src="https://img.youtube.com/vi/_7FezXBCPaQ/maxresdefault.jpg"
                    alt="Practical fire drill training video"
                    fill
                    sizes="(min-width: 640px) 400px, 100vw"
                    className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-ink transition-transform duration-200 group-hover:scale-105">
                      <Play
                        className="ml-0.5 h-5 w-5 fill-current"
                        strokeWidth={0}
                      />
                    </span>
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-ink transition-colors group-hover:text-brand">
                    Practical Fire Drill
                  </h4>
                  <p className="mt-1.5 text-[15px] text-muted">
                    Hands-on extinguisher and evacuation training demonstration
                  </p>
                </div>
              </a>
            </div>
          </section>

          {/* Contact */}
          <section className="mt-16 grid grid-cols-1 gap-6 border-t border-line pt-12 md:grid-cols-2 md:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                Get In Touch
              </h2>
              <p className="mt-2 text-muted">
                For quotes, site surveys and training enquiries, contact our
                team.
              </p>
              <p className="mt-1 text-sm text-muted">
                Based in Kandy - we serve clients across Sri Lanka
              </p>
            </div>
            <div className="flex flex-col gap-1 md:items-end">
              <a
                href="tel:+94771202780"
                className="text-xl font-semibold text-brand hover:text-brand-dark"
              >
                077 120 2780
              </a>
              <a
                href="mailto:info@newkandyfire.lk"
                className="text-lg font-medium text-ink hover:text-brand"
              >
                info@newkandyfire.lk
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
