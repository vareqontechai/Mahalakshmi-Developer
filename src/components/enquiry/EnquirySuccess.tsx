"use client";

import { CheckCircle2, MessageCircle, FileText, Download } from "lucide-react";
import { whatsappLink, type BrochureInfo, type Lead } from "@/lib/enquiry";

interface Props {
  lead: Lead;
  brochure?: BrochureInfo | null;
  onClose: () => void;
  closeLabel?: string;
}

export default function EnquirySuccess({ lead, brochure = null, onClose, closeLabel = "Continue browsing" }: Props) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
      <CheckCircle2 size={56} className="text-brand" />
      <h3 className="mt-4 text-xl font-semibold text-brand">
        {brochure ? `Thank you, ${lead.name}!` : `Almost done, ${lead.name}!`}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-neutral-600">
        {brochure
          ? brochure.url
            ? "Your brochure is ready. We opened WhatsApp with your details. Please tap Send there so we can call you back."
            : "We opened WhatsApp with your details. Please tap Send there, and we will share the brochure with you."
          : "We opened WhatsApp with your details. Please tap Send there so we receive your enquiry and can call you back."}
      </p>

      {brochure?.url && (
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={brochure.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-white transition hover:bg-gold-dark"
          >
            <FileText size={18} /> Open brochure
          </a>
          <a
            href={brochure.url}
            download
            className="inline-flex items-center gap-2 rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
          >
            <Download size={18} /> Download PDF
          </a>
        </div>
      )}

      <a
        href={whatsappLink(lead)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-gold"
      >
        <MessageCircle size={18} /> Open WhatsApp again
      </a>

      <button type="button" onClick={onClose} className="mt-3 rounded-full bg-neutral-100 px-6 py-2.5 text-sm font-semibold text-brand transition hover:bg-neutral-200">
        {closeLabel}
      </button>
    </div>
  );
}