import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects/sections";
import { alternates, tr, type Lang } from "@/lib/i18n";

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = tr(params.lang);
  return {
    title: t("Төслүүд", "Projects"),
    description: t(
      "Shield Nirun-ийн хөгжүүлсэн вэб сайт, систем болон вэб захиалга.",
      "Websites and systems developed by Shield Nirun — order your own.",
    ),
    alternates: alternates(params.lang, "/projects"),
  };
}

export default function Page({ params }: { params: { lang: Lang } }) {
  return <ProjectsPage lang={params.lang} />;
}
