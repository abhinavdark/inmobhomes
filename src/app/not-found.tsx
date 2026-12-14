import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center px-4 pt-28 pb-20">
      <div className="max-w-lg text-center">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6c6368]">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[#413040] sm:text-5xl">
          Página no encontrada
        </h1>
        <p className="mt-4 text-base text-[#554f52]">
          La propiedad o página solicitada no se encuentra disponible en este
          momento. Explore nuestra colección activa o contacte con nuestro
          equipo.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#413040] px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#2e202d]"
          >
            <span>Volver al inicio</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/venta"
            className="inline-flex items-center gap-2 border border-[#413040]/25 px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#413040] transition-colors hover:border-[#413040]"
          >
            <span>Ver propiedades</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
