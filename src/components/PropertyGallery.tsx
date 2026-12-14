"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { PropertyImage } from "@/types/real-estate";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";

const PropertyLightbox = dynamic(
  () => import("@/components/PropertyLightbox"),
  { ssr: false }
);

export function PropertyGallery({
  images,
  title,
}: {
  images: PropertyImage[];
  title: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);

  if (images.length === 0) return null;

  const primary = images[0];
  const secondary = images.slice(1, 5);
  const total = images.length;

  return (
    <>
      {/* Mobile Carousel */}
      <div className="relative md:hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8e4dc]">
          <button
            type="button"
            onClick={() => setLightboxIndex(mobileIndex)}
            aria-label={`Ampliar fotografía ${mobileIndex + 1} de ${total}`}
            className="block h-full w-full cursor-pointer"
          >
            <Image
              src={images[mobileIndex].url}
              alt={
                images[mobileIndex].alt ||
                `${title} — Fotografía ${mobileIndex + 1}`
              }
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </button>

          {total > 1 ? (
            <>
              <button
                type="button"
                onClick={() =>
                  setMobileIndex((i) => (i - 1 + total) % total)
                }
                aria-label="Fotografía anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-white/40 bg-[#1c1a1b]/65 text-white backdrop-blur-sm cursor-pointer"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileIndex((i) => (i + 1) % total)}
                aria-label="Siguiente fotografía"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-white/40 bg-[#1c1a1b]/65 text-white backdrop-blur-sm cursor-pointer"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </>
          ) : null}

          <button
            type="button"
            onClick={() => setLightboxIndex(mobileIndex)}
            className="absolute bottom-3 right-3 bg-[#1c1a1b]/80 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-white backdrop-blur-sm cursor-pointer"
          >
            {mobileIndex + 1} / {total} · Galería
          </button>
        </div>
      </div>

      {/* Desktop Editorial Mosaic */}
      <div className="hidden gap-2 md:grid md:grid-cols-12">
        <div
          className={`relative overflow-hidden bg-[#e8e4dc] ${
            secondary.length > 0
              ? "md:col-span-7 lg:col-span-8 aspect-[16/10]"
              : "md:col-span-12 aspect-[16/9]"
          }`}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label={`Abrir galería de ${title}`}
            className="group block h-full w-full cursor-pointer"
          >
            <Image
              src={primary.url}
              alt={primary.alt || title}
              fill
              priority
              sizes="(max-width: 1024px) 60vw, 66vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </button>
        </div>

        {secondary.length > 0 ? (
          <div className="grid grid-cols-2 gap-2 md:col-span-5 lg:col-span-4">
            {secondary.map((img, idx) => {
              const actualIdx = idx + 1;
              const isLastVisible =
                idx === secondary.length - 1 && total > 5;
              return (
                <button
                  key={`${img.url}-${actualIdx}`}
                  type="button"
                  onClick={() => setLightboxIndex(actualIdx)}
                  aria-label={`Ver fotografía ${actualIdx + 1} de ${total}`}
                  className={`group relative overflow-hidden bg-[#e8e4dc] cursor-pointer ${
                    secondary.length <= 2 ? "col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt || `${title} — Vista ${actualIdx + 1}`}
                    fill
                    sizes="(max-width: 1024px) 25vw, 18vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  {isLastVisible ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-[#1c1a1b]/55 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors group-hover:bg-[#1c1a1b]/70">
                      Ver {total} fotos
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {total > 1 ? (
        <div className="mt-3 hidden items-center justify-between md:flex">
          <p className="text-xs text-[#6c6368]">
            {total} fotografías en alta resolución
          </p>
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="text-xs font-medium tracking-[0.14em] uppercase text-[#413040] underline underline-offset-4 hover:text-[#44594e] cursor-pointer"
          >
            Abrir galería completa
          </button>
        </div>
      ) : null}

      {lightboxIndex !== null ? (
        <PropertyLightbox
          images={images}
          title={title}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelect={(i) => setLightboxIndex(i)}
        />
      ) : null}
    </>
  );
}
