"use client";

import { Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { whatsappLink } from "@/lib/booking";
import {
  type BlockedDays,
  DOWNPAYMENT,
  downpaymentFor,
  defaultServiceOn,
  NOT_JOINING,
  shortDate,
  startedBefore,
  CONTACT_METHODS,
  TRANSPORT_KEYS,
  TRANSPORT_OPTIONS,
  type Transport,
  type ContactMethod,
  EXPERIENCE_OPTIONS,
  type FieldErrors,
  MAX_PARTICIPANTS,
  MAX_RECEIPT_BYTES,
  parseBooking,
  type Service,
  serviceBlockedMessage,
  blockGroupFor,
  type BlockGroup,
  type DailyLimits,
  type SpotsLeft,
  spotsLeftLabel,
  servicesFor,
  firstBookableDate,
} from "@/lib/booking-request";
import { FIN_OPTIONS, FIN_TYPES, INTRO_SERVICE, MASK_OPTIONS, MASK_TYPES, WEIGHT_BELT } from "@/lib/gear";
import { DOWNPAYMENT_PERCENT, formatPeso, POLICY_URL } from "@/lib/payment";
import { type BookingState, submitBooking } from "./actions";
import { PaymentDetails } from "./payment-details";
import { DatePicker } from "./date-picker";
import { shrinkImage } from "./shrink-image";

const input =
  "mt-2 block w-full rounded-xl border border-ocean-800 bg-ocean-950/70 px-4 py-3 text-lg text-white placeholder:text-slate-500 focus:border-ocean-light focus:outline-none focus:ring-2 focus:ring-ocean-light/40 aria-[invalid=true]:border-rose-400";
const label = "block text-base font-semibold text-slate-200";
const optional = "font-normal text-slate-400";
const box =
  "h-5 w-5 shrink-0 rounded border-ocean-800 bg-ocean-950 accent-ocean focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light";
const card = "rounded-3xl border border-ocean-800 bg-ocean-900 p-6 sm:p-8";
const legend = "text-base font-semibold uppercase tracking-[0.2em] text-ocean";
const tile =
  "flex items-center gap-3 rounded-xl border border-ocean-800 bg-ocean-950/50 px-4 py-3 text-base text-slate-200";

// upgrade: an Intro participant asked to see the full gear options.
type Row = { id: number; name: string; experience: string; service: string; upgrade?: boolean };

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-base text-rose-300">
      {message}
    </p>
  );
}

export function BookingForm({
  defaultService,
  defaultNotes = "",
  blockedDays = {},
  spotsLeft = {},
  limits = {},
}: {
  defaultService: string;
  defaultNotes?: string;
  blockedDays?: BlockedDays;
  spotsLeft?: SpotsLeft;
  limits?: DailyLimits;
}) {
  const [state, setState] = useState<BookingState>({ status: "idle" });
  const [submitting, setSubmitting] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [rows, setRows] = useState<Row[]>([{ id: 1, name: "", experience: "", service: defaultService }]);
  const [dates, setDates] = useState<string[]>([]); // chosen in the calendar, for per-service availability
  // Services changed on a particular date: date → row id → service.
  const [overrides, setOverrides] = useState<Record<string, Record<number, string>>>({});
  const [contactMethod, setContactMethod] = useState<ContactMethod>("WhatsApp");
  const [transport, setTransport] = useState<Transport>("none");
  const nextId = useRef(2);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => setStartedAt(Date.now()), []);

  // After "Add participant", put the cursor in the new person's name field.
  const focusNew = useRef(false);
  useEffect(() => {
    if (!focusNew.current) return;
    focusNew.current = false;
    document.getElementById(`p${rows.length - 1}_name`)?.focus();
  }, [rows.length]);

  const errors: FieldErrors = state.status === "invalid" ? state.errors : {};
  const busy = submitting || preparing;

  const clearError = (name: string) =>
    setState((s) => {
      if (s.status !== "invalid" || !s.errors[name]) return s;
      const { [name]: _removed, ...rest } = s.errors;
      return Object.keys(rest).length ? { status: "invalid", errors: rest } : { status: "idle" };
    });

  // Everyone's service on each chosen date: their main service (from their
  // card), unless changed for that date. Intro guests default to a Fundive
  // on dates after their Intro.
  const plan = dates.map((date) => ({ date, services: {} as Record<number, string> }));
  rows.forEach((r) => {
    let introBefore = false;
    for (const d of plan) {
      const v = overrides[d.date]?.[r.id] ?? defaultServiceOn(r.service, introBefore);
      d.services[r.id] = v;
      if (v === INTRO_SERVICE) introBefore = true;
    }
  });
  const planDays = plan.map((d) => ({ date: d.date, services: rows.map((r) => d.services[r.id] ?? "") }));
  const servicesOf = (r: Row) =>
    plan.length ? plan.map((d) => d.services[r.id]).filter((v) => v && v !== NOT_JOINING) : r.service ? [r.service] : [];
  const total = plan.length
    ? plan.reduce((sum, d) => sum + downpaymentFor(rows.map((r) => ({ service: d.services[r.id] ?? "" }))), 0)
    : downpaymentFor(rows.map((r) => ({ service: r.service })));
  const personName = (r: Row) => r.name.trim() || `Participant ${rows.indexOf(r) + 1}`;
  const setService = (date: string, id: number, service: string) =>
    setOverrides((o) => ({ ...o, [date]: { ...o[date], [id]: service } }));
  // The first chosen date a service is blocked on, if any.
  const blockedReason = (service: string) =>
    dates.length === 1 ? serviceBlockedMessage(service, dates[0], blockedDays) : null;
  const hasCourse = rows.some((r) => r.service.startsWith("Molchanovs"));
  // Spots left on a date for the services chosen on the participant cards
  // (the tightest one when they differ), shown under each calendar date.
  const chosenGroups = [...new Set(rows.map((r) => blockGroupFor(r.service)).filter((g): g is BlockGroup => !!g))];
  const spotsFor = (date: string) =>
    Math.min(
      ...chosenGroups.map((g) => (blockedDays[date]?.includes(g) ? 0 : spotsLeft[date]?.[g] ?? limits[g] ?? 99)),
    );

  useEffect(() => {
    if (state.status === "invalid") {
      const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      const target = first?.matches("fieldset")
        ? first.querySelector<HTMLElement>('input:not([type="hidden"]), select, button[tabindex="0"]')
        : first;
      target?.focus();
    } else if (state.status === "sent" || state.status === "error") {
      resultRef.current?.focus();
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [state]);

  const updateRow = (id: number, patch: Partial<Row>) =>
    setRows((rs) =>
      rs.map((r) => {
        if (r.id !== id) return r;
        const next = { ...r, ...patch };
        if (next.service && !servicesFor(next.experience).includes(next.service as Service)) {
          next.service = "";
        }
        return next;
      })
    );

  const addRow = () => {
    focusNew.current = true;
    setRows((rs) => {
      if (rs.length >= MAX_PARTICIPANTS) return rs;
      const nextCount = rs.length + 1;
      if (nextCount > 1 && transport === "motorbike") {
        setTransport("none");
      }
      return [
        ...rs,
        { id: nextId.current++, name: "", experience: "", service: rs[rs.length - 1]?.service ?? "" },
      ];
    });
  };

  const removeRow = (id: number) => setRows((rs) => rs.filter((r) => r.id !== id));

  if (state.status === "sent") {
    const owesPayment = state.downpayment > 0 && !state.receiptSent;
    return (
      <div ref={resultRef} tabIndex={-1} className="space-y-6 focus:outline-none" role="status">
        <div className={card}>
          <h2 className="text-2xl font-bold text-white">
            Thank you{state.name ? `, ${state.name}` : ""}!
          </h2>
          <p className="mt-3 text-lg leading-7 text-slate-300">
            We received your booking request. We&rsquo;ll check availability and sea conditions
            and get back to you to confirm.
          </p>
          {state.ref ? (
            <p className="mt-4 text-lg text-slate-300">
              Your booking reference:{" "}
              <strong className="font-mono text-xl tracking-wider text-white">{state.ref}</strong>
              <span className="block text-base text-slate-400">
                Mention it when you message us or pay the downpayment.
              </span>
            </p>
          ) : null}
          {state.receiptSent ? (
            <p className="mt-3 text-lg text-slate-300">
              We also received your downpayment receipt ({formatPeso(state.downpayment)}).
            </p>
          ) : null}
        </div>

        {state.chat ? <StartChat {...state.chat} /> : null}

        {owesPayment ? (
          <div className={card}>
            <h3 className={legend}>Downpayment: {formatPeso(state.downpayment)}</h3>
            <div className="mt-4">
              <PaymentDetails total={state.downpayment} bookingRef={state.ref} />
            </div>
            <p className="mt-4 text-base text-slate-400">
              Already paid or paying later? Send the receipt by replying to our confirmation
              email or on{" "}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ocean-light underline underline-offset-4"
              >
                WhatsApp
              </a>
              .
            </p>
          </div>
        ) : null}
      </div>
    );
  }

  const field = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      ref={formRef}
      noValidate
      onChange={(e) => {
        const name = (e.target as HTMLInputElement).name;
        if (name) clearError(name);
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const data = new FormData(e.currentTarget);

        const file = data.get("receipt");
        if (file instanceof File && file.size > 0) {
          setPreparing(true);
          const small = await shrinkImage(file);
          setPreparing(false);
          if (small.size > MAX_RECEIPT_BYTES) {
            setState({
              status: "invalid",
              errors: { receipt: "Please choose a receipt file under 4 MB." },
            });
            return;
          }
          data.set("receipt", small, small.name);
        } else {
          data.delete("receipt");
        }

        const { errors: found } = await parseBooking(data, blockedDays, spotsLeft, limits);
        if (Object.keys(found).length > 0) {
          setState({ status: "invalid", errors: found });
          return;
        }

        setSubmitting(true);
        try {
          setState(await submitBooking({ status: "idle" }, data));
        } catch {
          setState({ status: "error" });
        } finally {
          setSubmitting(false);
        }
      }}
      className="w-full space-y-6"
    >
      {state.status === "error" ? (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border border-rose-400/50 bg-rose-500/10 p-4 text-base text-slate-200 focus:outline-none"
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
        <p role="alert" className="text-base font-semibold text-rose-300">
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
      <input type="hidden" name="participantCount" value={rows.length} />

      {/* Contact person */}
      <fieldset className={card}>
        <legend className={`${legend} float-left w-full`}>Contact person</legend>
        <div className="clear-both grid gap-5 pt-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="contactName" className={label}>Name</label>
            <input id="contactName" name="contactName" autoComplete="name" required className={input} {...field("contactName")} />
            <ErrorText id="contactName-error" message={errors.contactName} />
          </div>
          <fieldset className="sm:col-span-2">
            <legend className={label}>How should we contact you?</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {CONTACT_METHODS.map((m) => (
                <label key={m} className={tile}>
                  <input
                    type="radio"
                    name="contactMethod"
                    value={m}
                    checked={contactMethod === m}
                    onChange={() => setContactMethod(m)}
                    className={box}
                  />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>
          {contactMethod !== "Instagram" ? (
            <p className="text-base leading-7 text-slate-400 sm:col-span-2">
              We can only reply on {contactMethod} once you&rsquo;ve messaged us, so after you send this form
              we&rsquo;ll ask you to send us a quick message there.
            </p>
          ) : null}
          {contactMethod !== "WhatsApp" ? (
            <div className="sm:col-span-2">
              <label htmlFor="contactHandle" className={label}>
                {contactMethod === "Instagram" ? "Instagram username" : "Facebook name or profile link"}
              </label>
              <input
                id="contactHandle"
                name="contactHandle"
                autoComplete="off"
                required
                placeholder={contactMethod === "Instagram" ? "@yourname" : "e.g. facebook.com/yourname"}
                className={input}
                {...field("contactHandle")}
              />
              <ErrorText id="contactHandle-error" message={errors.contactHandle} />
            </div>
          ) : null}
          <div>
            <label htmlFor="phone" className={label}>Contact number</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder={contactMethod === "WhatsApp" ? "Your WhatsApp number" : "For the day of your session"} className={input} {...field("phone")} />
            <ErrorText id="phone-error" message={errors.phone} />
          </div>
          <div>
            <label htmlFor="email" className={label}>Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required className={input} {...field("email")} />
            <ErrorText id="email-error" message={errors.email} />
          </div>
        </div>
      </fieldset>

      {/* Participants */}
      <section aria-labelledby="participants-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <h2 id="participants-heading" className={legend}>
            Participants ({rows.length})
          </h2>
          <p className="text-sm text-slate-400">First-timers can book the Intro or Molchanovs Wave 1.</p>
        </div>
        <ErrorText id="participants-error" message={errors.participants} />

        {rows.map((row, i) => {
          const p = `p${i}_`;
          const options = servicesFor(row.experience);
          const dp = row.service ? DOWNPAYMENT[row.service as Service] : undefined;
          // Intro includes mask, snorkel & plastic fins: just ask the size, unless they want upgrades.
          const mine = servicesOf(row);
          const intro = mine.length > 0 && mine.every((v) => v === INTRO_SERVICE);
          const someIntro = mine.includes(INTRO_SERVICE);
          const showGear = !intro || row.upgrade;
          return (
            <fieldset key={row.id} className={card}>
              <legend className="sr-only">Participant {i + 1}</legend>
              <div className="flex items-center justify-between gap-3">
                <p aria-hidden="true" className="whitespace-nowrap text-lg font-semibold text-white">
                  Participant {i + 1}
                </p>
                <div className="flex items-center gap-3">
                  {dp !== undefined ? (
                    <span className="whitespace-nowrap rounded-full bg-ocean-950/60 px-3 py-1 text-sm font-semibold text-ocean-light">
                      {dp ? `DP ${formatPeso(dp)}` : "No DP"}
                    </span>
                  ) : null}
                  {rows.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => removeRow(row.id)}
                      className="flex items-center gap-1 rounded-full px-2 py-1 text-sm font-semibold text-slate-400 transition hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light"
                      aria-label={`Remove participant ${i + 1}`}
                    >
                      <Trash2 aria-hidden="true" className="h-4 w-4" /> Remove
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${p}name`} className={label}>Name</label>
                  <input
                    id={`${p}name`}
                    name={`${p}name`}
                    value={row.name}
                    onChange={(e) => updateRow(row.id, { name: e.target.value })}
                    required
                    className={input}
                    {...field(`${p}name`)}
                  />
                  <ErrorText id={`${p}name-error`} message={errors[`${p}name`]} />
                </div>

                <div>
                  <label htmlFor={`${p}service`} className={label}>Service</label>
                  <select
                    id={`${p}service`}
                    name={`${p}service`}
                    value={row.service}
                    onChange={(e) => updateRow(row.id, { service: e.target.value })}
                    required
                    className={input}
                    {...field(`${p}service`)}
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {options.map((s) => (
                      <option key={s} value={s}>
                        {s}
                        {blockedReason(s) ? " (not available that day)" : dates.length === 1 ? spotsLeftLabel(s, dates[0], spotsLeft) : ""}
                      </option>
                    ))}
                  </select>
                  <ErrorText
                    id={`${p}service-error`}
                    message={errors[`${p}service`] ?? (row.service ? blockedReason(row.service) ?? undefined : undefined)}
                  />
                </div>
              </div>

              <fieldset className="mt-5" {...field(`${p}experience`)}>
                <legend className={label}>Level of freediving experience</legend>
                <div className="mt-3 flex flex-wrap gap-3">
                  {EXPERIENCE_OPTIONS.map((level) => (
                    <label key={level} className={tile}>
                      <input
                        type="radio"
                        name={`${p}experience`}
                        value={level}
                        checked={row.experience === level}
                        onChange={() => updateRow(row.id, { experience: level })}
                        required
                        className={box}
                      />
                      {level}
                    </label>
                  ))}
                </div>
                <ErrorText id={`${p}experience-error`} message={errors[`${p}experience`]} />
              </fieldset>

              <fieldset className="mt-5">
                <legend className={label}>
                  {intro ? "Gear" : <>Gear rental <span className={optional}>(optional)</span></>}
                </legend>
                {someIntro ? (
                  <p className="mt-2 rounded-xl border border-ocean/40 bg-ocean/10 px-4 py-2 text-sm text-ocean-light">
                    Mask, snorkel &amp; plastic fins are included in the Intro{intro ? "" : " (on the Intro day)"}. Just tell us your size below.
                  </p>
                ) : null}
                {showGear ? (
                  <>
                    <p className="mt-2 text-sm text-slate-400">Rates are per day, paid at the shop.</p>

                    <p className="mt-4 text-base font-medium text-slate-300">Fins</p>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {(["", ...FIN_TYPES] as const).map((key) => (
                        <label key={key || "none"} className={tile}>
                          <input type="radio" name={`${p}fins`} value={key} defaultChecked={key === ""} className={box} />
                          <span>
                            {key ? FIN_OPTIONS[key].label : "No fins"}
                            {key ? <span className={optional}> · {formatPeso(FIN_OPTIONS[key].price)}</span> : null}
                          </span>
                        </label>
                      ))}
                    </div>

                    <p className="mt-4 text-base font-medium text-slate-300">Mask &amp; snorkel</p>
                    <div className="mt-2 grid gap-3 sm:grid-cols-3">
                      {(["", ...MASK_TYPES] as const).map((key) => (
                        <label key={key || "none"} className={tile}>
                          <input type="radio" name={`${p}mask`} value={key} defaultChecked={key === ""} className={box} />
                          <span>
                            {key ? (key === "graded" ? "Graded (prescription)" : "Standard") : "No mask"}
                            {key ? <span className={optional}> · {formatPeso(MASK_OPTIONS[key].price)}</span> : null}
                          </span>
                        </label>
                      ))}
                    </div>

                    <label className={`${tile} mt-4 sm:max-w-sm`}>
                      <input type="checkbox" name={`${p}weightBelt`} value="yes" className={box} />
                      <span>
                        {WEIGHT_BELT.label}
                        <span className={optional}> · {formatPeso(WEIGHT_BELT.price)}</span>
                      </span>
                    </label>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => updateRow(row.id, { upgrade: true })}
                    className="mt-3 text-left text-sm font-semibold text-ocean-light underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light"
                  >
                    Upgrade gear (graded mask, better fins, weight belt)
                  </button>
                )}

                <label htmlFor={`${p}finSize`} className={`${label} mt-4`}>
                  Fin foot-pocket size {intro ? null : <span className={optional}>(if renting fins)</span>}
                </label>
                <p id={`${p}finSize-hint`} className="mt-1 text-sm text-slate-400">
                  Not sure? Enter your shoe size instead (e.g. EU 42 or US 9) and we’ll match the fins.
                </p>
                <input
                  id={`${p}finSize`}
                  name={`${p}finSize`}
                  aria-describedby={`${p}finSize-hint`}
                  placeholder="Foot-pocket or shoe size, e.g. EU 42"
                  className={`${input} sm:max-w-sm`}
                />
              </fieldset>
            </fieldset>
          );
        })}

        {rows.length < MAX_PARTICIPANTS ? (
          <button
            type="button"
            onClick={addRow}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-ocean/50 px-4 py-4 text-base font-semibold text-ocean-light transition hover:border-ocean hover:bg-ocean-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light"
          >
            <Plus aria-hidden="true" className="h-4 w-4" /> Add participant
          </button>
        ) : null}
      </section>

      {/* Dates: calendar, and the chosen dates with everyone's service */}
      <fieldset className={card}>
        <legend className={`${legend} float-left w-full`}>{dates.length > 1 ? `Dates (${dates.length})` : "Date"}</legend>
        <div className="clear-both grid gap-6 pt-4 lg:grid-cols-2">
          <div>
            <p className={label} aria-hidden>
              Preferred date(s) <span className="font-normal text-slate-400">· tap each day you&rsquo;re diving</span>
            </p>
            <DatePicker
              id="date"
              name="date"
              min={firstBookableDate()}
              blocked={blockedDays}
              invalid={!!errors.date}
              describedBy={errors.date ? "date-error" : undefined}
              onChange={(d) => {
                clearError("date");
                setDates(d);
              }}
              spotsFor={chosenGroups.length ? spotsFor : undefined}
              people={rows.length}
            />
            <ErrorText id="date-error" message={errors.date} />
            <p className="mt-2 text-sm text-slate-400">
              Book by 11 PM the night before. For today or tomorrow morning,{" "}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ocean-light underline underline-offset-4"
              >
                WhatsApp us
              </a>
              .
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <p className={label}>Your dates</p>
              {!dates.length ? (
                <p className="mt-2 text-base text-slate-400">
                  Tap a date in the calendar. For more than one day, tap each date, then choose what everyone
                  does each day.
                </p>
              ) : (
                <ul className="mt-2 space-y-3">
                  {plan.map((d, j) => (
                    <li key={d.date} className="rounded-2xl border border-ocean-800 bg-ocean-950/50 p-4">
                      <p className="text-base font-semibold text-white">{shortDate(d.date)}</p>
                      {dates.length === 1 ? (
                        // One date: services come from the participant cards.
                        <p className="mt-1 text-sm text-slate-400">
                          {rows.some((r) => r.service)
                            ? rows.filter((r) => r.service).map((r) => `${personName(r)}: ${r.service}`).join(" · ")
                            : "Choose each participant’s service above."}
                        </p>
                      ) : (
                        <div className="mt-2 space-y-2">
                          {rows.map((r, i) => {
                            const key = `d${j}_p${i}_service`;
                            const value = d.services[r.id] ?? "";
                            const allowed = servicesFor(r.experience, startedBefore(planDays, j, i));
                            const options =
                              value && value !== NOT_JOINING && !allowed.includes(value as Service)
                                ? [...allowed, value as Service]
                                : allowed;
                            const note =
                              errors[key] ??
                              (value && value !== NOT_JOINING && !allowed.includes(value as Service)
                                ? "First-timers start with the Intro or Wave 1 (on this date or an earlier one)."
                                : value && value !== NOT_JOINING
                                  ? serviceBlockedMessage(value, d.date, blockedDays) ?? undefined
                                  : undefined);
                            return (
                              <div key={r.id}>
                                <label htmlFor={key} className="flex items-center gap-3 text-sm text-slate-300">
                                  <span className="w-20 shrink-0 truncate">{personName(r)}</span>
                                  <select
                                    id={key}
                                    name={key}
                                    value={value}
                                    onChange={(e) => {
                                      clearError(key);
                                      setService(d.date, r.id, e.target.value);
                                    }}
                                    className="block w-full rounded-xl border border-ocean-800 bg-ocean-950/70 px-3 py-2 text-base text-white focus:border-ocean-light focus:outline-none focus:ring-2 focus:ring-ocean-light/40 aria-[invalid=true]:border-rose-400"
                                    {...field(key)}
                                    aria-describedby={note ? `${key}-error` : undefined}
                                  >
                                    <option value="" disabled>
                                      Choose
                                    </option>
                                    {options.map((svc) => (
                                      <option key={svc} value={svc}>
                                        {svc.replace(" to Freediving", "").replace(" with Guide", "").replace("Molchanovs ", "")}
                                        {serviceBlockedMessage(svc, d.date, blockedDays) ? " (full)" : spotsLeftLabel(svc, d.date, spotsLeft)}
                                      </option>
                                    ))}
                                    {rows.length > 1 ? <option value={NOT_JOINING}>Not joining</option> : null}
                                  </select>
                                </label>
                                <ErrorText id={`${key}-error`} message={note} />
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <label htmlFor="time" className={label}>
                Preferred time <span className={optional}>(optional)</span>
              </label>
              <input id="time" name="time" placeholder="e.g. 8AM, or flexible" className={input} />
            </div>
          </div>
        </div>
      </fieldset>

      {/* Transportation */}
      <fieldset className={card} {...field("transport")}>
        <legend className={`${legend} float-left w-full`}>Site-to-site transportation</legend>
        <p className="clear-both pt-4 text-base text-slate-300">
          Need a ride? We can pick you up at your accommodation, 30 minutes before the dive.
        </p>
        <div className="mt-4 grid gap-3">
          {TRANSPORT_KEYS.map((key) => {
            const option = TRANSPORT_OPTIONS[key];
            const soloOnly = key === "motorbike" && rows.length > 1;
            return (
              <label key={key} className={`${tile} ${soloOnly ? "opacity-50" : ""}`}>
                <input
                  type="radio"
                  name="transport"
                  value={key}
                  checked={transport === key}
                  onChange={() => setTransport(key)}
                  disabled={soloOnly && transport !== key}
                  className={box}
                />
                <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3">
                  <span>{option.label}</span>
                  {option.price ? (
                    <span className="text-slate-400">around ₱{option.price.toLocaleString("en-PH")}</span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
        {rows.length > 1 ? (
          <p className="mt-2 text-sm text-slate-400">The motorbike is for solo freedivers; groups ride in the cab.</p>
        ) : null}
        <ErrorText id="transport-error" message={errors.transport} />

        {transport !== "none" ? (
          <div className="mt-5">
            <label htmlFor="pickupLocation" className={label}>Pickup location / accommodation</label>
            <input
              id="pickupLocation"
              name="pickupLocation"
              required
              placeholder="e.g. Coco Grove Resort, San Juan"
              className={input}
              {...field("pickupLocation")}
            />
            <ErrorText id="pickupLocation-error" message={errors.pickupLocation} />
            <p className="mt-2 text-sm text-slate-400">
              Price depends on your pickup location. Not included in the downpayment.
            </p>
          </div>
        ) : null}
      </fieldset>

      {/* Downpayment */}
      <section aria-labelledby="dp-heading" className={card}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="dp-heading" className={legend}>
            Downpayment ({DOWNPAYMENT_PERCENT}%)
          </h2>
          <p aria-live="polite" className="text-2xl font-bold text-white">
            {formatPeso(total)}
          </p>
        </div>

        {total > 0 ? (
          <>
            <div className="mt-3 space-y-3 text-base text-slate-400">
              {(plan.length ? plan : [{ date: "", services: Object.fromEntries(rows.map((r) => [r.id, r.service])) }]).map((d) => {
                const lines = rows.filter((r) => d.services[r.id] && d.services[r.id] !== NOT_JOINING);
                if (!lines.length) return null;
                return (
                  <div key={d.date || "none"}>
                    {plan.length > 1 ? <p className="font-semibold text-slate-300">{shortDate(d.date)}</p> : null}
                    <ul className="space-y-1">
                      {lines.map((r) => {
                        const svc = d.services[r.id] as Service;
                        const dp = DOWNPAYMENT[svc];
                        return (
                          <li key={r.id} className="flex justify-between gap-4">
                            <span>{personName(r)}: {svc}</span>
                            <span>{dp ? formatPeso(dp) : "No DP"}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-base text-slate-300">
              You can pay now and attach your receipt, or pay after we confirm availability.
            </p>
            <div className="mt-6">
              <PaymentDetails total={total} />
            </div>
            <div className="mt-6">
              <label htmlFor="receipt" className={label}>
                Attach receipt or screenshot <span className={optional}>(optional · photo or PDF, under 4 MB)</span>
              </label>
              <input
                id="receipt"
                name="receipt"
                type="file"
                accept="image/*,application/pdf"
                className="mt-2 block w-full text-base text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-ocean-800 file:px-4 file:py-2 file:text-base file:font-semibold file:text-white hover:file:bg-ocean-800/70"
                {...field("receipt")}
              />
              <ErrorText id="receipt-error" message={errors.receipt} />
            </div>
          </>
        ) : (
          <p className="mt-3 text-base text-slate-300">
            {hasCourse
              ? "No downpayment needed for certification courses. We’ll send you the rate and schedule."
              : "Choose a service for each participant to see the downpayment."}
          </p>
        )}
      </section>

      {/* Notes & consent */}
      <fieldset className={card}>
        <legend className={`${legend} float-left w-full`}>Anything else?</legend>
        <div className="clear-both pt-4">
          <label htmlFor="notes" className={label}>
            Additional notes for us <span className={optional}>(optional)</span>
          </label>
          <textarea id="notes" name="notes" rows={4} defaultValue={defaultNotes} placeholder="e.g. health concerns, special requests" className={input} />
        </div>

        <label className="mt-6 flex items-start gap-3 text-base leading-7 text-slate-300">
          <input type="checkbox" name="consent" value="yes" required className={`${box} mt-0.5`} {...field("consent")} />
          <span>
            By submitting this form, I agree to Swake Diving Center&rsquo;s terms, conditions and
            policy (
            <a
              href={POLICY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ocean-light underline underline-offset-4"
            >
              view full policy
            </a>
            ), and to Swake using these details, including any health information I share, only
            to arrange and run my booking (
            <a
              href="/privacy"
              target="_blank"
              className="font-semibold text-ocean-light underline underline-offset-4"
            >
              privacy notice
            </a>
            ).
          </span>
        </label>
        <ErrorText id="consent-error" message={errors.consent} />
      </fieldset>

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full bg-action px-6 py-4 text-lg font-semibold text-black shadow-lg shadow-action/25 transition hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-950 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {preparing ? "Preparing receipt…" : submitting ? "Sending…" : "Send booking request"}
      </button>
      <p className="text-base text-slate-400">
        This is a request, not a confirmed booking. We&rsquo;ll confirm availability with you first.
      </p>
    </form>
  );
}

// WhatsApp and Messenger don't let us message someone first, so the guest
// starts the chat. WhatsApp opens with the message typed in; for Messenger the
// button copies it and opens the chat to paste and send.
function StartChat({ method, url, message }: { method: "WhatsApp" | "Messenger"; url: string; message: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      // Clipboard blocked: the message is shown below to copy by hand.
    }
  };
  return (
    <div className={`${card} border-action/60`}>
      <h3 className="text-xl font-bold text-white">One more step: message us on {method}</h3>
      <p className="mt-3 text-lg leading-7 text-slate-300">
        We can only reply on {method} once you&rsquo;ve messaged us.{" "}
        {method === "WhatsApp"
          ? "Tap the button: WhatsApp opens with the message below ready, just press send."
          : "Tap the button (it copies the message below), then paste it in the chat and send."}{" "}
        We&rsquo;ll confirm your booking there.
      </p>
      <p className="mt-4 rounded-2xl bg-ocean-950 p-4 text-base leading-7 text-slate-200">{message}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={copy}
          className="inline-block rounded-full bg-action px-6 py-3 text-lg font-semibold text-black transition hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light"
        >
          Open {method} and send
        </a>
        <button type="button" onClick={copy} className="text-base font-semibold text-ocean-light underline underline-offset-4">
          {copied ? "Message copied ✓" : "Copy message"}
        </button>
      </div>
    </div>
  );
}
