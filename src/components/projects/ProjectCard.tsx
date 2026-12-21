import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import EnquiryButton from "@/components/ui/EnquiryButton";
import type { Project, ProjectStatus } from "@/types/project";

const statusStyle: Record<ProjectStatus, string> = {
  ongoing: "bg-brand text-white",
  upcoming: "bg-gold text-white",
  completed: "bg-neutral-700 text-white",
};
const statusLabel: Record<ProjectStatus, string> = {
  ongoing: "Ongoing",
  upcoming: "Upcoming",
  completed: "Completed",
};

export default function ProjectCard({
  project,
  eager = false,
}: {
  project: Project;
  eager?: boolean;
}) {
  const href = `/projects/${project.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={href} className="flex flex-1 flex-col" aria-label={`${project.name} details`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-brand-light">
          <Image
            src={project.coverImage}
            alt={project.name}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span
            className={clsx(
              "absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
              statusStyle[project.status]
            )}
          >
            {statusLabel[project.status]}
          </span>
          {project.coverType === "render" && (
            <span className="absolute bottom-3 right-3 rounded bg-black/50 px-2 py-0.5 text-[10px] text-white">
              Artist&rsquo;s impression
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 pb-3">
          <h3 className="text-lg font-semibold leading-snug text-brand">{project.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
            <MapPin size={14} className="shrink-0 text-gold" />
            {project.location}
          </p>
          <dl className="mt-4 grid min-h-[3.5rem] grid-cols-2 gap-3 border-t border-neutral-100 pt-4 text-sm">
            {project.totalPlots && (
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-neutral-500">Total plots</dt>
                <dd className="font-semibold text-brand">{project.totalPlots}</dd>
              </div>
            )}
            {project.area && (
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-neutral-500">Project area</dt>
                <dd className="font-semibold text-brand">{project.area}</dd>
              </div>
            )}
          </dl>
          {project.unitTypes && (
            <p className="mt-3 w-fit rounded-full bg-brand-light px-3 py-1 text-xs font-medium text-brand">
              {project.unitTypes}
            </p>
          )}
        </div>
      </Link>

      <div className="flex items-center justify-between gap-3 px-5 pb-5">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="inline-flex items-center gap-1 text-sm font-semibold text-gold"
        >
          View details <ArrowUpRight size={16} />
        </Link>
        {project.status === "upcoming" && (
          <EnquiryButton
            project={project.name}
            className="rounded-full border border-brand px-4 py-1.5 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white cursor-pointer"
          >
            Register interest
          </EnquiryButton>
        )}
      </div>
    </article>
  );
}