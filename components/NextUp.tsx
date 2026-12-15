"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getNextEvent, type HsEvent } from "@/lib/hsSchedule";

function todayInUtah(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver" }).format(new Date());
}

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function NextUp() {
  const [state, setState] = useState<{ event: HsEvent; when: string | null } | null>(null);

  useEffect(() => {
    const today = todayInUtah();
    const event = getNextEvent(today);
    if (!event) return;
    let when: string | null = null;
    if (event.start <= today) when = event.start === event.end ? "Today" : "Happening now";
    else if (event.start === addDays(today, 1)) when = "Tomorrow";
    setState({ event, when });
  }, []);

  if (!state) return null;
  const { event, when } = state;

  return (
    <div className="mt-10 max-w-2xl bg-black/60 backdrop-blur-sm border-l-4 border-gold px-5 py-4">
      <div className="flex items-center justify-between gap-4 mb-2">
        <span className="font-display text-xs font-semibold tracking-[0.3em] uppercase text-gold">Next Up · High School</span>
        {when && (
          <span className="font-display text-[10px] font-bold tracking-widest uppercase bg-gold text-black px-2 py-0.5">{when}</span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
        <span className="font-display text-2xl md:text-3xl font-bold uppercase text-white leading-tight">{event.event}</span>
        {event.type && <span className="font-display text-xs tracking-widest uppercase text-white/60 border border-white/30 px-2 py-0.5">{event.type}</span>}
        {event.note && <span className="font-display text-[10px] font-bold tracking-widest uppercase bg-gold text-black px-2 py-0.5">{event.note}</span>}
      </div>
      <p className="text-white/80">
        {event.date} · {event.location} · {event.time === "TBA" ? "Time TBA" : event.time}
      </p>
      <Link href="/highschool/schedule" className="inline-block mt-2 font-display text-xs font-semibold tracking-widest uppercase text-gold hover:text-yellow-400 transition-colors">
        Full schedule →
      </Link>
    </div>
  );
}
