"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { PropertyImage } from "@/types/real-estate";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "@/components/Icons";

export default function PropertyLightbox({
  images,
  title,
  activeIndex,
  onClose,
  onSelect,
}: {
  images: PropertyImage[];
  title: string;
  activeIndex: number;
  onClose: () => void;
  onSelect: (index: number) => void;
}) {
  const total = images.length;
  const current = images[activeIndex] ?? images[0];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onSelect((activeIndex - 1 + total) % total);
      if (e.key === "ArrowRight") onSelect((activeIndex + 1) % total);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, total, onClose, onSelect]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Galería de ${title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#1c1a1b]/95 text-white backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-8">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white/90">{title}</p>
          <p className="text-xs tracking-[0.16em] text-white/60">
            {activeIndex + 1} / {total}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar galería"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:bg-white hover:text-[#1c1a1b] cursor-pointer"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 py-6 sm:px-16">
        <button
          type="button"
          onClick={() => onSelect((activeIndex - 1 + total) % total)}
          aria-label="Fotografía anterior"
          className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-[#1c1a1b]/70 text-white transition-colors hover:bg-white hover:text-[#1c1a1b] sm:left-6 cursor-pointer"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>

        <div className="relative h-full max-h-[72dvh] w-full max-w-6xl">
          <Image
            src={current.url}
            alt={current.alt || `${title} — Fotografía ${activeIndex + 1}`}
            fill
            sizes="95vw"
            className="object-contain"
            priority
          />
        </div>

        <button
          type="button"
          onClick={() => onSelect((activeIndex + 1) % total)}
          aria-label="Siguiente fotografía"
          className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-[#1c1a1b]/70 text-white transition-colors hover:bg-white hover:text-[#1c1a1b] sm:right-6 cursor-pointer"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="border-t border-white/10 px-4 py-3 sm:px-8">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={`${img.url}-${i}`}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Ver fotografía ${i + 1}`}
              className={`relative h-14 w-20 shrink-0 overflow-hidden border transition-opacity cursor-pointer ${
                i === activeIndex
                  ? "border-white opacity-100"
                  : "border-transparent opacity-45 hover:opacity-80"
              }`}
            >
              <Image
                src={img.url}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
