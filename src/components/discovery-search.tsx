"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  experiencePages,
  getDiscoveryPath,
  occasionPages,
  tripPages,
} from "@/data/customer-discovery";
import {
  marketplaceCollections,
  photoTopicSlugs,
  tripTopicSlugs,
} from "@/data/marketplace";

const searchEntries = [
  ...occasionPages.flatMap((page) => [
    {
      label: page.title,
      context: "Occasion",
      href: getDiscoveryPath(page.domain, page.slug),
    },
    ...page.ideas.map((idea) => ({
      label: idea.title,
      context: page.title,
      href: idea.destination
        ? getDiscoveryPath(idea.destination.domain, idea.destination.slug)
        : getDiscoveryPath(page.domain, page.slug),
    })),
  ]),
  ...experiencePages.flatMap((page) => [
    {
      label: page.title,
      context: "Experience",
      href: getDiscoveryPath(page.domain, page.slug),
    },
    ...page.ideas.map((idea) => ({
      label: idea.title,
      context: page.title,
      href: getDiscoveryPath(page.domain, page.slug),
    })),
  ]),
  ...tripPages.flatMap((page) => [
    {
      label: page.title,
      context: "Trip",
      href: getDiscoveryPath(page.domain, page.slug),
    },
    ...page.ideas.map((idea) => ({
      label: idea.title,
      context: page.title,
      href: getDiscoveryPath(page.domain, page.slug),
    })),
  ]),
  ...photoTopicSlugs.map(({ label, slug }) => ({
    label,
    context: "Photography & Videography",
    href: `/photography/${slug}`,
  })),
  ...tripTopicSlugs.map(({ label, slug }) => ({
    label,
    context: "Trips & Adventures",
    href: `/trips/${slug}`,
  })),
  ...marketplaceCollections
    .filter((collection) => collection.domain === "service")
    .map((collection) => ({
      label: collection.title,
      context: "Vendor Service",
      href: `/categories/${collection.slug}`,
    })),
  ...marketplaceCollections
    .filter((collection) => collection.domain !== "service")
    .flatMap((collection) =>
      collection.listings.map((listing) => ({
        label: listing.name,
        context: `${collection.title} demo listing`,
        href: listing.href,
      })),
    ),
];

export default function DiscoverySearch() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedQuery(query.trim());
  }

  const results =
    submittedQuery === null || submittedQuery.length === 0
      ? []
      : searchEntries
          .filter(({ label, context }) =>
            `${label} ${context}`
              .toLocaleLowerCase()
              .includes(submittedQuery.toLocaleLowerCase()),
          )
          .filter(
            (entry, index, entries) =>
              entries.findIndex(
                (candidate) =>
                  candidate.label === entry.label &&
                  candidate.href === entry.href,
              ) === index,
          )
          .slice(0, 5);

  return (
    <div className="relative z-10 mt-8 max-w-[650px]">
      <form
        aria-label="Search MOMENTA discovery"
        className="grid gap-3 rounded-[22px] border border-[#eee5dc] bg-white p-3 shadow-[0_20px_65px_rgba(54,39,32,0.12)] sm:grid-cols-[minmax(0,1fr)_180px_auto] sm:items-end sm:p-4"
        onSubmit={handleSubmit}
        role="search"
      >
        <label className="min-w-0">
          <span className="block text-[10px] font-semibold tracking-[0.12em] text-[#77685e]">
            WHAT ARE YOU LOOKING FOR?
          </span>
          <input
            autoComplete="off"
            className="focus-ring mt-2 min-h-10 w-full rounded-sm bg-transparent text-sm text-[var(--ink)] placeholder:text-[#a39a92]"
            onChange={(event) => {
              setQuery(event.target.value);
              setSubmittedQuery(null);
            }}
            placeholder="Try “wedding photography”"
            type="search"
            value={query}
          />
        </label>
        <label className="border-t border-[var(--line)] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <span className="block text-[10px] font-semibold tracking-[0.12em] text-[#77685e]">
            START IN
          </span>
          <span className="mt-2 flex min-h-10 items-center gap-2 text-sm text-[var(--ink)]">
            <svg
              aria-hidden="true"
              className="size-4 text-[var(--terracotta)]"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
            >
              <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
              <circle cx="12" cy="10" r="2.2" />
            </svg>
            <select
              aria-label="Location"
              className="focus-ring min-w-0 flex-1 bg-transparent text-sm"
              defaultValue="bengaluru"
              name="city"
            >
              <option value="bengaluru">Bengaluru</option>
              <option disabled value="other">
                More cities coming soon
              </option>
            </select>
          </span>
        </label>
        <button
          className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--terracotta)] px-6 text-sm font-medium text-white transition-colors hover:bg-[#843c2b] sm:min-h-11"
          type="submit"
        >
          <svg
            aria-hidden="true"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          Explore
        </button>
      </form>

      <p className="mt-3 text-[11px] leading-5 text-[#786d65]">
        Preview the discovery paths. Live listings and availability are not
        connected yet.
      </p>

      {submittedQuery !== null ? (
        <div
          aria-live="polite"
          className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-[var(--line)] bg-white p-4 shadow-[0_14px_40px_rgba(54,39,32,0.12)]"
          role="status"
        >
          {submittedQuery.length === 0 ? (
            <p className="text-sm text-[var(--muted)]">
              Enter an occasion, experience, photography specialty or trip idea.
            </p>
          ) : results.length > 0 ? (
            <>
              <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)]">
                DISCOVERY PATHS
              </p>
              <ul className="divide-y divide-[var(--line)]">
                {results.map((result) => (
                  <li key={`${result.context}-${result.label}`}>
                    <Link
                      className="focus-ring flex min-h-11 items-center justify-between gap-4 rounded-sm py-2 text-sm text-[var(--ink)] hover:text-[var(--terracotta)]"
                      href={result.href}
                    >
                      <span>{result.label}</span>
                      <span className="text-right text-[10px] text-[var(--muted)]">
                        {result.context}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-[var(--muted)]">
              No matching preview yet. Try a celebration, experience, photo
              specialty or trip.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
