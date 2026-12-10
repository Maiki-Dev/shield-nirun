/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageHero, Sheet } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { PineCorner } from "@/components/ui/pine-corner";
import { ProjectBadges } from "@/components/projects/sections";
import type { Project } from "@/lib/content/projects";
import { localize, tr, type Lang } from "@/lib/i18n";

export function ProjectDetail({ project, lang }: { project: Project; lang: Lang }) {
  const t = tr(lang);
  const main = project.url
    ? { href: project.url.startsWith("http") ? project.url : localize(lang, project.url), external: project.url.startsWith("http") }
    : null;
  const wide = project.images.filter((i) => !i.portrait);
  const tall = project.images.filter((i) => i.portrait);

  return (
    <>
      <PageHero
        lang={lang}
        parent={{ label: t("Төслүүд", "Projects"), href: "/projects" }}
        crumb={project.title}
        eyebrow={project.kind === "website" ? t("Вэб сайт", "Website") : t("Систем", "System")}
        title={project.title}
        description={project.description}
      >
        <div className="mb-6 flex flex-wrap gap-2">
          <ProjectBadges project={project} lang={lang} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {main && (
            <Link
              href={main.href}
              {...(main.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="btn-primary !rounded-full"
            >
              {main.external ? t("Сайт руу орох", "Visit site") : t("Дэлгэрэнгүй үзэх", "Learn more")}
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          )}
          {project.links?.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-label-lg font-bold text-white transition-colors hover:bg-white/10"
            >
              {l.label} <ArrowUpRight className="h-5 w-5" />
            </a>
          ))}
        </div>
      </PageHero>

      <Sheet>
        <div className="container-x pb-24 pt-16">
          {wide[0] && (
            <Reveal variant="zoom" className="relative">
              <div aria-hidden className="pointer-events-none absolute inset-x-[10%] -bottom-6 top-10 -z-10 rounded-full bg-accent/25 blur-3xl" />
              <BrowserFrame img={wide[0]} label={project.title} eager ribbon />
            </Reveal>
          )}

          <dl className="mt-12 grid grid-cols-2 overflow-hidden rounded-[22px] border border-line bg-card lg:grid-cols-4">
            {[
              [t("Төрөл", "Type"), project.kind === "website" ? t("Вэб сайт", "Website") : t("Систем", "System")],
              [t("Он", "Year"), project.year],
              [t("Боломж", "Features"), String(project.features.length)],
              [t("Технологи", "Stack"), project.stack.slice(0, 3).join(" · ")],
            ].map(([k, v], i) => (
              <Reveal key={k} delay={i * 0.06} className="border-line p-5 [&:not(:last-child)]:border-r max-lg:[&:nth-child(2)]:border-r-0 max-lg:[&:nth-child(-n+2)]:border-b">
                <dt className="text-label-sm font-bold uppercase tracking-widest text-muted">{k}</dt>
                <dd className="mt-2 text-headline-sm text-ink">{v}</dd>
              </Reveal>
            ))}
          </dl>

          <section className="mt-24 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal variant="left" className="lg:sticky lg:top-28 lg:self-start">
              <SectionHead n="01" title={t("Төслийн тухай", "About the project")} />
            </Reveal>
            <Reveal className="flex flex-col gap-5 text-body-lg text-ink/75">
              {project.body.map((p, i) => (
                <p key={p} className={i === 0 ? "text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-snug tracking-tight text-ink" : ""}>{p}</p>
              ))}
              <ul className="mt-2 flex flex-wrap gap-2" aria-label={t("Технологи", "Technology")}>
                {project.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-soft px-3.5 py-1.5 text-label-md font-semibold text-ink">{s}</li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section className="mt-24">
            <Reveal variant="left">
              <SectionHead n="02" title={t("Боломжууд", "Features")} />
            </Reveal>
            <div role="list" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((f, i) => (
                <Reveal key={f} role="listitem" delay={(i % 3) * 0.06 + 0.06}>
                  <div className="group relative h-full overflow-hidden rounded-[24px] border border-line bg-card p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-accent/[0.04]">
                    <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent">
                        <Check className="h-5 w-5" strokeWidth={2.75} />
                      </span>
                      <span className="font-mono text-label-md text-muted">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <p className="mt-6 text-headline-sm text-ink">{f}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {(wide.length > 1 || tall.length > 0) && (
            <section className="mt-24">
              <Reveal variant="left">
                <SectionHead n="03" title={t("Зургууд", "Screenshots")} />
              </Reveal>
              <div className={`mt-10 grid gap-8 ${wide.length > 2 ? "md:grid-cols-2" : ""}`}>
                {wide.slice(1).map((img, i) => (
                  <Reveal key={img.src} delay={(i % 2) * 0.12}>
                    <figure>
                      <BrowserFrame img={img} label={img.alt} />
                      <figcaption className="mt-3 text-label-lg font-semibold text-ink/80">{img.alt}</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
              {tall.length > 0 && (
                <div className="mt-8 flex flex-wrap justify-center gap-6">
                  {tall.map((img, i) => (
                    <Reveal key={img.src} delay={i * 0.06}>
                      <figure className="w-[min(260px,42vw)]">
                        <img src={img.src} alt={img.alt} loading="lazy" className="w-full rounded-[28px] border border-line shadow-sm" />
                        <figcaption className="mt-2 text-center text-label-md text-muted">{img.alt}</figcaption>
                      </figure>
                    </Reveal>
                  ))}
                </div>
              )}
            </section>
          )}

          <div className="mt-24 flex flex-col items-center gap-4 rounded-[28px] bg-soft px-6 py-12 text-center">
            <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-tight text-ink">
              {t("Танд ч ийм зүйл хэрэгтэй юу?", "Need something like this?")}
            </h2>
            <p className="max-w-xl text-body-md text-muted">
              {t("Вэб сайт, систем, аппын захиалгаа үлдээгээрэй — бид холбогдоно.", "Leave an order for a website, system or app and we will get in touch.")}
            </p>
            <Link href={localize(lang, "/projects") + "#order"} className="btn-primary !rounded-full">
              {t("Вэб захиалах", "Order a website")} <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </Sheet>
    </>
  );
}

function SectionHead({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-label-lg font-bold text-accent">{n}</span>
      <span aria-hidden className="h-px w-10 translate-y-[-0.35em] bg-accent/50" />
      <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-tight text-ink">{title}</h2>
    </div>
  );
}

function BrowserFrame({ img, label, eager, ribbon }: { img: { src: string; alt: string }; label: string; eager?: boolean; ribbon?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-[18px] border border-line bg-card shadow-[0_30px_70px_-20px_rgba(11,25,44,0.25)]">
      <div className="flex items-center gap-3 border-b border-line bg-soft px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-card px-3 py-0.5 text-label-sm text-muted">{label}</span>
        <span aria-hidden className="w-[42px]" />
      </div>
      <img src={img.src} alt={img.alt} loading={eager ? undefined : "lazy"} className="block w-full" />
      {ribbon && <><PineCorner corner="tr" /><PineCorner corner="bl" /></>}
    </div>
  );
}
