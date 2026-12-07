"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { BLOCK_GROUP_LABEL, type BlockedDays, isFullyBlocked } from "@/lib/booking-request";

// Month calendar for the booking date. Days before `min` and days the shop
// has fully blocked can't be picked; days with only some services blocked
// get a dot. The chosen day is sent as a hidden input.
// Keyboard: arrows move by day/week, Home/End to week start/end,
// Page Up/Down change month, Enter/Space choose.

const DAY_MS = 86_400_000;
const toDay = (ymd: string) => Date.UTC(+ymd.slice(0, 4), +ymd.slice(5, 7) - 1, +ymd.slice(8, 10)) / DAY_MS;
const fromDay = (day: number) => new Date(day * DAY_MS).toISOString().slice(0, 10);
const monthKey = (day: number) => fromDay(day).slice(0, 7); // "2026-12"
const firstOfMonth = (key: string) => toDay(`${key}-01`);
const addMonths = (key: string, n: number) => {
  const d = new Date(Date.UTC(+key.slice(0, 4), +key.slice(5, 7) - 1 + n, 1));
  return d.toISOString().slice(0, 7);
};
const fmt = (day: number, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...opts }).format(new Date(day * DAY_MS));

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS_AHEAD = 18;

type Props = {
  id: string;
  name: string;
  min: string; // first day that can be chosen, YYYY-MM-DD
  blocked: BlockedDays;
  defaultValue?: string; // pre-chosen day, YYYY-MM-DD
  taken?: Record<string, string>; // days chosen elsewhere in the booking → label, e.g. "Day 1"
  invalid?: boolean;
  describedBy?: string;
  onChange?: (date: string) => void;
};

export function DatePicker({ id, name, min, blocked, defaultValue = "", taken = {}, invalid, describedBy, onChange }: Props) {
  const minDay = toDay(min);
  const firstMonth = monthKey(minDay);
  const lastMonth = addMonths(firstMonth, MONTHS_AHEAD);

  const [value, setValue] = useState(defaultValue);
  const [month, setMonth] = useState(defaultValue ? monthKey(toDay(defaultValue)) : firstMonth);
  const [focusDay, setFocusDay] = useState(defaultValue ? toDay(defaultValue) : minDay);
  const grid = useRef<HTMLDivElement>(null);

  const isBlocked = (day: number) => isFullyBlocked(blocked[fromDay(day)]);
  const partly = (day: number) => (isBlocked(day) ? undefined : blocked[fromDay(day)]);
  const isPast = (day: number) => day < minDay;

  const start = firstOfMonth(month);
  const end = firstOfMonth(addMonths(month, 1)) - 1;
  const lead = (start + 4) % 7; // weekday of the 1st (0 = Sunday)
  const days = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  // The day that takes Tab focus in this month: the chosen one, else the
  // remembered one, else the first day that can be picked.
  const tabDay =
    value && monthKey(toDay(value)) === month ? toDay(value)
    : monthKey(focusDay) === month ? focusDay
    : days.find((d) => !isPast(d) && !isBlocked(d)) ?? Math.max(start, minDay);

  const moveTo = (day: number) => {
    const key = monthKey(day);
    if (day < minDay || key > lastMonth) return;
    setFocusDay(day);
    const focus = () => grid.current?.querySelector<HTMLElement>(`[data-day="${day}"]`)?.focus();
    if (key === month) focus(); // same month: the day is already on screen
    else {
      setMonth(key);
      requestAnimationFrame(focus);
    }
  };

  const choose = (day: number) => {
    if (isPast(day) || isBlocked(day)) return;
    const date = fromDay(day);
    setValue(date);
    setFocusDay(day);
    onChange?.(date);
  };

  const onKeyDown = (e: React.KeyboardEvent, day: number) => {
    const wd = (day + 4) % 7;
    const step: Record<string, number> = {
      ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -wd, End: 6 - wd,
    };
    if (e.key in step) {
      e.preventDefault();
      moveTo(day + step[e.key]);
    } else if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      const target = addMonths(monthKey(day), e.key === "PageUp" ? -1 : 1);
      const dom = new Date(day * DAY_MS).getUTCDate();
      const lastDom = firstOfMonth(addMonths(target, 1)) - firstOfMonth(target);
      moveTo(Math.max(minDay, firstOfMonth(target) + Math.min(dom, lastDom) - 1));
    }
  };

  const navBtn =
    "grid h-10 w-10 place-items-center rounded-full text-slate-200 transition hover:bg-ocean-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <fieldset
      id={id}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      className={`mt-2 rounded-2xl border bg-ocean-950/70 p-3 sm:p-4 ${invalid ? "border-rose-400" : "border-ocean-800"}`}
    >
      <legend className="sr-only">Preferred date</legend>
      <input type="hidden" name={name} value={value} />

      <div className="flex items-center justify-between">
        <button type="button" className={navBtn} onClick={() => setMonth(addMonths(month, -1))} disabled={month <= firstMonth} aria-label="Previous month">
          <ChevronLeft aria-hidden className="h-5 w-5" />
        </button>
        <p aria-live="polite" className="text-base font-semibold text-white">
          {fmt(start, { month: "long", year: "numeric" })}
        </p>
        <button type="button" className={navBtn} onClick={() => setMonth(addMonths(month, 1))} disabled={month >= lastMonth} aria-label="Next month">
          <ChevronRight aria-hidden className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-2 grid grid-cols-7 text-center text-xs font-semibold uppercase tracking-wide text-slate-400" aria-hidden>
        {WEEKDAYS.map((d) => <span key={d} className="py-1">{d}</span>)}
      </div>

      <div ref={grid} className="grid grid-cols-7 gap-1">
        {Array.from({ length: lead }, (_, i) => <span key={`pad${i}`} />)}
        {days.map((day) => {
          const past = isPast(day);
          const shut = !past && isBlocked(day);
          const selected = value === fromDay(day);
          const some = !past && !shut ? partly(day) : undefined;
          const other = !selected ? taken[fromDay(day)] : undefined; // chosen for another day of the booking
          const label = `${fmt(day, { weekday: "long", month: "long", day: "numeric" })}${
            shut ? ", unavailable" : some ? `, no ${some.map((g) => BLOCK_GROUP_LABEL[g]).join(" or ")}` : ""
          }${other ? `, already chosen for ${other}` : ""}`;
          return (
            <button
              key={day}
              type="button"
              data-day={day}
              tabIndex={day === tabDay ? 0 : -1}
              aria-label={label}
              aria-pressed={selected}
              aria-disabled={past || shut || undefined}
              onClick={() => choose(day)}
              onKeyDown={(e) => onKeyDown(e, day)}
              onFocus={() => setFocusDay(day)}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-xl pt-1.5 text-base tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light ${
                selected
                  ? "bg-ocean font-bold text-ocean-950"
                  : shut
                    ? "cursor-not-allowed bg-ocean-900/40 text-slate-500 line-through decoration-rose-400/70"
                    : past
                      ? "cursor-not-allowed text-slate-700"
                      : other
                        ? "bg-ocean-800/70 text-ocean-light hover:bg-ocean-800"
                        : "text-slate-100 hover:bg-ocean-800"
              } ${day === minDay && !selected ? "ring-1 ring-inset ring-ocean/50" : ""}`}
            >
              <span className="leading-none">{new Date(day * DAY_MS).getUTCDate()}</span>
              {/* Dot row on every day, so the numbers stay aligned. */}
              <span
                aria-hidden
                className={`mt-1 h-1.5 w-1.5 rounded-full ${some ? (selected ? "bg-ocean-950" : "bg-amber-400") : "invisible"}`}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-2 text-sm">
        <div className="space-y-1 text-slate-400">
          <p>
            <span aria-hidden className="mr-1.5 text-slate-500 line-through decoration-rose-400/70">12</span>
            Crossed-out days are fully booked or closed.
          </p>
          {Object.keys(taken).length ? (
            <p>
              <span aria-hidden className="mr-2 inline-block h-3 w-3 -translate-y-px rounded bg-ocean-800" />
              Shaded: your other booking days.
            </p>
          ) : null}
          {Object.values(blocked).some((g) => !isFullyBlocked(g)) ? (
            <p>
              <span aria-hidden className="mr-2 inline-block h-2 w-2 -translate-y-px rounded-full bg-amber-400" />
              Dot: some sessions are full that day.
            </p>
          ) : null}
        </div>
        <p aria-live="polite" className="text-right">
          <span className="font-semibold text-ocean-light">
            {value ? fmt(toDay(value), { weekday: "short", month: "short", day: "numeric", year: "numeric" }) : ""}
          </span>
          {value && blocked[value]?.length ? (
            <span className="block text-amber-300">
              Full that day: {blocked[value].map((g) => BLOCK_GROUP_LABEL[g]).join(", ")}
            </span>
          ) : null}
        </p>
      </div>
    </fieldset>
  );
}
