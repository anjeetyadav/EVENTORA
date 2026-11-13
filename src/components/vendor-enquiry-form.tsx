"use client";

import { useState } from "react";

type FormMessage = {
  kind: "success" | "error";
  text: string;
};

const fieldClassName =
  "focus-ring mt-2 min-h-11 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)] placeholder:text-[#a3988f]";

function isValidIndianPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  const nationalNumber =
    digits.length === 10
      ? digits
      : digits.startsWith("91") && digits.length === 12
        ? digits.slice(2)
        : digits.startsWith("0") && digits.length === 11
          ? digits.slice(1)
          : "";

  return /^[6-9]\d{9}$/.test(nationalNumber);
}

export default function VendorEnquiryForm({
  vendorName,
}: {
  vendorName: string;
}) {
  const [message, setMessage] = useState<FormMessage | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const customerName = String(formData.get("customerName") ?? "").trim();
    const phone = String(formData.get("phone") ?? "");
    const eventDate = String(formData.get("eventDate") ?? "");

    if (customerName.length < 2) {
      setMessage({
        kind: "error",
        text: "Please enter your name using at least two characters.",
      });
      form.querySelector<HTMLInputElement>('[name="customerName"]')?.focus();
      return;
    }

    if (!isValidIndianPhone(phone)) {
      setMessage({
        kind: "error",
        text: "Enter a valid 10-digit Indian phone number, optionally with a country code.",
      });
      form.querySelector<HTMLInputElement>('[name="phone"]')?.focus();
      return;
    }

    const chosenDate = new Date(`${eventDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (chosenDate < today) {
      setMessage({
        kind: "error",
        text: "Choose today or a future date for your event.",
      });
      form.querySelector<HTMLInputElement>('[name="eventDate"]')?.focus();
      return;
    }

    form.reset();
    setMessage({
      kind: "success",
      text: `Demo request for ${vendorName} submitted. It was not sent or stored.`,
    });
  }

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[9px] font-semibold tracking-[0.17em] text-[var(--terracotta)]">
            REQUEST A QUOTE
          </p>
          <h2
            className="serif mt-2 text-3xl text-[var(--ink)]"
            id="request-quote-title"
          >
            Tell us about your event.
          </h2>
        </div>
        <span className="rounded-full border border-[#e1cfc1] px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[#81533f]">
          DEMO FORM
        </span>
      </div>
      <p className="mt-3 text-xs leading-6 text-[var(--muted)]">
        This form is for demonstration only. Your details are validated in this
        browser and are not sent or stored.
      </p>

      {message ? (
        <p
          aria-live={message.kind === "success" ? "polite" : "assertive"}
          className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
            message.kind === "success"
              ? "border-[#c9d8c6] bg-[#eff5ed] text-[#405d3e]"
              : "border-[#e4c4b8] bg-[#fff1ec] text-[#8b3e2d]"
          }`}
          role={message.kind === "success" ? "status" : "alert"}
        >
          {message.text}
        </p>
      ) : null}

      <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
        <label className="text-xs font-medium text-[var(--ink)]">
          Customer name
          <input
            autoComplete="name"
            className={fieldClassName}
            maxLength={100}
            minLength={2}
            name="customerName"
            placeholder="Your name"
            required
          />
        </label>

        <label className="text-xs font-medium text-[var(--ink)]">
          Email address
          <input
            autoComplete="email"
            className={fieldClassName}
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>

        <label className="text-xs font-medium text-[var(--ink)]">
          Phone number
          <input
            autoComplete="tel"
            className={fieldClassName}
            inputMode="tel"
            maxLength={18}
            name="phone"
            placeholder="9876543210 or +919876543210"
            required
            title="Enter a 10-digit Indian number, optionally with +91."
            type="tel"
          />
        </label>

        <label className="text-xs font-medium text-[var(--ink)]">
          Event type
          <select
            className={fieldClassName}
            defaultValue=""
            name="eventType"
            required
          >
            <option disabled value="">
              Choose an event type
            </option>
            <option>Wedding</option>
            <option>Engagement</option>
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Corporate event</option>
            <option>Other celebration</option>
          </select>
        </label>

        <label className="text-xs font-medium text-[var(--ink)]">
          Event date
          <input
            className={fieldClassName}
            name="eventDate"
            required
            type="date"
          />
        </label>

        <label className="text-xs font-medium text-[var(--ink)]">
          Guest count
          <input
            className={fieldClassName}
            max="10000"
            min="1"
            name="guestCount"
            placeholder="e.g. 120"
            required
            type="number"
          />
        </label>

        <label className="text-xs font-medium text-[var(--ink)]">
          Budget (₹)
          <input
            className={fieldClassName}
            min="1"
            name="budget"
            placeholder="Your approximate budget"
            required
            type="number"
          />
        </label>

        <label className="text-xs font-medium text-[var(--ink)] sm:col-span-2">
          Additional requirements
          <textarea
            className="focus-ring mt-2 min-h-28 w-full resize-y rounded-lg border border-[var(--line)] bg-white px-3 py-3 text-sm text-[var(--ink)] placeholder:text-[#a3988f]"
            maxLength={1000}
            name="requirements"
            placeholder="Share any details that would help with a demo quote."
          />
        </label>

        <button
          className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--terracotta)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#843c2b] sm:col-span-2 sm:justify-self-start"
          type="submit"
        >
          Submit demo request <span aria-hidden="true" className="ml-2">→</span>
        </button>
      </form>
    </div>
  );
}
