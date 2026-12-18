"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { homeTestimonials } from "@/data/homeTestimonials";

export default function HomeTestimonials() {
  const { video, photos } = homeTestimonials;
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {
            // The browser refused sound autoplay: fall back to muted and invite a tap
            el.muted = true;
            setMuted(true);
            setNeedsTap(true);
            el.play().catch(() => {});
          });
        } else {
          el.pause();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function toggleSound() {
    const el = ref.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted) setNeedsTap(false);
    if (el.paused) el.play().catch(() => {});
  }

  if (!video && photos.length === 0) return null;

  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What our customers say"
          subtitle="Families who trusted us with their plot."
        />

        <div className={`mt-10 grid items-start gap-8 ${video && photos.length > 0 ? "lg:grid-cols-2" : ""}`}>
          {video && (
            <div
              className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-black shadow-lg"
              style={{ aspectRatio: video.aspect, maxHeight: "40rem" }}
            >
              <video
                ref={ref}
                src={video.src}
                poster={video.poster}
                className="h-full w-full object-cover"
                loop
                playsInline
                preload="metadata"
              />
              <button
                type="button"
                onClick={toggleSound}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className={`absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-black/70 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-black ${
                  needsTap ? "animate-pulse ring-2 ring-gold" : ""
                }`}
              >
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                {muted ? (needsTap ? "Tap for sound" : "Unmute") : "Mute"}
              </button>
            </div>
          )}

          {photos.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {photos.map((p) => (
                <figure key={p.src} className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-light">
                  <Image src={p.src} alt={`${p.name}, customer`} fill sizes="(min-width:1024px) 25vw, 45vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-white">
                    <span className="block text-sm font-semibold">{p.name}</span>
                    {p.project && <span className="block text-xs text-white/80">{p.project}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}