"use client";

import { useEffect, useState } from "react";
import { NEW_YEAR } from "@/lib/content/site";
import type { Lang } from "@/lib/i18n";

// Midnight in Ulaanbaatar, like the rest of the NEW_YEAR window.
const TARGET = Date.parse(`${NEW_YEAR.year}-01-01T00:00:00+08:00`);
const pad = (n: number) => String(n).padStart(2, "0");

/** Counts down to the New Year, then switches to the greeting. Renders placeholders until mounted (no hydration mismatch). */
export function NewYearCountdown({ lang }: { lang: Lang }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const en = lang === "en";
  const left = now === null ? null : Math.max(0, TARGET - now);

  if (left === 0) {
    return <span>{en ? `Happy New Year ${NEW_YEAR.year}` : `Шинэ оны мэнд хүргэе! · ${NEW_YEAR.year}`}</span>;
  }

  const s = left === null ? null : Math.floor(left / 1000);
  const days = s === null ? "--" : String(Math.floor(s / 86400));
  const clock = s === null ? "--:--:--" : `${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;

  return (
    <span role="timer" className="inline-flex items-center gap-2">
      {en ? `New Year ${NEW_YEAR.year} in` : "Шинэ он гарахад"}
      <span className="font-semibold tabular-nums text-[rgb(var(--ny-gold))]">
        {en ? `${days}d` : `${days} өдөр`} {clock}
      </span>
    </span>
  );
}
