"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { useLang } from "@/components/lang-provider";

export type SectorItem = { title: string; description: string; uses: string[]; href: string };

/**
 * "Where is it used?" — one sector at a time: tabs on the left, the sector's scene large on the right
 * (scenes are server-rendered SVG passed in; they crossfade). Accessible tablist with arrow-key support.
 */
export function SectorTabs({ items, scenes }: { items: SectorItem[]; scenes: ReactNode[] }) {
  const { t, href } = useLang();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const cur = items[active];

  // Phones: the tab row scrolls sideways — keep the selected tab in view (horizontal only, never moves the page)
  useEffect(() => {
    const row = list.current, tab = tabs.current[active];
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (active + d + items.length) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[32px] bg-card lg:grid-cols-12 dark:border dark:border-line">
      <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
        <div ref={list} role="tablist" aria-orientation="vertical" aria-label={t("Салбарууд", "Industries")} onKeyDown={onKey} className="relative -mx-1 flex gap-2 overflow-x-auto px-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
          {items.map((it, i) => {
            const on = i === active;
            return (
              <button
                key={it.title}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`sector-tab-${i}`}
                aria-selected={on}
                aria-controls="sector-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`group relative flex shrink-0 items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors lg:px-5 lg:py-4 ${on ? "bg-soft" : "hover:bg-soft/60"}`}
              >
                <span className={`absolute left-0 top-1/2 hidden h-8 w-1 -translate-y-1/2 rounded-full bg-brand transition-opacity lg:block ${on ? "opacity-100" : "opacity-0"}`} />
                <span className={`font-mono text-label-md font-bold ${on ? "text-accent" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`whitespace-nowrap text-[1.05rem] font-semibold tracking-tight lg:whitespace-normal lg:text-[1.2rem] ${on ? "text-ink" : "text-ink2"}`}>{it.title}</span>
              </button>
            );
          })}
        </div>

        <div id="sector-panel" role="tabpanel" aria-labelledby={`sector-tab-${active}`} key={active} className="sn-fade mt-7 flex flex-1 flex-col lg:mt-8 lg:border-t lg:border-line lg:pt-8">
          <p className="text-body-lg text-muted">{cur.description}</p>
          <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
            {cur.uses.map((u) => (
              <li key={u} className="flex items-center gap-2.5 text-body-md font-semibold text-ink">
                <CircleCheck className="h-5 w-5 shrink-0 text-accent" /> {u}
              </li>
            ))}
          </ul>
          <Link href={href(cur.href)} className="group mt-8 inline-flex items-center gap-2 self-start text-label-lg font-bold text-accent lg:mt-auto lg:pt-8">
            {t("Холбогдох шийдэл", "Related solution")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* all scenes stay mounted and crossfade, so switching never reloads the animation */}
      <div className="relative order-first min-h-[240px] overflow-hidden bg-[#EAF2F9] sm:min-h-[320px] lg:order-none lg:col-span-7 lg:min-h-[460px] dark:bg-[#0C1724]">
        {scenes.map((scene, i) => (
          <div key={i} aria-hidden={i !== active} className={`absolute inset-0 transition-opacity duration-500 ease-out ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            {scene}
          </div>
        ))}
        <span className="absolute bottom-4 left-5 font-mono text-label-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
