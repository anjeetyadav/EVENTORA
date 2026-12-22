"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitVendorApplicationAction } from "@/app/vendor/apply/actions";
import { initialAuthFormState } from "@/lib/auth/form-state";

type SelectOption = {
  id: string;
  name: string;
  detail?: string;
};

const fieldClassName =
  "focus-ring mt-2 min-h-11 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)] placeholder:text-[#a3988f]";

export default function VendorApplicationForm({
  categories,
  cities,
}: {
  categories: SelectOption[];
  cities: SelectOption[];
}) {
  const [state, formAction, isPending] = useActionState(
    submitVendorApplicationAction,
    initialAuthFormState,
  );
  const isSuccessful = state.tone === "success";

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 shadow-[0_16px_48px_rgba(61,43,34,0.07)] sm:p-8 lg:p-10">
      <div>
        <p className="text-[9px] font-semibold tracking-[0.17em] text-[var(--terracotta)]">
          VENDOR REGISTRATION
        </p>
        <h2 className="serif mt-2 text-3xl text-[var(--ink)]">
          Tell us about your business.
        </h2>
        <p className="mt-3 text-xs leading-6 text-[var(--muted)]">
          Applications are reviewed before businesses can publish listings.
        </p>
      </div>

      {state.message ? (
        <div
          aria-live={state.tone === "error" ? "assertive" : "polite"}
          className={`mt-6 rounded-xl border px-4 py-3 text-sm leading-6 ${
            state.tone === "error"
              ? "border-[#e4c4b8] bg-[#fff1ec] text-[#8b3e2d]"
              : state.tone === "success"
                ? "border-[#c9d8c6] bg-[#eff5ed] text-[#405d3e]"
                : "border-[#e1cfc1] bg-[#f7f0e9] text-[#6f503e]"
          }`}
          role={state.tone === "error" ? "alert" : "status"}
        >
          <p>{state.message}</p>
          {isSuccessful ? (
            <Link
              className="focus-ring mt-2 inline-flex rounded-sm font-semibold underline underline-offset-2"
              href="/account"
            >
              View your account
            </Link>
          ) : null}
        </div>
      ) : null}

      <form action={formAction} className="mt-7 grid gap-5 sm:grid-cols-2">
        <label
          className="block text-xs font-medium text-[var(--ink)] sm:col-span-2"
          htmlFor="businessName"
        >
          Business name
          <input
            autoComplete="organization"
            className={fieldClassName}
            id="businessName"
            maxLength={120}
            minLength={2}
            name="businessName"
            placeholder="Your registered or trading name"
            required
          />
        </label>

        <label
          className="block text-xs font-medium text-[var(--ink)] sm:col-span-2"
          htmlFor="categoryId"
        >
          Business category
          <select
            className={fieldClassName}
            defaultValue=""
            id="categoryId"
            name="categoryId"
            required
          >
            <option disabled value="">
              Choose a category
            </option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label
          className="block text-xs font-medium text-[var(--ink)] sm:col-span-2"
          htmlFor="description"
        >
          Business description
          <textarea
            className={`${fieldClassName} min-h-32 py-3`}
            id="description"
            maxLength={2000}
            minLength={20}
            name="description"
            placeholder="Describe the services your business provides."
            required
            rows={5}
          />
          <span className="mt-1 block text-[10px] font-normal text-[var(--muted)]">
            20 to 2,000 characters
          </span>
        </label>

        <label
          className="block text-xs font-medium text-[var(--ink)]"
          htmlFor="contactEmail"
        >
          Business contact email
          <input
            autoComplete="email"
            className={fieldClassName}
            id="contactEmail"
            maxLength={254}
            name="contactEmail"
            placeholder="business@example.com"
            required
            type="email"
          />
        </label>

        <label
          className="block text-xs font-medium text-[var(--ink)]"
          htmlFor="contactPhone"
        >
          Business contact phone
          <input
            autoComplete="tel"
            className={fieldClassName}
            id="contactPhone"
            inputMode="tel"
            maxLength={18}
            name="contactPhone"
            placeholder="9876543210 or +919876543210"
            required
            type="tel"
          />
          <span className="mt-1 block text-[10px] font-normal text-[var(--muted)]">
            Indian phone number, optionally with +91
          </span>
        </label>

        <label
          className="block text-xs font-medium text-[var(--ink)]"
          htmlFor="cityId"
        >
          City
          <select
            className={fieldClassName}
            defaultValue=""
            id="cityId"
            name="cityId"
            required
          >
            <option disabled value="">
              Choose a city
            </option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
                {city.detail ? `, ${city.detail}` : ""}
              </option>
            ))}
          </select>
        </label>

        <label
          className="block text-xs font-medium text-[var(--ink)]"
          htmlFor="locality"
        >
          Locality
          <input
            autoComplete="address-level3"
            className={fieldClassName}
            id="locality"
            maxLength={120}
            minLength={2}
            name="locality"
            placeholder="Neighbourhood or area"
            required
          />
        </label>

        <label
          className="block text-xs font-medium text-[var(--ink)] sm:col-span-2"
          htmlFor="address"
        >
          Full business address
          <textarea
            autoComplete="street-address"
            className={`${fieldClassName} min-h-24 py-3`}
            id="address"
            maxLength={500}
            minLength={10}
            name="address"
            placeholder="Building, street and any helpful directions"
            required
            rows={3}
          />
        </label>

        <p className="text-[10px] leading-5 text-[var(--muted)] sm:col-span-2">
          Your contact details and full address are private and are not shown
          publicly.
        </p>

        <button
          className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--terracotta)] px-6 text-sm font-medium text-white transition-colors hover:bg-[#843c2b] disabled:cursor-not-allowed disabled:opacity-65 sm:col-span-2 sm:justify-self-start"
          disabled={isPending || isSuccessful}
          type="submit"
        >
          {isPending ? "Submitting application..." : "Submit application"}
        </button>
      </form>
    </div>
  );
}
