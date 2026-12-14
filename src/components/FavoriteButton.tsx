"use client";

import { useSyncExternalStore } from "react";
import { HeartIcon } from "@/components/Icons";

const STORAGE_KEY = "inmob_favorites_v1";
const SYNC_EVENT = "inmob:favorites-change";
const EMPTY_IDS: string[] = [];

let cachedRaw: string | null = null;
let cachedIds: string[] = EMPTY_IDS;

function readFavoriteIds(): string[] {
  if (typeof window === "undefined") return EMPTY_IDS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedIds;
    cachedRaw = raw;
    if (!raw) {
      cachedIds = EMPTY_IDS;
      return cachedIds;
    }
    const parsed = JSON.parse(raw);
    cachedIds = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : EMPTY_IDS;
    return cachedIds;
  } catch {
    return EMPTY_IDS;
  }
}

export function toggleFavoriteId(id: string): string[] {
  const current = readFavoriteIds();
  const exists = current.includes(id);
  const next = exists ? current.filter((x) => x !== id) : [...current, id];
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedIds = next;
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

function subscribeFavorites(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(SYNC_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(SYNC_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerSnapshot(): string[] {
  return EMPTY_IDS;
}

export function useFavorites(): string[] {
  return useSyncExternalStore(
    subscribeFavorites,
    readFavoriteIds,
    getServerSnapshot
  );
}

export function FavoriteButton({
  propertyId,
  propertyTitle,
  variant = "icon",
}: {
  propertyId: string;
  propertyTitle: string;
  variant?: "icon" | "button";
}) {
  const ids = useFavorites();
  const isSaved = ids.includes(propertyId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavoriteId(propertyId);
  };

  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isSaved}
        className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer ${
          isSaved
            ? "border-[#413040] bg-[#413040] text-white"
            : "border-[#413040]/25 bg-white text-[#413040] hover:border-[#413040]"
        }`}
      >
        <HeartIcon filled={isSaved} className="h-4 w-4" />
        <span>{isSaved ? "Guardada en favoritos" : "Guardar propiedad"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      aria-label={
        isSaved
          ? `Quitar ${propertyTitle} de favoritos`
          : `Guardar ${propertyTitle} en favoritos`
      }
      className={`inline-flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer ${
        isSaved
          ? "border-[#413040] bg-[#413040] text-white"
          : "border-white/60 bg-white/85 text-[#413040] backdrop-blur-sm hover:bg-white"
      }`}
    >
      <HeartIcon filled={isSaved} className="h-4 w-4" />
    </button>
  );
}
