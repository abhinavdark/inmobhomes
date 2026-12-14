"use client";

import { useState } from "react";
import Image from "next/image";
import type { Testimonial } from "@/types/real-estate";
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from "@/components/Icons";

export function TestimonialCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  if (total === 0) return null;

  const current = testimonials[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <div
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
            Más de 100 reseñas de clientes satisfechos
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#413040] sm:text-4xl">
            Lo que dicen nuestros clientes
          </h2>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Testimonio anterior"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#413040]/25 bg-white text-[#413040] transition-colors hover:bg-[#413040] hover:text-white cursor-pointer"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Siguiente testimonio"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#413040]/25 bg-white text-[#413040] transition-colors hover:bg-[#413040] hover:text-white cursor-pointer"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
            <span className="ml-2 text-xs tracking-[0.14em] text-[#6c6368]">
              {index + 1} / {total}
            </span>
          </div>
        </div>

        <div className="border border-[#413040]/14 bg-white p-7 sm:p-10 lg:col-span-8">
          <div
            role="img"
            className="flex items-center gap-1 text-[#413040]"
            aria-label="5 de 5 estrellas"
          >
            {Array.from({ length: current.rating || 5 }).map((_, i) => (
              <StarIcon key={i} className="h-4 w-4" />
            ))}
          </div>

          <blockquote className="mt-6 font-display text-xl italic leading-relaxed text-[#1c1a1b] sm:text-2xl">
            “{current.text}”
          </blockquote>

          <div className="mt-8 flex items-center gap-4 border-t border-[#413040]/10 pt-5">
            {current.avatarUrl ? (
              <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-[#e8e4dc]">
                <Image
                  src={current.avatarUrl}
                  alt={current.authorName}
                  width={48}
                  height={48}
                  className="h-12 w-12 object-cover"
                />
              </div>
            ) : null}
            <div>
              <p className="text-sm font-semibold tracking-[0.04em] text-[#413040]">
                {current.authorName}
              </p>
              <p className="text-xs text-[#6c6368]">Reseña verificada en Google</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-1" role="tablist" aria-label="Seleccionar testimonio">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Ver reseña de ${t.authorName}`}
                onClick={() => setIndex(i)}
                className="inline-flex min-h-6 min-w-6 items-center justify-center px-1 py-2 cursor-pointer"
              >
                <span
                  className={`block h-1.5 transition-all ${
                    i === index
                      ? "w-7 bg-[#413040]"
                      : "w-2.5 bg-[#413040]/25 hover:bg-[#413040]/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
