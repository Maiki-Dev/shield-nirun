/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Globe, LayoutDashboard, MessagesSquare, Server, Users } from "lucide-react";
import { PageHero, Sheet, SheetHeading } from "@/components/ui/page-hero";
import { GiftRibbon } from "@/components/ui/gift-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { WebOrderForm } from "@/components/projects/order-form";
import { projectsContent, type Project } from "@/lib/content/projects";
import { localize, tr, type Lang } from "@/lib/i18n";

/** Type + year badge and optional status badge, shared by the card and the detail page. */
export function ProjectBadges({ project, lang }: { project: Project; lang: Lang }) {
  const t = tr(lang);
  return (
    <>
      <span className="rounded-full bg-white/90 px-3 py-1 text-label-sm font-bold text-[#0B192C] shadow-sm">
        {project.kind === "website" ? t("Вэб сайт", "Website") : t("Систем", "System")} · {project.year}
      </span>
      {project.badge && (
        <span className="rounded-full bg-amber-400 px-3 py-1 text-label-sm font-bold text-[#0B192C] shadow-sm">
          {project.badge}
        </span>
      )}
    </>
  );
}

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = tr(lang);
  const Icon = project.kind === "website" ? Globe : Server;

  return (
    <Link
      href={localize(lang, `/projects/${project.id}`)}
      className="group flex flex-col overflow-hidden rounded-[26px] bg-card shadow-sm transition-shadow duration-300 hover:shadow-[0_20px_40px_rgba(11,25,44,0.12)] dark:border dark:border-line"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-soft">
        {project.cover ? (
          <img
            src={project.cover}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top will-change-transform transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-[radial-gradient(80%_80%_at_70%_100%,rgba(0,180,216,0.22)_0%,rgba(0,180,216,0)_70%)]">
            <Icon className="h-14 w-14 text-accent/70" />
          </div>
        )}
        <div className="absolute inset-x-3 top-3 flex flex-wrap justify-between gap-2">
          <ProjectBadges project={project} lang={lang} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 pt-4">
        <h3 className="text-[1.2rem] font-semibold tracking-tight text-ink group-hover:text-accent">{project.title}</h3>
        <p className="mt-1.5 text-body-sm text-muted">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full bg-soft px-2.5 py-0.5 text-label-sm text-muted">{s}</li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-label-lg font-bold text-accent">
          {t("Дэлгэрэнгүй", "View details")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/** Large card for the flagship project (e.g. ERP): spans the full width above the grid. */
function FeaturedProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = tr(lang);
  return (
    <Link
      href={localize(lang, `/projects/${project.id}`)}
      className="group dark relative mb-6 grid overflow-hidden rounded-[30px] bg-[#070F19] text-ink shadow-[0_24px_60px_rgba(11,25,44,0.18)] lg:grid-cols-[1.05fr_1fr]"
    >
      <GiftRibbon corner="tr" />
      <GiftRibbon corner="br" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_100%_100%,rgba(0,180,216,0.3)_0%,rgba(0,180,216,0)_70%)]" />
      <div className="relative flex flex-col gap-5 p-8 sm:p-10 lg:p-12">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-brand px-3 py-1 text-label-sm font-bold text-navy">{t("Хамгийн том төсөл", "Flagship project")}</span>
          <ProjectBadges project={project} lang={lang} />
        </div>
        <h3 className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-white">{project.title}</h3>
        <p className="max-w-xl text-body-lg text-slate-300">{project.description}</p>
        <ul className="flex flex-wrap gap-2">
          {project.features.map((f) => (
            <li key={f} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-label-md text-slate-200">
              <Check className="h-3.5 w-3.5 text-brand-light" /> {f}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-label-lg font-bold text-brand-light">
          {t("Дэлгэрэнгүй", "View details")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
      <div className={`relative overflow-hidden lg:min-h-full ${project.cover ? "min-h-[260px]" : "hidden lg:block"}`}>
        {project.cover ? (
          <img src={project.cover} alt="" className="absolute inset-0 h-full w-full object-cover object-left-top will-change-transform transition-transform duration-700 group-hover:scale-[1.03] lg:inset-y-10 lg:left-0 lg:h-[calc(100%-5rem)] lg:rounded-l-2xl" />
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid grid-cols-2 gap-4 p-10">
              {[MessagesSquare, CalendarDays, Users, LayoutDashboard].map((Icon, i) => (
                <span key={i} className="grid h-24 w-24 place-items-center rounded-3xl border border-white/10 bg-white/[0.05] text-brand-light sm:h-28 sm:w-28">
                  <Icon className="h-10 w-10" />
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

export function ProjectsPage({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const projects = projectsContent(lang);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <>
      <PageHero
        lang={lang}
        crumb={t("Төслүүд", "Projects")}
        eyebrow={t("Вэб сайт & систем", "Websites & systems")}
        title={
          <>
            {t("Бидний хийсэн", "What we have")}{" "}
            <span className="text-brand-light">{t("төслүүд.", "built.")}</span>
          </>
        }
        description={t(
          "Бидний хөгжүүлсэн вэб сайт, удирдлагын систем, аппликейшнүүд. Танд ч гэсэн хийж өгнө.",
          "Websites, management systems and apps we have developed — and can build for you too.",
        )}
      >
        <a href="#order" className="btn-primary !rounded-full">
          {t("Вэб захиалах", "Order a website")}
        </a>
      </PageHero>
      <Sheet>
        <section className="container-x pb-8 pt-20">
          <SheetHeading
            eyebrow={t("Портфолио", "Portfolio")}
            title={t("Хийсэн ажлууд", "Our work")}
            description={t("Вэб сайт болон систем.", "Websites and systems.")}
          />
          <Reveal variant="zoom">
            {featured.map((p) => (
              <FeaturedProjectCard key={p.id} project={p} lang={lang} />
            ))}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <ProjectCard key={p.id} project={p} lang={lang} />
              ))}
            </div>
          </Reveal>
        </section>
        <section id="order" className="container-x scroll-mt-28 pb-24 pt-16">
          <WebOrderForm lang={lang} />
        </section>
      </Sheet>
    </>
  );
}
