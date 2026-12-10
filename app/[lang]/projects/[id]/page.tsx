import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/detail";
import { getProject, projectIds } from "@/lib/content/projects";
import { alternates, type Lang } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => projectIds().map((id) => ({ id }));

export function generateMetadata({ params }: { params: { lang: Lang; id: string } }): Metadata {
  const p = getProject(params.id, params.lang);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: alternates(params.lang, `/projects/${p.id}`),
    ...(p.cover ? { openGraph: { images: [p.cover] } } : {}),
  };
}

export default function Page({ params }: { params: { lang: Lang; id: string } }) {
  const p = getProject(params.id, params.lang);
  if (!p) notFound();
  return <ProjectDetail project={p} lang={params.lang} />;
}
