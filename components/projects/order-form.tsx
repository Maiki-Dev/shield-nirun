"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight, Building2, Check, LayoutDashboard, LayoutTemplate, Mail, PhoneCall, ShieldCheck, ShoppingCart, Smartphone, Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { PineCorner } from "@/components/ui/pine-corner";
import { FormSuccess } from "@/components/ui/form-success";
import { Honeypot } from "@/components/ui/form-honeypot";
import { leadErrorText, sendLead } from "@/lib/lead-client";
import { CONTACT } from "@/lib/content/site";
import { useLang } from "@/components/lang-provider";
import { localize, type Lang } from "@/lib/i18n";
import { projectsContent } from "@/lib/content/projects";

/** Values go to the lead's `interests` (max 40 chars each), so admins see them in plain words. */
const TYPES: { value: string; icon: LucideIcon; title: [string, string]; text: [string, string] }[] = [
  { value: "Landing page", icon: LayoutTemplate, title: ["Танилцуулга хуудас", "Landing page"], text: ["Нэг хуудас", "Single page"] },
  { value: "Корпорацийн сайт", icon: Building2, title: ["Байгууллагын сайт", "Company website"], text: ["Олон хуудас, мэдээ", "Pages, news, admin"] },
  { value: "Онлайн дэлгүүр", icon: ShoppingCart, title: ["Онлайн дэлгүүр", "Online store"], text: ["Сагс, QPay төлбөр", "Cart, QPay payments"] },
  { value: "Вэб систем", icon: LayoutDashboard, title: ["Вэб систем", "Web system"], text: ["Админ, CRM, тайлан", "Admin, CRM, reports"] },
  { value: "Мобайл апп", icon: Smartphone, title: ["Мобайл апп", "Mobile app"], text: ["iOS / Android", "iOS / Android"] },
  { value: "Бусад", icon: Sparkles, title: ["Бусад", "Something else"], text: ["Хамтдаа тодруулъя", "Let's figure it out"] },
];

/** Values go to the lead's `scale`, shown as "Төсөв" in the admin. */
const BUDGETS: { value: string; label: [string, string] }[] = [
  { value: "", label: ["Мэдэхгүй байна", "Not sure yet"] },
  { value: "< 2 сая₮", label: ["2 сая ₮ хүртэл", "Up to ₮2M"] },
  { value: "2–5 сая₮", label: ["2 – 5 сая ₮", "₮2M – 5M"] },
  { value: "5–10 сая₮", label: ["5 – 10 сая ₮", "₮5M – 10M"] },
  { value: "10 сая₮+", label: ["10 сая ₮-өөс дээш", "Over ₮10M"] },
];

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-4 flex items-center gap-3">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand/15 text-label-md font-bold text-accent">{n}</span>
        <span className="text-[1.1rem] font-semibold tracking-tight text-ink">{title}</span>
        {hint && <span className="text-label-md text-muted">{hint}</span>}
      </legend>
      {children}
    </fieldset>
  );
}

export function WebOrderForm({ lang }: { lang: Lang }) {
  const { t, href } = useLang();
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [typeMissing, setTypeMissing] = useState(false);
  const pick = (pair: [string, string]) => (lang === "en" ? pair[1] : pair[0]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.querySelector<HTMLInputElement>('input[name="interests"]:checked')) {
      setTypeMissing(true);
      form.querySelector<HTMLInputElement>('input[name="interests"]')?.focus();
      return;
    }
    setPending(true);
    setError(null);
    const res = await sendLead(form, "PROJECT", lang, { consent: "_consent" });
    setPending(false);
    if (res.ok) setSent(true);
    else setError(leadErrorText(res.error, t));
  };

  const projects = projectsContent(lang);
  const projectCount = projects.length;
  const covers = projects.filter((p) => p.cover).slice(0, 4);

  const steps: [string, string][] = [
    ["Захиалгаа үлдээнэ", "You leave an order"],
    ["Бид холбогдож шаардлагыг тань тодруулна", "We call you to clarify what you need"],
    ["Үнэ, хугацааны санал илгээнэ", "We send a price and timeline"],
  ];

  return (
    <Reveal variant="zoom" className="card relative overflow-hidden rounded-[32px] shadow-[0_24px_60px_rgba(11,25,44,0.08)]">
      {/* smaller here: the full size would cover the first row of options */}
      <PineCorner corner="tr" className="sm:!h-28 sm:!w-28" />
      <PineCorner corner="bl" />
      <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)]">
        {/* Side panel: what happens next + direct contact */}
        <aside className="dark relative flex flex-col gap-8 overflow-hidden bg-[#070F19] p-8 pb-24 text-ink sm:p-10 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_0%_100%,rgba(0,180,216,0.25)_0%,rgba(0,180,216,0)_70%)]" />
          <div className="relative">
            <span className="eyebrow">{t("Вэб захиалга", "Web order")}</span>
            <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold leading-tight tracking-tight text-white">
              {t("Вэб сайт, систем хийлгэх", "Get a website or system built")}
            </h2>
            <p className="mt-3 text-body-md text-slate-400">
              {t("Ердөө 1 минут. Мэдэхгүй зүйлээ хоосон орхиж болно.", "Takes a minute. Leave blank whatever you are unsure of.")}
            </p>
          </div>

          <ol className="relative flex flex-col gap-5 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-white/15">
            {steps.map((s, i) => (
              <li key={s[0]} className="relative flex items-start gap-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 bg-[#0B1724] text-label-md font-bold text-brand-light">
                  {i + 1}
                </span>
                <span className="pt-1 text-body-md text-slate-200">{pick(s)}</span>
              </li>
            ))}
          </ol>

          {covers.length > 0 && (
            <div className="relative mt-auto">
              <span className="text-label-md text-slate-400">{t("Бидний хийсэн ажлаас", "From our work")}</span>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {covers.map((p) => (
                  <Link key={p.id} href={localize(lang, `/projects/${p.id}`)} className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.cover} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover object-left-top opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
              <p className="mt-3 text-label-md text-slate-400">
                {t(`Нийт ${projectCount} төсөл`, `${projectCount} projects in total`)}
              </p>
            </div>
          )}

          <div className="relative flex flex-col gap-3 border-t border-white/10 pt-6">
            <span className="text-label-md text-slate-400">{t("Шууд холбогдох:", "Or reach us directly:")}</span>
            <a href={CONTACT.phoneHref} className="flex items-center gap-2.5 text-body-md font-semibold text-white hover:text-brand-light">
              <PhoneCall className="h-5 w-5 text-brand-light" /> {CONTACT.phone}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2.5 text-body-md font-semibold text-white hover:text-brand-light">
              <Mail className="h-5 w-5 text-brand-light" /> {CONTACT.email}
            </a>
          </div>
        </aside>

        {/* Form */}
        <div className="p-7 sm:p-10">
          {sent ? (
            <div className="grid h-full place-items-center">
              <FormSuccess
                title={t("Таны захиалгыг хүлээн авлаа.", "Your order has been received.")}
                text={t(
                  "Бид тантай удахгүй холбогдож, шаардлагыг тань тодруулаад үнийн санал илгээнэ.",
                  "We will contact you shortly to discuss your requirements and send a quote.",
                )}
                resetLabel={t("Дахин захиалга илгээх", "Send another order")}
                onReset={() => setSent(false)}
              />
            </div>
          ) : (
            <form onSubmit={onSubmit} className="relative flex flex-col gap-10">
              <Honeypot />

              <Step n={1} title={t("Юу хийлгэх вэ?", "What do you need?")} hint={t("олныг сонгож болно", "pick any")}>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3" onChange={() => setTypeMissing(false)}>
                  {TYPES.map(({ value, icon: Icon, title, text }) => (
                    <label
                      key={value}
                      className="group relative flex cursor-pointer flex-col gap-2.5 rounded-2xl border border-line bg-sheet p-4 transition-all hover:-translate-y-0.5 hover:border-brand/50 has-[:checked]:border-brand has-[:checked]:bg-brand/[0.07] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/40"
                    >
                      <input type="checkbox" name="interests" value={value} className="peer sr-only" />
                      <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full border border-line bg-card text-transparent transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-navy">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-body-md font-bold leading-snug text-ink">{pick(title)}</span>
                        <span className="block text-label-md text-muted">{pick(text)}</span>
                      </span>
                    </label>
                  ))}
                </div>
                {typeMissing && (
                  <p role="alert" className="text-body-sm font-semibold text-red-600">
                    {t("Дор хаяж нэгийг сонгоно уу.", "Please choose at least one.")}
                  </p>
                )}
              </Step>

              <Step n={2} title={t("Төсөв", "Budget")} hint={t("ойролцоогоор", "roughly")}>
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((b, i) => (
                    <label key={b.label[0]} className="cursor-pointer">
                      <input type="radio" name="scale" value={b.value} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="inline-flex h-11 items-center rounded-full border border-line bg-sheet px-4 text-body-sm font-semibold text-ink2 transition-colors hover:border-brand/50 peer-checked:border-brand peer-checked:bg-brand peer-checked:text-navy peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40">
                        {pick(b.label)}
                      </span>
                    </label>
                  ))}
                </div>
              </Step>

              <Step n={3} title={t("Холбоо барих", "Your details")}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="w-name" className="label">{t("Нэр", "Name")} <span className="text-red-500">*</span></label>
                    <input id="w-name" name="name" required minLength={2} autoComplete="name" className="input" />
                  </div>
                  <div>
                    <label htmlFor="w-phone" className="label">{t("Утас", "Phone")} <span className="text-red-500">*</span></label>
                    <input id="w-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="9911 2233" className="input" />
                  </div>
                  <div>
                    <label htmlFor="w-email" className="label">{t("И-мэйл", "Email")}</label>
                    <input id="w-email" name="email" type="email" autoComplete="email" className="input" />
                  </div>
                  <div>
                    <label htmlFor="w-org" className="label">{t("Байгууллага", "Organisation")}</label>
                    <input id="w-org" name="organization" autoComplete="organization" className="input" />
                  </div>
                </div>
                <div>
                  <label htmlFor="w-note" className="label">{t("Нэмэлт мэдээлэл", "Anything else?")}</label>
                  <textarea
                    id="w-note"
                    name="message"
                    rows={3}
                    placeholder={t(
                      "Жишээ сайт, хэрэгтэй үйлдлүүд, хэзээ гэхэд бэлэн болох...",
                      "Example sites, features you need, when it should be ready...",
                    )}
                    className="input h-auto resize-y py-3"
                  />
                </div>
              </Step>

              <div className="flex flex-col gap-4">
                <label htmlFor="w-consent" className="flex cursor-pointer items-start gap-2.5 text-body-sm text-muted">
                  <input id="w-consent" name="consent" type="checkbox" required className="mt-0.5 h-4 w-4 accent-brand" />
                  <span>
                    {t("Би", "I agree to the")}{" "}
                    <Link href={href("/contact")} className="font-semibold text-accent hover:underline">
                      {t("Нууцлалын бодлого", "Privacy policy")}
                    </Link>
                    {t("-той танилцаж, мэдээллээ боловсруулахыг зөвшөөрч байна.", " and the processing of my data.")}
                  </span>
                </label>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-body-sm font-semibold text-red-600">
                    {error}
                  </p>
                )}
                <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                  <p className="flex items-center gap-1.5 text-label-md text-muted">
                    <ShieldCheck className="h-4 w-4 text-accent" /> {t("Таны мэдээлэл нууцлагдана", "Your details are kept private")}
                  </p>
                  <button type="submit" disabled={pending} className="btn-primary w-full !px-8 !py-4 disabled:opacity-60 sm:w-auto">
                    {pending ? t("Илгээж байна...", "Sending...") : t("Захиалга илгээх", "Send order")}
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </Reveal>
  );
}
