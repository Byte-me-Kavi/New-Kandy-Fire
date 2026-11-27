import NextImage from "next/image";
import { ButtonLink, PageHeader } from "../components/ui";

type Project = {
  name: string;
  category: string;
  location: string;
  image: string;
  description: string;
  /** Image is a logo on a white/transparent background: show it padded, not cropped */
  logo?: boolean;
};

const projects: Project[] = [
  {
    name: "Suwasewana Hospital Pvt Ltd",
    category: "Healthcare",
    location: "Kandy",
    image: "/images/projects/suwasevana.jpg",
    logo: true,
    description:
      "Complete fire safety systems including alarms, extinguishers, and emergency evacuation planning for patient safety.",
  },
  {
    name: "Asgiri Mahaviharaya - Rest",
    category: "Religious & Cultural",
    location: "Mahanuwara",
    image: "/images/services/asgiri.jpeg",
    description:
      "Fire protection for heritage buildings and public assembly areas with sensitive, non-intrusive installations.",
  },
  {
    name: "The Grand Kandyan Hotel",
    category: "Hospitality",
    location: "Kandy",
    image: "/images/services/Grand-Kandyan.jpg",
    description:
      "Comprehensive hotel fire safety: detection systems, suppression equipment, kitchen systems, and staff training.",
  },
  {
    name: "PVR Cinema - One Galle Face",
    category: "Entertainment & Retail",
    location: "Colombo",
    image: "/images/projects/onegalleface.jpg",
    description:
      "Advanced fire alarm and suppression systems for high-occupancy cinema and retail complex.",
  },
  {
    name: "All Ceylon",
    category: "Commercial",
    location: "Sri Lanka",
    image: "/images/services/apparel.png",
    description:
      "Multi-site fire safety installations and ongoing maintenance contracts across locations.",
  },
  {
    name: "Hela Clothing Pvt LTD",
    category: "Manufacturing",
    location: "Sri Lanka",
    image: "/images/projects/hela.png",
    logo: true,
    description:
      "Industrial fire protection including hydrant systems, extinguishers, and worker training programs.",
  },
  {
    name: "Celogen Lanka",
    category: "Manufacturing",
    location: "Sri Lanka",
    image: "/images/services/celogen.jpeg",
    description:
      "Specialized fire suppression for manufacturing processes and storage facilities.",
  },
  {
    name: "Original Apparel Hanguranketha",
    category: "Manufacturing",
    location: "Hanguranketha",
    image: "/images/services/apparel.png",
    description:
      "Factory fire safety systems, regular inspections, and emergency response drills.",
  },
  {
    name: "Kandy City Center",
    category: "Retail & Commercial",
    location: "Kandy",
    image: "/images/services/Grand-Kandyan.jpg",
    description:
      "Shopping complex fire protection: alarms, sprinklers, exit signage, and evacuation systems.",
  },
  {
    name: "Little England Cottages",
    category: "Hospitality",
    location: "Nuwara Eliya",
    image: "/images/services/liitle-england.png",
    description:
      "Boutique hospitality fire safety with aesthetically integrated detection and suppression.",
  },
  {
    name: "Devon Restaurant",
    category: "Food & Beverage",
    location: "Kandy",
    image: "/images/services/devon.png",
    description:
      "Kitchen fire suppression systems, extinguishers, and staff training for restaurant safety.",
  },
  {
    name: "Delight Group",
    category: "Food & Beverage",
    location: "Sri Lanka",
    image: "/images/projects/delight.png",
    description:
      "Multi-location fire safety for restaurant chain including kitchen systems and regular servicing.",
  },
  {
    name: "Seetha Holdings",
    category: "Manufacturing",
    location: "Sri Lanka",
    image: "/images/projects/seetha.png",
    description:
      "Industrial fire protection with clean agent systems and maintenance contracts.",
  },
  {
    name: "Kelun Life Sciences",
    category: "Pharmaceutical",
    location: "Sri Lanka",
    image: "/images/services/kelun.jpeg",
    description:
      "Specialized suppression for sensitive pharmaceutical manufacturing and storage areas.",
  },
  {
    name: "Kandy Post Office",
    category: "Government & Public",
    location: "Kandy",
    image: "/images/services/kandy-post.jpg",
    description:
      "Fire safety upgrades for public service building including detection and manual systems.",
  },
  {
    name: "All Ceylon Electricity Board",
    category: "Government & Utilities",
    location: "Sri Lanka",
    image: "/images/services/ceylon-electricity.jpg",
    logo: true,
    description:
      "Electrical facility fire protection with specialized systems for high-risk areas.",
  },
  {
    name: "CRYSBRO Group of Companies",
    category: "Food Processing",
    location: "Sri Lanka",
    image: "/images/projects/crysbro.webp",
    logo: true,
    description:
      "Large-scale industrial fire protection for poultry processing facilities nationwide.",
  },
  {
    name: "Embilmeegama Tea Factory",
    category: "Manufacturing",
    location: "Embilmeegama",
    image: "/images/services/Embilmeegama-Tea-Factory.png",
    description:
      "Fire safety for tea processing facility including suppression and early warning systems.",
  },
  {
    name: "Home Aselro Holding",
    category: "Commercial",
    location: "Sri Lanka",
    image: "/images/services/Home-Aselro-Holding.png",
    logo: true,
    description:
      "Corporate fire safety systems, maintenance services, and compliance audits.",
  },
  {
    name: "Cafe The Vibe",
    category: "Food & Beverage",
    location: "Kandy",
    image: "/images/services/cafe-vibe.jpeg",
    description:
      "A large, popular café in Kandy. Installed kitchen suppression, extinguishers, and staff training to ensure safe service operations.",
  },
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "10+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support" },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        crumb="Projects"
        title="Our Projects"
        description="Trusted by leading organizations across Sri Lanka delivering excellence in fire safety solutions"
      />

      {/* Stats */}
      <section className="border-b border-line">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-ink">
                {s.value}
              </dd>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {projects.map((project) => (
            <article key={project.name} className="group">
              <div
                className={`relative aspect-square overflow-hidden rounded-xl ${
                  project.logo ? "border border-line bg-white" : "bg-surface"
                }`}
              >
                <NextImage
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className={
                    project.logo
                      ? "object-contain p-10"
                      : "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  }
                />
              </div>
              <h3 className="mt-4 text-base font-semibold leading-snug text-ink">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {project.category} · {project.location}
              </p>
              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-xl bg-ink px-6 py-12 text-white md:flex-row md:items-center md:justify-between md:px-12 md:py-14">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              Ready to Protect Your Property?
            </h2>
            <p className="mt-3 max-w-xl text-lg text-white/70">
              Join these leading organizations in ensuring comprehensive fire
              safety. Contact us for a free consultation and site survey.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="inverse" arrow>
              Get Free Consultation
            </ButtonLink>
            <ButtonLink href="/services" variant="ghostInverse">
              View Our Services
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
