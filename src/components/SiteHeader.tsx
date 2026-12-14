"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { useFavorites } from "@/components/FavoriteButton";
import {
  CloseIcon,
  HeartIcon,
  InmobWordmark,
  MenuIcon,
  PhoneIcon,
} from "@/components/Icons";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null);
  const menuOpen = menuOpenForPath === pathname;
  const favoriteIds = useFavorites();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpenForPath(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const transparentMode = isHome && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          transparentMode
            ? "border-b border-white/15 bg-gradient-to-b from-[#1c1a1b]/55 to-transparent text-white"
            : "border-b border-[#413040]/12 bg-[#f0eeeb]/95 text-[#1c1a1b] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <Link
            href="/"
            className={`transition-opacity hover:opacity-80 ${
              transparentMode ? "text-white" : "text-[#413040]"
            }`}
          >
            <InmobWordmark />
            <span className="sr-only"> — Inicio</span>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-5 xl:gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.11em] uppercase transition-colors ${
                    transparentMode
                      ? active
                        ? "text-white"
                        : "text-white/85 hover:text-white"
                      : active
                        ? "text-[#413040]"
                        : "text-[#1c1a1b]/80 hover:text-[#413040]"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                        transparentMode ? "bg-white" : "bg-[#413040]"
                      }`}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/favoritos"
              aria-label={`Propiedades guardadas (${favoriteIds.length})`}
              className={`relative inline-flex h-10 w-10 items-center justify-center border transition-colors ${
                transparentMode
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-[#413040]/15 text-[#413040] hover:bg-[#e8e4dc]"
              }`}
            >
              <HeartIcon
                filled={favoriteIds.length > 0}
                className="h-4 w-4"
              />
              {favoriteIds.length > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-4.5 min-w-4.5 items-center justify-center bg-[#44594e] px-1 text-[10px] font-semibold text-white">
                  {favoriteIds.length}
                </span>
              ) : null}
            </Link>

            <a
              href={SITE_CONFIG.contact.phoneHref}
              className={`hidden items-center gap-2 border px-3.5 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors sm:inline-flex ${
                transparentMode
                  ? "border-white/35 text-white hover:bg-white hover:text-[#413040]"
                  : "border-[#413040]/25 text-[#413040] hover:bg-[#413040] hover:text-white"
              }`}
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span className="hidden md:inline">
                {SITE_CONFIG.contact.phone}
              </span>
              <span className="md:hidden">Llamar</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpenForPath(pathname)}
              aria-label="Abrir menú de navegación"
              aria-expanded={menuOpen}
              className={`inline-flex h-10 w-10 items-center justify-center border lg:hidden cursor-pointer ${
                transparentMode
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-[#413040]/20 text-[#413040] hover:bg-[#e8e4dc]"
              }`}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className="fixed inset-0 z-50 flex flex-col bg-[#f0eeeb] text-[#1c1a1b] lg:hidden"
        >
          <div className="flex h-18 items-center justify-between border-b border-[#413040]/12 px-4 sm:px-6">
            <Link
              href="/"
              onClick={() => setMenuOpenForPath(null)}
              className="text-[#413040]"
            >
              <InmobWordmark />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpenForPath(null)}
              aria-label="Cerrar menú"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#413040]/20 text-[#413040] cursor-pointer"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8">
            <nav aria-label="Menú móvil" className="flex flex-col gap-1">
              {[
                { label: "Inicio", href: "/" },
                ...NAV_LINKS,
                {
                  label: `Favoritos (${favoriteIds.length})`,
                  href: "/favoritos",
                },
              ].map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpenForPath(null)}
                    className={`border-b border-[#413040]/10 py-3.5 font-display text-2xl transition-colors ${
                      active
                        ? "font-semibold text-[#413040]"
                        : "text-[#1c1a1b] hover:text-[#413040]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 border-t border-[#413040]/15 pt-6 text-sm text-[#554f52]">
              <p className="font-medium text-[#413040]">
                {SITE_CONFIG.contact.officeLabel} ·{" "}
                {SITE_CONFIG.contact.cityLabel}
              </p>
              <div className="mt-3 flex flex-col gap-1.5">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-[#413040]"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
                <a
                  href={SITE_CONFIG.contact.landlineHref}
                  className="hover:text-[#413040]"
                >
                  {SITE_CONFIG.contact.landline}
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#413040]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
