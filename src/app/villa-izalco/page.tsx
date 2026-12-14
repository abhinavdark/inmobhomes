import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/site";
import { ProjectDetailView } from "@/components/ProjectDetailView";

const project = PROJECTS.find((p) => p.slug === "villa-izalco");

export const metadata: Metadata = {
  title: "VILLA IZALCO | INMOB Projects",
  description:
    project?.summary ||
    "Residencia de obra nueva en Las Lomas, Boadilla del Monte comercializada por INMOB.",
  alternates: { canonical: "/villa-izalco" },
};

export default function VillaIzalcoPage() {
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}
