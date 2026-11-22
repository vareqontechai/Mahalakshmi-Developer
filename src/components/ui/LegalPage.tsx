import PageHeader from "@/components/ui/PageHeader";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader
        title={title}
        subtitle={`Last updated: ${updated}`}
        crumbs={[{ label: title }]}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-12 text-neutral-700 sm:px-6 [&_a]:text-brand [&_a]:underline [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-brand [&_p]:mt-3 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </div>
      </section>
    </>
  );
}