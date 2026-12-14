import Image from "next/image";
import Link from "next/link";
import {
  FEATURED_LOCATIONS,
  PROJECTS,
  SITE_CONFIG,
  SPECIALIZATIONS,
} from "@/data/site";
import {
  getAllBlogs,
  getCompletedOperations,
  getFeaturedCollection,
  getLocationCounts,
  getTestimonials,
} from "@/lib/data";
import { formatDateES } from "@/lib/format";
import { PropertyCard } from "@/components/PropertyCard";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { ArrowRightIcon } from "@/components/Icons";

export default function HomePage() {
  const featured = getFeaturedCollection();
  const completed = getCompletedOperations();
  const locationCounts = getLocationCounts();
  const latestBlogs = getAllBlogs().slice(0, 3);
  const testimonials = getTestimonials();

  return (
    <>
      {/* 1. Editorial Full-Bleed Architectural Hero */}
      <section className="relative flex min-h-[82svh] max-h-[880px] items-end overflow-hidden bg-[#1c1a1b] pt-24 pb-14 sm:pb-20">
        <Image
          src={SITE_CONFIG.heroImages.main}
          alt={SITE_CONFIG.heroImages.mainAlt}
          fill
          priority
          quality={75}
          fetchPriority="high"
          sizes="(max-width: 768px) 100vw, 100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1c1a1b]/85 via-[#2e202d]/40 to-[#1c1a1b]/45"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e8e4dc]/85">
              Madrid · Las Lomas · Off Market
            </p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-[0.01em] text-white sm:text-6xl lg:text-[4.25rem]">
              Real Estate con criterio
            </h1>
            <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-[#e8e4dc] sm:text-lg">
              Cada propiedad que representamos tiene una razón para estar aquí.
              Propiedades residenciales seleccionadas, operaciones discretas y
              asesoramiento patrimonial estratégico.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/venta"
                className="inline-flex items-center gap-2.5 bg-[#6e7362] px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#5c6152]"
              >
                <span>Explorar propiedades</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/private-access"
                className="inline-flex items-center gap-2 border border-white/55 bg-[#1c1a1b]/30 px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#413040]"
              >
                <span>Colección Off Market</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Manifesto Band */}
      <section className="border-b border-[#413040]/10 bg-[#f0eeeb] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-display text-2xl font-normal leading-snug text-[#413040] sm:text-3xl lg:text-[2.25rem]">
                INMOB nace de una premisa simple: cada propiedad merece una
                mirada propia. Entendemos el real estate desde el criterio, la
                sensibilidad y la atención al detalle.
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#413040]/15 lg:pl-10">
              <p className="text-base leading-relaxed text-[#554f52]">
                Porque no representamos solo inmuebles. Representamos
                decisiones importantes.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Link
                  href="/conocenos"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#413040] underline underline-offset-4 hover:text-[#44594e]"
                >
                  <span>Conócenos</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/servicios"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#554f52] underline underline-offset-4 hover:text-[#413040]"
                >
                  <span>Nuestros servicios</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Collection (Featured Showcase) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#413040]/12 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
                Edición limitada
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl lg:text-5xl">
                The Collection
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#554f52]">
                Una edición limitada de propiedades seleccionadas bajo criterio
                INMOB, donde arquitectura, ubicación y potencial conviven en
                equilibrio.
              </p>
            </div>
            <Link
              href="/venta"
              className="inline-flex shrink-0 items-center gap-2 border border-[#413040]/25 px-5 py-3 text-xs font-medium tracking-[0.15em] uppercase text-[#413040] transition-colors hover:bg-[#413040] hover:text-white"
            >
              <span>Ver todas las propiedades</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nuestra Especialización */}
      <section className="border-y border-[#413040]/10 bg-[#f0eeeb]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
              Metodología
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl">
              Nuestra especialización
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 border-t border-l border-[#413040]/12 md:grid-cols-2 lg:grid-cols-4">
            {SPECIALIZATIONS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group flex flex-col justify-between border-b border-r border-[#413040]/12 bg-white p-7 transition-colors hover:bg-[#f0eeeb]"
              >
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#413040]">
                    {item.title}
                  </h3>
                  <p className="mt-4 font-display text-xl font-medium leading-snug text-[#1c1a1b]">
                    {item.subtitle}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#44594e]">
                  <span>Descubrir</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Criterio en el que Confiar (Split Plum & Architectural Photography) */}
      <section className="bg-[#413040] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[540px]">
            <Image
              src={SITE_CONFIG.heroImages.advisory}
              alt={SITE_CONFIG.heroImages.advisoryAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:col-span-6 lg:px-16 lg:py-20">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#e8e4dc]/80">
              Filosofía INMOB
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Criterio en el que confiar
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#e8e4dc]/90 sm:text-base">
              <p>
                INMOB reúne experiencia, conocimiento de mercado y una mirada
                curada sobre el real estate residencial. Participamos en
                operaciones locales e internacionales, acompañando procesos de
                compra y venta con una aproximación estratégica, discreta y
                centrada en el valor patrimonial.
              </p>
              <p>
                Nuestra labor no se limita a intermediar. Consiste en
                seleccionar, filtrar y representar activos con criterio. Desde
                residencias singulares hasta oportunidades off market, cada
                propiedad responde a una lógica clara: arquitectura, ubicación y
                potencial.
              </p>
              <p className="text-white/95">
                Creemos en una forma distinta de entender el sector: más
                precisa, más discreta y centrada en las decisiones, no en el
                volumen.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/conocenos"
                className="inline-flex items-center gap-2 bg-[#e8e4dc] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#413040] transition-colors hover:bg-white"
              >
                <span>Acerca de INMOB</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Ubicaciones Destacadas */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
              Atlas residencial
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl">
              Ubicaciones destacadas
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#554f52]">
              Trabajamos en las zonas residenciales más consolidadas de Madrid,
              donde calidad de vida, privacidad y arquitectura se encuentran.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_LOCATIONS.map((loc) => {
              const count = locationCounts[loc.cityFilter] ?? 0;
              return (
                <Link
                  key={loc.name}
                  href={loc.href}
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-[#2e202d]"
                >
                  <Image
                    src={loc.imageUrl}
                    alt={loc.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1c1a1b]/85 via-[#1c1a1b]/25 to-transparent"
                  />
                  <div className="relative z-10 p-6 text-white">
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#e8e4dc]/85">
                      {count} {count === 1 ? "propiedad activa" : "propiedades activas"}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-medium text-white">
                      {loc.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#e8e4dc]/80">
                      {loc.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Operaciones Realizadas & INMOB Projects */}
      <section className="border-y border-[#413040]/10 bg-[#f0eeeb] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#413040]/12 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
                Trayectoria
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl">
                Operaciones realizadas
              </h2>
              <p className="mt-2 text-base text-[#554f52]">
                Una selección de propiedades comercializadas por INMOB.
              </p>
            </div>
            <Link
              href="/propiedades-en-venta-en-boadilla-del-monte"
              className="inline-flex min-h-8 items-center py-1 text-xs font-semibold tracking-[0.15em] uppercase text-[#413040] underline underline-offset-4 hover:text-[#44594e]"
            >
              Ver propiedades en Boadilla del Monte
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {completed.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {/* INMOB Projects highlight */}
          <div className="mt-16 border-t border-[#413040]/15 pt-14">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#44594e]">
                  Obra nueva seleccionada
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl">
                  INMOB Projects
                </h2>
                <p className="mt-2 text-base text-[#554f52]">
                  Proyectos residenciales de autor en desarrollo en Las Lomas,
                  Boadilla del Monte.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex min-h-8 items-center gap-2 py-1 text-xs font-semibold tracking-[0.15em] uppercase text-[#413040] underline underline-offset-4 hover:text-[#44594e]"
              >
                <span>Explorar Projects</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PROJECTS.map((project) => (
                <Link
                  key={project.slug}
                  href={`/${project.slug}`}
                  className="group relative flex aspect-[16/10] items-end overflow-hidden bg-[#2e202d]"
                >
                  <Image
                    src={project.heroImage}
                    alt={project.heroAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1c1a1b]/85 via-[#1c1a1b]/20 to-transparent"
                  />
                  <div className="relative z-10 flex w-full items-end justify-between gap-4 p-6 sm:p-8 text-white">
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#e8e4dc]/85">
                        {project.location}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-medium sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#e8e4dc]/90">
                        Entrega {project.delivery} · {project.plotSize} parcela ·{" "}
                        {project.builtSize} construidos
                      </p>
                    </div>
                    <span className="hidden shrink-0 border border-white/50 px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors group-hover:bg-white group-hover:text-[#413040] sm:inline-block">
                      Ver proyecto
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Editorial Interlude & Últimas Noticias (Journal) */}
      <section className="bg-[#e8e4dc] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#413040]">
            Seleccionamos primero. Publicamos después.
          </p>
          <p className="mt-4 font-display text-2xl font-medium leading-snug text-[#1c1a1b] sm:text-4xl">
            INMOB, una lectura selectiva del real estate residencial y sus
            oportunidades.
          </p>
          <div className="mt-7">
            <Link
              href="/conocenos"
              className="inline-flex items-center gap-2 bg-[#6e7362] px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#5c6152]"
            >
              <span>Acerca de INMOB</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#413040]/12 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
                INMOB Journal
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl">
                Últimas noticias
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex min-h-8 items-center gap-2 py-1 text-xs font-semibold tracking-[0.15em] uppercase text-[#413040] underline underline-offset-4 hover:text-[#44594e]"
            >
              <span>Ver todas las noticias</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {latestBlogs.map((post) => (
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
                      sizes="(max-width: 768px) 100vw, 33vw"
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
      </section>

      {/* 9. Dual Audience Diptych (Sellers & Off Market Buyers) */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative flex min-h-[400px] items-end overflow-hidden bg-[#2e202d] p-8 sm:min-h-[480px] sm:p-14">
          <Image
            src={SITE_CONFIG.heroImages.sellerBanner}
            alt={SITE_CONFIG.heroImages.sellerBannerAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1c1a1b]/85 via-[#413040]/45 to-[#1c1a1b]/25"
          />
          <div className="relative z-10 max-w-md text-white">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#e8e4dc]">
              Para vendedores
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight sm:text-4xl">
              Representamos propiedades con criterio
            </h2>
            <div className="mt-6">
              <Link
                href="/vender"
                className="inline-flex items-center gap-2 border border-white/75 px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-white hover:text-[#413040]"
              >
                <span>Obtener valoración</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="relative flex min-h-[400px] items-end overflow-hidden bg-[#44594e] p-8 sm:min-h-[480px] sm:p-14">
          <Image
            src={SITE_CONFIG.heroImages.buyerBanner}
            alt={SITE_CONFIG.heroImages.buyerBannerAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1c1a1b]/85 via-[#44594e]/45 to-[#1c1a1b]/25"
          />
          <div className="relative z-10 max-w-md text-white">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#e8e4dc]">
              Para compradores
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight sm:text-4xl">
              Solicita acceso a nuestra cartera privada
            </h2>
            <div className="mt-6">
              <Link
                href="/private-access"
                className="inline-flex items-center gap-2 border border-white/75 px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-white hover:text-[#44594e]"
              >
                <span>Off Market</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Client Testimonials */}
      <section className="bg-[#f0eeeb] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>
    </>
  );
}
