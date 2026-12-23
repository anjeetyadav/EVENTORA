"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import type { MarketplaceListing } from "@/data/marketplace";

const currency = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

const LISTING_CARD_IMAGE_SIZES =
  "(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(50vw - 2.5rem), min(437px, calc(33.333vw - 2.667rem))";

function ListingCard({ listing }: { listing: MarketplaceListing }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(61,43,34,0.1)]">
      <Link
        aria-label={`View demo listing: ${listing.name}`}
        className="focus-ring block"
        href={listing.href}
      >
        <div className="relative aspect-[1.4] overflow-hidden bg-[#e8dfd3]">
          <Image
            alt={listing.imageAlt}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            fill
            loading="lazy"
            sizes={LISTING_CARD_IMAGE_SIZES}
            src={listing.image}
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[var(--ink)]">
            DEMO LISTING
          </span>
        </div>
      </Link>
      <div className="p-4 sm:p-5">
        <p className="text-[9px] font-semibold tracking-[0.15em] text-[var(--terracotta)]">
          {listing.categoryLabel}
        </p>
        <h3 className="mt-2 text-base font-semibold leading-snug text-[var(--ink)]">
          {listing.name}
        </h3>
        <p className="mt-1 text-xs text-[var(--muted)]">{listing.location}</p>
        <p className="mt-3 line-clamp-2 min-h-10 text-xs leading-5 text-[var(--muted)]">
          {listing.description}
        </p>
        {listing.guestCapacity ? (
          <p className="mt-2 text-[11px] text-[var(--muted)]">
            Illustrative capacity: up to {listing.guestCapacity} guests
          </p>
        ) : null}
        <div className="mt-4 flex items-end justify-between gap-3 border-t border-[var(--line)] pt-3.5">
          <p>
            <span className="block text-[10px] text-[var(--muted)]">
              Illustrative starting price
            </span>
            <span className="mt-1 block text-sm font-semibold text-[var(--ink)]">
              ₹{currency.format(listing.startingPrice)} / {listing.priceUnit}
            </span>
          </p>
          <Link
            className="focus-ring inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-[#d9c7bc] px-3 text-[11px] font-semibold text-[var(--terracotta)] transition-colors hover:bg-[#f5ede7]"
            href={listing.href}
          >
            View Details <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function MarketplaceListingGrid({
  listings,
  title,
}: {
  listings: MarketplaceListing[];
  title: string;
}) {
  const [location, setLocation] = useState("all");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [maximumBudget, setMaximumBudget] = useState("");
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const locations = useMemo(
    () => [...new Set(listings.map((listing) => listing.location))].sort(),
    [listings],
  );
  const filteredListings = useMemo(() => {
    if (!submitted) {
      return listings;
    }

    const maxBudget = maximumBudget ? Number(maximumBudget) : undefined;
    const guests = guestCount ? Number(guestCount) : undefined;
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return listings.filter((listing) => {
      const searchable = [
        listing.name,
        listing.categoryLabel,
        listing.description,
        ...listing.features,
      ]
        .join(" ")
        .toLocaleLowerCase();

      return (
        (location === "all" || listing.location === location) &&
        (maxBudget === undefined || listing.startingPrice <= maxBudget) &&
        (guests === undefined ||
          (listing.guestCapacity !== undefined &&
            listing.guestCapacity >= guests)) &&
        (!normalizedQuery || searchable.includes(normalizedQuery))
      );
    });
  }, [guestCount, listings, location, maximumBudget, query, submitted]);

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function clearFilters() {
    setLocation("all");
    setEventDate("");
    setGuestCount("");
    setMaximumBudget("");
    setQuery("");
    setSubmitted(false);
  }

  return (
    <section aria-label={`Search ${title} listings`} className="border-b border-[var(--line)] bg-[var(--paper)]">
      <div className="mx-auto max-w-[1440px] px-5 py-5 sm:px-8 lg:px-12">
        <form
          className="grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--background)] p-4 sm:grid-cols-2 xl:grid-cols-[1.2fr_1fr_1fr_1fr_1.2fr_auto] xl:items-end"
          onSubmit={applyFilters}
        >
          <label className="text-[10px] font-semibold tracking-[0.1em] text-[var(--muted)]">
            SEARCH
            <input
              className="focus-ring mt-1.5 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-xs font-normal tracking-normal text-[var(--ink)]"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name or service"
              type="search"
              value={query}
            />
          </label>
          <label className="text-[10px] font-semibold tracking-[0.1em] text-[var(--muted)]">
            LOCATION
            <select
              className="focus-ring mt-1.5 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-xs font-normal tracking-normal text-[var(--ink)]"
              onChange={(event) => setLocation(event.target.value)}
              value={location}
            >
              <option value="all">All locations</option>
              {locations.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </label>
          <label className="text-[10px] font-semibold tracking-[0.1em] text-[var(--muted)]">
            DATE
            <input
              aria-describedby="date-filter-note"
              className="focus-ring mt-1.5 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-xs font-normal tracking-normal text-[var(--ink)]"
              onChange={(event) => setEventDate(event.target.value)}
              type="date"
              value={eventDate}
            />
          </label>
          <label className="text-[10px] font-semibold tracking-[0.1em] text-[var(--muted)]">
            GUESTS
            <input
              className="focus-ring mt-1.5 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-xs font-normal tracking-normal text-[var(--ink)]"
              min="1"
              onChange={(event) => setGuestCount(event.target.value)}
              placeholder="Any"
              type="number"
              value={guestCount}
            />
          </label>
          <label className="text-[10px] font-semibold tracking-[0.1em] text-[var(--muted)]">
            MAX BUDGET (₹)
            <input
              className="focus-ring mt-1.5 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-xs font-normal tracking-normal text-[var(--ink)]"
              min="0"
              onChange={(event) => setMaximumBudget(event.target.value)}
              placeholder="No limit"
              type="number"
              value={maximumBudget}
            />
          </label>
          <button
            className="focus-ring min-h-10 rounded-full bg-[var(--terracotta)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#843c2b]"
            type="submit"
          >
            Search
          </button>
        </form>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] leading-5 text-[var(--muted)]">
          <p id="date-filter-note">
            Date is a planning preference; demo listings are not checked for availability.
          </p>
          <p aria-live="polite">
            {filteredListings.length} illustrative {filteredListings.length === 1 ? "listing" : "listings"}
            {submitted ? (
              <button
                className="focus-ring ml-3 font-semibold text-[var(--terracotta)]"
                onClick={clearFilters}
                type="button"
              >
                Clear filters
              </button>
            ) : null}
          </p>
        </div>
        {filteredListings.length ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-[#d8cbbd] bg-white px-6 py-10 text-center">
            <h2 className="serif text-2xl text-[var(--ink)]">No demo listings match those filters.</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">Try another location, budget or search term.</p>
            <button
              className="focus-ring mt-4 min-h-10 rounded-full border border-[#d9c7bc] px-4 text-xs font-semibold text-[var(--terracotta)]"
              onClick={clearFilters}
              type="button"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
