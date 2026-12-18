"use client";

import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import type { BrochureInfo } from "@/lib/enquiry";

interface Props {
  project?: string;
  brochure?: BrochureInfo;
  className?: string;
  children: React.ReactNode;
}

export default function EnquiryButton({ project, brochure, className, children }: Props) {
  const { openEnquiry } = useEnquiry();
  return (
    <button type="button" onClick={() => openEnquiry(project, brochure)} className={className}>
      {children}
    </button>
  );
}