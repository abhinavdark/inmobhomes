import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/data/site";
import { getAllBlogs, getBlogBySlug } from "@/lib/data";
import { formatDateES } from "@/lib/format";
import { ChevronLeftIcon } from "@/components/Icons";

export function generateStaticParams() {
  return getAllBlogs().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Artículo no encontrado" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: `${post.title} | INMOB Journal`,
      description: post.excerpt,
      url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      publishedTime: post.publishedAt ?? undefined,
      images: post.featuredImageUrl
        ? [{ url: post.featuredImageUrl, alt: post.featuredImageAlt || post.title }]
        : undefined,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = getAllBlogs()
    .filter((b) => b.slug !== post.slug)
    .slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    image: post.featuredImageUrl ? [post.featuredImageUrl] : undefined,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
  };

  return (
    <article className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-10">
        <div className="mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#554f52] hover:text-[#413040]"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>Volver a Journal</span>
          </Link>
        </div>

        <header className="max-w-3xl">
          <time
            dateTime={post.publishedAt ?? undefined}
            className="text-xs font-medium tracking-[0.16em] uppercase text-[#44594e]"
          >
            {formatDateES(post.publishedAt)}
          </time>
          <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-[#413040] sm:text-5xl">
            {post.title}
          </h1>
          {post.excerpt ? (
            <p className="mt-5 text-lg leading-relaxed text-[#554f52]">
              {post.excerpt}
            </p>
          ) : null}
        </header>

        {post.featuredImageUrl ? (
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden bg-[#e8e4dc]">
            <Image
              src={post.featuredImageUrl}
              alt={post.featuredImageAlt || post.title}
              fill
              priority
              sizes="(max-width: 1140px) 100vw, 1140px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div
          className="editorial-prose mt-12"
          dangerouslySetInnerHTML={{ __html: post.body }}
        />

        {/* Related Articles */}
        {related.length > 0 ? (
          <section className="mt-20 border-t border-[#413040]/12 pt-14">
            <h2 className="font-display text-3xl font-medium text-[#413040]">
              Seguir leyendo
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map((item) => (
                <article key={item.id} className="group flex flex-col">
                  <Link
                    href={`/blog/${item.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#e8e4dc]"
                  >
                    {item.featuredImageUrl ? (
                      <Image
                        src={item.featuredImageUrl}
                        alt={item.featuredImageAlt || item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : null}
                  </Link>
                  <time
                    dateTime={item.publishedAt ?? undefined}
                    className="mt-4 text-xs tracking-[0.12em] uppercase text-[#6c6368]"
                  >
                    {formatDateES(item.publishedAt)}
                  </time>
                  <h3 className="mt-1.5 font-display text-xl font-medium leading-snug text-[#1c1a1b] group-hover:text-[#413040]">
                    <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                  </h3>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
