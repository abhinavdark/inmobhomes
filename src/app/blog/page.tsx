import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllBlogs } from "@/lib/data";
import { formatDateES } from "@/lib/format";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Análisis de mercado residencial de lujo en Madrid, inversión patrimonial, arquitectura y guías de zonas por el equipo de INMOB.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = getAllBlogs();
  const lead = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <header className="max-w-3xl border-b border-[#413040]/12 pb-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
            INMOB Journal
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#413040] sm:text-5xl">
            Lectura selectiva del real estate
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#554f52]">
            Análisis trimestrales del mercado residencial en Madrid, criterio
            patrimonial, arquitectura y representación inmobiliaria.
          </p>
        </header>

        {/* Lead Article */}
        {lead ? (
          <article className="mt-10 grid grid-cols-1 gap-8 border-b border-[#413040]/12 pb-14 lg:grid-cols-12 lg:items-center">
            <Link
              href={`/blog/${lead.slug}`}
              className="group relative aspect-[16/10] w-full overflow-hidden bg-[#e8e4dc] lg:col-span-7"
            >
              {lead.featuredImageUrl ? (
                <Image
                  src={lead.featuredImageUrl}
                  alt={lead.featuredImageAlt || lead.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              ) : null}
            </Link>
            <div className="lg:col-span-5">
              <time
                dateTime={lead.publishedAt ?? undefined}
                className="text-xs font-medium tracking-[0.14em] uppercase text-[#44594e]"
              >
                {formatDateES(lead.publishedAt)}
              </time>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#413040] sm:text-4xl">
                <Link href={`/blog/${lead.slug}`}>{lead.title}</Link>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#554f52]">
                {lead.excerpt}
              </p>
              <div className="mt-6">
                <Link
                  href={`/blog/${lead.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#413040] underline underline-offset-4 hover:text-[#44594e]"
                >
                  <span>Leer artículo</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ) : null}

        {/* Remaining Articles */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article key={post.id} className="group flex flex-col">
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#e8e4dc]"
              >
                {post.featuredImageUrl ? (
                  <Image
                    src={post.featuredImageUrl}
                    alt={post.featuredImageAlt || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : null}
              </Link>
              <div className="mt-5 flex flex-1 flex-col">
                <time
                  dateTime={post.publishedAt ?? undefined}
                  className="text-xs tracking-[0.12em] uppercase text-[#6c6368]"
                >
                  {formatDateES(post.publishedAt)}
                </time>
                <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-[#1c1a1b] transition-colors group-hover:text-[#413040]">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#554f52] line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
