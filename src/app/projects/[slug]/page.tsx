import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, Check, Phone, MessageCircle, ExternalLink, ShieldCheck, Download} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import EnquiryButton from "@/components/ui/EnquiryButton";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectGallery from "@/components/projects/ProjectGallery";
import { projects, getProjectBySlug } from "@/data/projects";
import { site } from "@/data/site";
import BrochureSection from "@/components/projects/BrochureSection";
import NearbySection from "@/components/projects/NearbySection";
import ProjectAmenities from "@/components/projects/ProjectAmenities";

type Params = { params: Promise<{ slug: string }> };


export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name}: ${p.type} at ${p.location}. ${p.tagline}`,
    openGraph: { images: [p.coverImage] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const statusLabel = { ongoing: "Ongoing", upcoming: "Upcoming", completed: "Completed" }[project.status];
  const plan = project.layoutPlan;
  const planLabel = "Layout plan";
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hello, I'm interested in ${project.name}. Please share details.`
  )}`;

const facts = [
  { label: "Project type", value: project.type },
  { label: "Location", value: project.location },
  project.totalPlots ? { label: "Total plots", value: String(project.totalPlots) } : null,
  { label: "Status", value: statusLabel },
  project.area ? { label: "Project area", value: project.area } : null,
  project.plotSize ? { label: "Plot sizes", value: project.plotSize } : null,
  project.floors ? { label: "Floors", value: project.floors } : null,
  project.unitTypes ? { label: "Configurations", value: project.unitTypes } : null,
].filter(Boolean) as { label: string; value: string }[];

  return (
    <>
      <PageHeader
        title={project.name}
        subtitle={project.tagline}
        crumbs={[{ label: "Projects", href: "/projects" }, { label: project.name }]}
      />

      {/* Cover + key facts */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/8] overflow-hidden rounded-2xl bg-brand-light">
            <Image
              src={project.coverImage}
              alt={project.name}
              fill
              priority
              sizes="(min-width:1280px) 1200px, 100vw"
              className="object-cover"
            />
            {project.coverType === "render" && (
              <span className="absolute bottom-3 right-3 rounded bg-black/50 px-2 py-0.5 text-[10px] text-white">
                Artist&rsquo;s impression
              </span>
            )}
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-neutral-200 p-5 sm:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs uppercase tracking-wider text-neutral-500">{f.label}</dt>
                <dd className="mt-1 text-sm font-semibold text-brand">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Overview + sticky enquiry card */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-brand">Overview</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">{project.description}</p>

            {project.address && (
              <p className="mt-5 flex gap-2 text-sm text-neutral-600">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                {project.address}
              </p>
            )}

            <h3 className="mt-10 text-lg font-semibold text-brand">Highlights</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm text-neutral-700">
                  <Check size={18} className="mt-0.5 shrink-0 text-gold" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-neutral-200 bg-cream p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-brand">
                {project.status === "upcoming" ? "Register your interest" : "Interested in this project?"}
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                Get pricing, availability and a free site visit.
              </p>
              <EnquiryButton
                project={project.name}
                brochure={{ project: project.name, url: project.brochureUrl }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-brand transition hover:border-gold hover:text-gold"
              >
                <Download size={16} /> {project.brochureUrl ? "Download brochure" : "Request brochure"}
              </EnquiryButton>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-brand px-4 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                >
                  <Phone size={16} /> Call
                </a>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-brand px-4 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
              {project.reraNo && (
                <p className="mt-5 flex gap-2 border-t border-neutral-200 pt-4 text-xs text-neutral-600">
                  <ShieldCheck size={16} className="shrink-0 text-brand" />
                  <span>MahaRERA: {project.reraNo}</span>
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>

      <BrochureSection project={project} />
      <ProjectAmenities project={project} />
      <NearbySection project={project} />

      {/* Real site photos */}
      {project.siteProgress && project.siteProgress.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Site Progress"
              title="Photos from the site"
              subtitle="Real photographs of construction under way at the project."
            />
            <div className="mt-10">
              <ProjectGallery images={project.siteProgress} aspect="portrait" />
            </div>
          </div>
        </section>
      )}

      {/* Render gallery */}
      {project.gallery.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Gallery"
              title="Project visuals"
              subtitle="Images are artist's impressions for representation only."
            />
            <div className="mt-10">
              <ProjectGallery images={project.gallery} />
            </div>
          </div>
        </section>
      )}

      {/* Plan */}
      {plan && (
        <section className="bg-cream py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Layout" title={planLabel} />
            <a
              href={plan}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 block overflow-hidden rounded-2xl border border-neutral-200 bg-white"
            >
              <Image
                src={plan}
                alt={`${project.name} ${planLabel.toLowerCase()}`}
                width={2600}
                height={1200}
                sizes="(min-width:1280px) 1200px, 100vw"
                style={{ width: "100%", height: "auto" }}
              />
            </a>
            <p className="mt-4 text-center">
              <a
                href={plan}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-gold"
              >
                Open full-size plan <ExternalLink size={14} />
              </a>
            </p>
          </div>
        </section>
      )}

      {/* Other projects */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="More Projects" title="You may also like" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className="mt-10 text-center text-xs leading-relaxed text-neutral-500">
            Images, plans and amenities are for representation only and subject to
            change. Please verify project registration on the MahaRERA website.
          </p>
        </div>
      </section>
    </>
  );
}