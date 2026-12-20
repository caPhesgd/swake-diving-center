"use client";

import Image from "next/image";
import { useState } from "react";
import { DOWNPAYMENT_PERCENT, formatPeso, payment } from "@/lib/payment";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value.replace(/\s/g, ""));
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard unavailable: the number is visible to copy by hand */
        }
      }}
      className="rounded-full border border-ocean/50 px-3 py-1 text-sm font-semibold text-ocean-light transition hover:bg-ocean-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light"
      aria-label={`Copy ${label}`}
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export function PaymentDetails({ total, bookingRef }: { total: number; bookingRef?: string }) {
  return (
    <div className="grid gap-6 sm:grid-cols-[13rem_1fr] sm:items-start">
      <figure className="mx-auto w-52 overflow-hidden rounded-2xl bg-white p-2 sm:mx-0 sm:w-full">
        <Image
          src={payment.qr.src}
          alt={payment.qr.alt}
          width={672}
          height={680}
          className="h-auto w-full"
          sizes="208px"
        />
        <figcaption className="px-1 pb-1 pt-2 text-center text-sm font-medium text-slate-700">
          Scan with GCash, Maya, or any bank app (InstaPay)
        </figcaption>
      </figure>

      <div className="space-y-4 text-base leading-7 text-slate-300">
        <p>
          🌊 To secure your reservation, kindly send a{" "}
          <strong className="text-white">{DOWNPAYMENT_PERCENT}% non-refundable downpayment</strong>
          {total ? (
            <>
              {" "}of <strong className="text-white">{formatPeso(total)}</strong>
            </>
          ) : null}{" "}
          to:
        </p>

        <dl className="space-y-3">
          <div className="rounded-xl border border-ocean-800 bg-ocean-950/50 px-4 py-3">
            <dt className="text-sm font-semibold uppercase tracking-[0.15em] text-ocean">
              {payment.seabank.bank}
            </dt>
            <dd className="mt-1 flex flex-wrap items-center justify-between gap-2 text-white">
              <span>
                {payment.seabank.accountName} ·{" "}
                <span className="font-mono">{payment.seabank.accountNumber}</span>
              </span>
              <CopyButton value={payment.seabank.accountNumber} label="SeaBank account number" />
            </dd>
          </div>
          <div className="rounded-xl border border-ocean-800 bg-ocean-950/50 px-4 py-3">
            <dt className="text-sm font-semibold uppercase tracking-[0.15em] text-ocean">GCash</dt>
            <dd className="mt-1 flex flex-wrap items-center justify-between gap-2 text-white">
              <span>
                {payment.gcash.accountName} ·{" "}
                <span className="font-mono">{payment.gcash.number}</span>
              </span>
              <CopyButton value={payment.gcash.number} label="GCash number" />
            </dd>
          </div>
        </dl>

        {bookingRef ? (
          <div className="rounded-xl border border-ocean-800 bg-ocean-950/50 px-4 py-3">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-ocean">
              Add to transfer note
            </p>
            <p className="mt-1 flex flex-wrap items-center justify-between gap-2 text-white">
              <span className="font-mono">{bookingRef}</span>
              <CopyButton value={bookingRef} label="booking reference" />
            </p>
          </div>
        ) : null}

        <p>
          💰 Kindly send us the receipt or a screenshot of your payment. The downpayment is
          non-refundable upon cancellation but can be applied to a new booking of your choice.
        </p>
      </div>
    </div>
  );
}
