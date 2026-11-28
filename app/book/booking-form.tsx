"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useFormState } from "react-dom";
import { whatsappLink } from "@/lib/booking";
import {
  EXPERIENCE_OPTIONS,
  type FieldErrors,
  MAX_PARTICIPANTS,
  SERVICE_OPTIONS,
  todayInManila,
} from "@/lib/booking-request";
import { type BookingState, submitBooking } from "./actions";

const input =
  "mt-2 block w-full rounded-xl border border-ocean-800 bg-ocean-950/70 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-ocean-light focus:outline-none focus:ring-2 focus:ring-ocean-light/40 aria-[invalid=true]:border-rose-400";
const label = "block text-sm font-semibold text-slate-200";
const box =
  "h-5 w-5 shrink-0 rounded border-ocean-800 bg-ocean-950 accent-ocean focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light";
const card = "rounded-3xl border border-ocean-800 bg-ocean-900 p-6 sm:p-8";
const legend = "text-sm font-semibold uppercase tracking-[0.2em] text-ocean";

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-rose-300">
      {message}
    </p>
  );
}

export function BookingForm({ defaultServices }: { defaultServices: string[] }) {
  const [state, formAction] = useFormState<BookingState, FormData>(submitBooking, {
    status: "idle",
  });
  const [pending, startTransition] = useTransition();
  const [startedAt, setStartedAt] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => setStartedAt(Date.now()), []);

  const errors: FieldErrors = state.status === "invalid" ? state.errors : {};

  // After a failed submit, move focus to the first field with an error.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      // Groups (fieldsets) can't take focus; focus their first option instead.
      const target = first?.matches("fieldset")
        ? first.querySelector<HTMLElement>("input")
        : first;
      target?.focus();
    } else if (state.status === "sent" || state.status === "error") {
      resultRef.current?.focus();
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} className={`${card} focus:outline-none`} role="status">
        <h2 className="text-2xl font-bold text-white">Thank you{state.name ? `, ${state.name}` : ""}!</h2>
        <p className="mt-3 text-base leading-7 text-slate-300">
          We received your booking request. We&rsquo;ll check availability and sea
          conditions and get back to you by WhatsApp or email to confirm.
        </p>
        <p className="mt-3 text-sm text-slate-400">
          Need an answer sooner?{" "}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ocean-light underline underline-offset-4"
          >
            Message us on WhatsApp
          </a>
          .
        </p>
      </div>
    );
  }

  const field = (name: keyof FieldErrors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      className="space-y-6"
    >
      {state.status === "error" ? (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border border-rose-400/50 bg-rose-500/10 p-4 text-sm text-slate-200 focus:outline-none"
        >
          Sorry, we couldn&rsquo;t send your request just now. Please try again, or{" "}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ocean-light underline underline-offset-4"
          >
            message us on WhatsApp
          </a>
          .
        </div>
      ) : null}

      {state.status === "invalid" ? (
        <p role="alert" className="text-sm font-semibold text-rose-300">
          Please check the highlighted fields below.
        </p>
      ) : null}

      {/* Spam traps: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <fieldset className={card}>
        <legend className={`${legend} float-left w-full`}>Your details</legend>
        <div className="clear-both grid gap-5 pt-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="name" className={label}>Name</label>
            <input id="name" name="name" autoComplete="name" required className={input} {...field("name")} />
            <ErrorText id="name-error" message={errors.name} />
          </div>
          <div>
            <label htmlFor="phone" className={label}>Contact number</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder="WhatsApp if you have it" className={input} {...field("phone")} />
            <ErrorText id="phone-error" message={errors.phone} />
          </div>
          <div>
            <label htmlFor="email" className={label}>Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required className={input} {...field("email")} />
            <ErrorText id="email-error" message={errors.email} />
          </div>
        </div>
      </fieldset>

      <fieldset className={card}>
        <legend className={`${legend} float-left w-full`}>Your session</legend>
        <div className="clear-both grid gap-5 pt-4 sm:grid-cols-3">
          <div>
            <label htmlFor="participants" className={label}>No. of participants</label>
            <input id="participants" name="participants" type="number" inputMode="numeric" min={1} max={MAX_PARTICIPANTS} defaultValue={1} required className={input} {...field("participants")} />
            <ErrorText id="participants-error" message={errors.participants} />
          </div>
          <div>
            <label htmlFor="date" className={label}>Preferred date</label>
            <input id="date" name="date" type="date" min={todayInManila()} required className={`${input} [color-scheme:dark]`} {...field("date")} />
            <ErrorText id="date-error" message={errors.date} />
          </div>
          <div>
            <label htmlFor="time" className={label}>
              Preferred time <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input id="time" name="time" placeholder="e.g. 8AM, or flexible" className={input} />
          </div>
        </div>

        <fieldset className="mt-6" {...field("services")}>
          <legend className={label}>Selected service(s)</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {SERVICE_OPTIONS.map((service) => (
              <label key={service} className="flex items-center gap-3 rounded-xl border border-ocean-800 bg-ocean-950/50 px-4 py-3 text-sm text-slate-200">
                <input type="checkbox" name="services" value={service} defaultChecked={defaultServices.includes(service)} className={box} />
                {service}
              </label>
            ))}
          </div>
          <ErrorText id="services-error" message={errors.services} />
        </fieldset>

        <fieldset className="mt-6" {...field("experience")}>
          <legend className={label}>Level of freediving experience</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {EXPERIENCE_OPTIONS.map((level) => (
              <label key={level} className="flex items-center gap-3 rounded-xl border border-ocean-800 bg-ocean-950/50 px-4 py-3 text-sm text-slate-200">
                <input type="radio" name="experience" value={level} required className={box} />
                {level}
              </label>
            ))}
          </div>
          <ErrorText id="experience-error" message={errors.experience} />
        </fieldset>
      </fieldset>

      <fieldset className={card}>
        <legend className={`${legend} float-left w-full`}>
          Gear rental <span className="normal-case tracking-normal text-slate-400">(optional)</span>
        </legend>
        <div className="clear-both grid gap-3 pt-4 sm:grid-cols-3">
          {[
            ["plasticFins", "Plastic fins"],
            ["bladeFins", "Fiberglass / carbon fiber fins"],
            ["maskSnorkel", "Mask & snorkel"],
          ].map(([name, text]) => (
            <label key={name} className="flex items-center gap-3 rounded-xl border border-ocean-800 bg-ocean-950/50 px-4 py-3 text-sm text-slate-200">
              <input type="checkbox" name={name} value="yes" className={box} />
              {text}
            </label>
          ))}
        </div>
        <div className="mt-5">
          <label htmlFor="finSizes" className={label}>
            Size/s <span className="font-normal text-slate-400">(shoe size for each person renting fins)</span>
          </label>
          <input id="finSizes" name="finSizes" placeholder="e.g. EU 42, EU 38" className={input} />
        </div>
      </fieldset>

      <fieldset className={card}>
        <legend className={`${legend} float-left w-full`}>Anything else?</legend>
        <div className="clear-both pt-4">
          <label htmlFor="notes" className={label}>
            Additional notes for us <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea id="notes" name="notes" rows={4} placeholder="e.g. health concerns, special requests" className={input} />
        </div>

        <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-slate-300">
          <input type="checkbox" name="consent" value="yes" required className={`${box} mt-0.5`} {...field("consent")} />
          <span>
            I agree to Swake Freedivers Siquijor using these details, including any
            health information I share, only to arrange and run my booking.
          </span>
        </label>
        <ErrorText id="consent-error" message={errors.consent} />
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-action px-6 py-4 text-base font-semibold text-black transition hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-950 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {pending ? "Sending…" : "Send booking request"}
      </button>
      <p className="text-sm text-slate-400">
        This is a request, not a confirmed booking. We&rsquo;ll confirm availability with you first.
      </p>
    </form>
  );
}
