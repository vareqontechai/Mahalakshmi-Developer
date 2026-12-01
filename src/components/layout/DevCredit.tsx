import Image from "next/image";
import { site } from "@/data/site";

export default function DevCredit() {
  const { name, url, logo } = site.developer;

  return (
    <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-white/80 sm:text-sm">
      <span>Designed &amp; developed by</span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Website by ${name}`}
        className="inline-flex items-center font-semibold text-white transition hover:opacity-80"
      >
        {logo ? (
          <Image
            src={logo.src}
            alt={name}
            width={logo.width}
            height={logo.height}
            className="h-10 w-auto sm:h-11"
          />
        ) : (
          name
        )}
      </a>
    </p>
  );
}