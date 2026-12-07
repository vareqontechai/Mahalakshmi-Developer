import { site } from "@/data/site";

export default function DevCredit() {
  const { name, url } = site.developer;

  return (
    <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-white/80">
      <span>Managed By</span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Website managed by ${name}`}
        className="font-semibold text-vareqon transition hover:opacity-80"
      >
        {name}
      </a>
    </p>
  );
}