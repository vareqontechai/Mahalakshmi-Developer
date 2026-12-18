import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import EnquiryButton from "@/components/ui/EnquiryButton";
import type { Project } from "@/types/project";

export default function ProjectAmenities({ project }: { project: Project }) {
  return (
    <section className="bg-brand-light/60 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Amenities" title="What you get" />
        {project.amenities.length > 0 ? (
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.amenities.map((a) => (
              <li key={a} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm text-neutral-700 shadow-sm">
                <Check size={18} className="shrink-0 text-gold" />
                {a}
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-white p-8 text-center">
            <p className="text-neutral-600">The amenity list for {project.name} will be announced soon.</p>
            <EnquiryButton
              project={project.name}
              className="mt-4 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-gold-dark"
            >
              Ask us
            </EnquiryButton>
          </div>
        )}
      </div>
    </section>
  );
}