/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, MoveUpRight } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { productsContent } from "@/lib/content/products";
import { aboutContent } from "@/lib/content/about";
import { companyStatement } from "@/lib/content/home";
import { alternates, localize, tr, type Lang } from "@/lib/i18n";

type Props = { params: { lang: Lang } };

export function generateMetadata({ params }: Props): Metadata {
  const t = tr(params.lang);
  return {
    title: t("Shield+ — Нэгдсэн ухаалаг шийдлүүд", "Shield+ — Connected smart solutions"),
    description: t(
      "Ухаалаг зогсоол, СӨХ-ийн нэгдсэн систем, хиймэл оюун ухаанд суурилсан хамгаалалтын шийдлүүд — бүгд нэг брэндийн дор.",
      "Smart parking, unified HOA management and AI-powered security solutions, brought together under one brand.",
    ),
    alternates: alternates(params.lang, "/products/shield-plus"),
  };
}

export default function ShieldPlusPage({ params }: Props) {
  const { lang } = params;
  const t = tr(lang);
  // All copy on this page comes from Shield Nirun's own materials: the company statement,
  // the official mission (About), the product brochures and the Products page.
  const { PARKING, HOA, HARDWARE } = productsContent(lang);
  const { MISSION } = aboutContent(lang);
  const highlights = [
    t("Ухаалаг зогсоол", "Smart parking"),
    t("СӨХ-ийн систем", "HOA system"),
    t("AI камер & дрон", "AI cameras & drones"),
    t("Биет хамгаалалт", "On-site security"),
  ];

  return (
    <main className="overflow-hidden bg-[#070F19] text-white">
      <section className="relative isolate min-h-[720px] overflow-hidden sm:min-h-[780px]">
        <img
          src="/images/site/about-hero.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#070F19_0%,rgba(7,15,25,0.94)_34%,rgba(7,15,25,0.48)_75%,rgba(7,15,25,0.5)_100%),linear-gradient(0deg,#070F19_0%,transparent_55%)]" />
        <div aria-hidden className="pointer-events-none absolute -right-16 top-24 -z-10 select-none font-sans text-[min(75vw,64rem)] font-extrabold leading-[0.7] tracking-[-0.1em] text-white/[0.035]">+</div>
        <div className="container-x relative flex min-h-[720px] flex-col justify-center pb-40 pt-36 sm:min-h-[780px] sm:pb-48">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-label-sm font-bold uppercase tracking-[0.2em] text-brand-light backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-light shadow-[0_0_14px_#00C2FF]" />
              {t("Shield Nirun-ий шинэ брэнд", "SHIELD NIRUN’S NEW BRAND")}
            </span>
            <h1 className="mt-8 text-[clamp(4rem,13vw,10rem)] font-extrabold leading-[0.76] tracking-[-0.09em]" aria-label="Shield Plus">
              SHIELD<span className="text-[#E5243B]">+</span>
            </h1>
            <p className="mt-8 max-w-2xl text-[clamp(1.5rem,3.8vw,2.7rem)] font-medium leading-[1.14] tracking-[-0.035em] text-white/90">
              {t("Shield Nirun-ий бүх шийдэл — нэг нэрийн дор.", "Every Shield Nirun solution, under one name.")}
            </p>
            <p className="mt-5 max-w-xl text-body-lg text-slate-300">
              {t(`Манай байгууллага ${companyStatement(lang)}.`, `We ${companyStatement(lang)}.`)}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#film" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-label-lg font-bold text-navy transition-colors hover:bg-brand-light">
                {t("Танилцуулга үзэх", "Watch the introduction")} <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </a>
              <PillButton href={localize(lang, "/contact")}>{t("Шийдлээ ярилцах", "Talk about your project")}</PillButton>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-8">
            <div className="container-x flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-label-sm font-semibold text-slate-300">
              {highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check aria-hidden="true" className="h-4 w-4 text-brand-light" /> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="film" className="relative z-10 -mt-20 scroll-mt-24 pb-24 sm:-mt-28 sm:pb-32">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-[30px] border border-white/10 bg-[#0C1724] shadow-[0_36px_100px_-40px_rgba(0,0,0,0.8)] lg:grid-cols-[0.72fr_1.28fr]">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
              <div>
                <span className="text-label-sm font-bold uppercase tracking-[0.2em] text-brand-light">{t("Танилцуулга видео", "INTRODUCTION VIDEO")}</span>
                <h2 className="mt-5 text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
                  {MISSION.title}
                </h2>
                <p className="mt-5 text-body-md leading-relaxed text-slate-400">
                  {MISSION.paragraphs[0]}
                </p>
              </div>
              <span className="mt-8 font-mono text-label-sm tracking-[0.18em] text-white/40">SHIELD NIRUN · ULAANBAATAR</span>
            </div>
            <div className="relative aspect-video bg-black lg:aspect-auto lg:min-h-[460px]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/EAttSKH382I?rel=0"
                title={t("Shield+ брэндийн танилцуулга видео", "Shield+ brand introduction video")}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Theme-aware background: the text below uses theme tokens (ink/muted/accent), so the background must flip with them */}
      <section className="bg-sheet py-24 text-ink sm:py-32">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <span className="text-label-sm font-bold uppercase tracking-[0.2em] text-accent">{t("Нэг нэрийн дор", "ALL UNDER ONE NAME")}</span>
              <h2 className="mt-4 max-w-xl text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.06em] text-ink">
                {t("Зогсоол ба СӨХ-ийн ажил — нэг системд.", "Parking and HOA operations, in one system.")}
              </h2>
            </div>
            {/* Wording taken from the Smart Parking and SHIELD+ HOA brochures (public/files) */}
            <p className="max-w-2xl pb-1 text-body-lg text-muted">
              {t(
                "Камер машины дугаарыг таньж бүртгэнэ, жолооч QPay-аар төлж, хаалт автоматаар нээгдэнэ. Оршин суугч нэхэмжлэл, хүсэлт, зарлалаа гар утаснаасаа харж, СӨХ байр, тоот, санхүүгээ нэг самбараас удирдана.",
                "Cameras recognise and log each plate, drivers pay with QPay and the barrier opens automatically. Residents see invoices, requests and announcements on their phone, while the HOA manages buildings, units and finances from one dashboard.",
              )}
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <Link href={localize(lang, "/products/smart-parking")} className="group relative min-h-[420px] overflow-hidden rounded-[30px] bg-[#0B192C]">
              <img src="/images/site/product-parking.webp" alt={t("Ухаалаг зогсоолын систем", "Smart parking system")} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111E] via-[#07111E]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <span className="text-label-sm font-bold uppercase tracking-[0.18em] text-brand-light">01 · {t("ХӨДӨЛГӨӨН", "MOVEMENT")}</span>
                <h3 className="mt-3 text-headline-lg font-semibold text-white">{t("Ухаалаг зогсоол", "Smart parking")}</h3>
                <p className="mt-2 max-w-lg text-body-sm text-white/75">{PARKING.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-label-lg font-bold text-white">{t("Системтэй танилцах", "Explore the system")} <MoveUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              </div>
            </Link>

            <Link href={localize(lang, "/products/smart-hoa")} className="group relative min-h-[420px] overflow-hidden rounded-[30px] bg-[#0B192C]">
              <img src="/images/site/product-hoa.webp" alt={t("СӨХ-ийн нэгдсэн систем", "Unified HOA system")} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111E] via-[#07111E]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <span className="text-label-sm font-bold uppercase tracking-[0.18em] text-brand-light">02 · {t("ХАМТ ОЛОН", "COMMUNITY")}</span>
                <h3 className="mt-3 text-headline-lg font-semibold text-white">{t("СӨХ-ийн нэгдсэн систем", "Unified HOA system")}</h3>
                <p className="mt-2 max-w-lg text-body-sm text-white/75">{HOA.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-label-lg font-bold text-white">{t("Системтэй танилцах", "Explore the system")} <MoveUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#070F19] py-24 sm:py-32">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-brand/10 blur-[120px]" />
        <div className="container-x relative">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <span className="text-label-sm font-bold uppercase tracking-[0.2em] text-brand-light">{t("Техник хангамж", "HARDWARE")}</span>
              <h2 className="mt-4 text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
                {t("Тасралтгүй ажиллах дэд бүтэц", "Infrastructure that keeps running")}
              </h2>
              <p className="mt-5 max-w-lg text-body-lg text-slate-400">
                {t("Интернэт тасрах, цахилгаан унах үед ч ажиллах баталгаат суурь.", "A dependable foundation that keeps working through internet and power outages.")}
              </p>
              <Link href={localize(lang, "/products#hardware")} className="mt-7 inline-flex items-center gap-2 text-label-lg font-bold text-brand-light hover:text-white">
                {t("Техник хангамж үзэх", "Explore the infrastructure")} <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {HARDWARE.map((h) => ({ title: h.title, text: h.foot, image: h.image })).map((item) => (
                <article key={item.title} className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.035]">
                  <img src={item.image} alt="" loading="lazy" className="h-44 w-full object-cover opacity-85" />
                  <div className="p-5">
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-body-sm text-slate-400">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(120deg,#00C2FF_0%,#00A3C9_48%,#0B5F7E_100%)] px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <span className="text-label-sm font-bold uppercase tracking-[0.2em] text-white/75">{t("Уулзалт товлох", "BOOK A MEETING")}</span>
            <h2 className="mt-4 max-w-2xl text-[clamp(2.3rem,5.5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
              {t("Танай объектод тохирох шийдлийг хамт тодорхойлъё.", "Let’s define the right solution for your site together.")}
            </h2>
          </div>
          <PillButton href={localize(lang, "/contact")} className="shrink-0">{t("Бидэнтэй холбогдох", "Talk to our team")}</PillButton>
        </div>
      </section>
    </main>
  );
}
