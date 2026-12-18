import SectionHeading from "@/components/ui/SectionHeading";
import EnquiryButton from "@/components/ui/EnquiryButton";
import type { NearbyItem, Project } from "@/types/project";

export default function NearbySection({ project }: { project: Project }) {
  const groups = new Map<string, NearbyItem[]>();
  for (const it of project.nearby ?? []) {
    const key = it.group ?? "Nearby places";
    groups.set(key, [...(groups.get(key) ?? []), it]);
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Location"
          title="Nearby"
          subtitle="Schools, hospitals, workplaces and roads close to the project."
        />
        {groups.size > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...groups.entries()].map(([group, list]) => (
              <div key={group} className="rounded-2xl border border-neutral-200 p-5">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-brand">{group}</h3>
                <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                  {list.map((it) => (
                    <li key={it.place} className="flex items-baseline justify-between gap-3">
                      <span>{it.place}</span>
                      {it.time && it.time !== "Nearby" && (
                        <span className="shrink-0 font-semibold text-gold">{it.time}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-neutral-300 p-8 text-center">
            <p className="text-neutral-600">
              Nearby places and distances for {project.name} will be shared on request.
            </p>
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