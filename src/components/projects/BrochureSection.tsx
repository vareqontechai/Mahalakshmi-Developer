import { FileText, Download } from "lucide-react";
import EnquiryButton from "@/components/ui/EnquiryButton";
import type { Project } from "@/types/project";

export default function BrochureSection({ project }: { project: Project }) {
  const hasFile = Boolean(project.brochureUrl);

  return (
    <section className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-gold/40 bg-white p-8 text-center shadow-sm md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-5 md:flex-row">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand text-gold">
              <FileText size={30} />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-brand sm:text-2xl">{project.name} brochure</h2>
              <p className="mt-1 max-w-xl text-sm text-neutral-600">
                Layout, amenities, location map and project details in one PDF. Enter your name and
                mobile number to open it.
              </p>
            </div>
          </div>
          <EnquiryButton
            project={project.name}
            brochure={{ project: project.name, url: project.brochureUrl }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-gold-dark"
          >
            <Download size={18} /> {hasFile ? "Download Brochure" : "Request Brochure"}
          </EnquiryButton>
        </div>
      </div>
    </section>
  );
}