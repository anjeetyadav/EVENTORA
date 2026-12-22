"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Category, DemoListing } from "@/data/categories";
import { assignedImage } from "@/data/image-assignments";
import { getVendorSlug } from "@/lib/vendor-slug";

type SortOption = "recommended" | "price-low" | "price-high";

const locations = [
  "Bengaluru",
  "Delhi",
  "Hyderabad",
  "Jaipur",
  "Mumbai",
];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
];

const currency = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

function Brand() {
  return (
    <Link
      aria-label="MOMENTA home"
      className="focus-ring inline-flex items-center gap-2.5 rounded-sm text-[var(--ink)]"
      href="/"
    >
      <span className="flex size-9 items-center justify-center rounded-full border border-current text-[var(--terracotta)]">
        <svg
          aria-hidden="true"
          className="size-[18px]"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
          viewBox="0 0 24 24"
        >
          <path d="m12 3 1.7 6.3L20 11l-6.3 1.7L12 19l-1.7-6.3L4 11l6.3-1.7L12 3Z" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-[0.18em]">
          MOMENTA
        </span>
        <span className="mt-1.5 block text-[9px] tracking-[0.17em] text-[var(--muted)]">
          MAKE YOUR MOMENTS UNFORGETTABLE.
        </span>
      </span>
    </Link>
  );
}

function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-xs font-medium text-[var(--ink)]">
      {label}
      <select
        className="focus-ring mt-2 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-xs font-normal text-[#61564f]"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        {children}
      </select>
    </label>
  );
}

function FilterPanel({
  category,
  idPrefix,
  location,
  setLocation,
  date,
  setDate,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  capacity,
  setCapacity,
  sort,
  setSort,
  clearFilters,
}: {
  category: Category;
  idPrefix: string;
  location: string;
  setLocation: (value: string) => void;
  date: string;
  setDate: (value: string) => void;
  minPrice: string;
  setMinPrice: (value: string) => void;
  maxPrice: string;
  setMaxPrice: (value: string) => void;
  capacity: string;
  setCapacity: (value: string) => void;
  sort: SortOption;
  setSort: (value: SortOption) => void;
  clearFilters: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[var(--ink)]">Filters</h2>
        <button
          className="focus-ring rounded-sm text-[11px] font-medium text-[var(--terracotta)] hover:text-[#723927]"
          onClick={clearFilters}
          type="button"
        >
          Clear all
        </button>
      </div>

      <SelectField label="Location" onChange={setLocation} value={location}>
        <option value="Bengaluru">Bengaluru</option>
        <option value="all">All locations</option>
        {locations
          .filter((city) => city !== "Bengaluru")
          .map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
      </SelectField>

      <label className="block text-xs font-medium text-[var(--ink)]">
        Event date
        <input
          className="focus-ring mt-2 min-h-10 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-xs font-normal text-[#61564f]"
          onChange={(event) => setDate(event.target.value)}
          type="date"
          value={date}
        />
        <span className="mt-1 block text-[10px] leading-4 text-[var(--muted)]">
          Demo listings do not show date availability.
        </span>
      </label>

      <fieldset>
        <legend className="text-xs font-medium text-[var(--ink)]">
          Budget range <span className="font-normal text-[var(--muted)]">(₹)</span>
        </legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <label
            className="sr-only"
            htmlFor={`${idPrefix}-minimum-budget`}
          >
            Minimum budget
          </label>
          <input
            className="focus-ring min-h-10 min-w-0 rounded-lg border border-[var(--line)] bg-white px-3 text-xs text-[#61564f]"
            id={`${idPrefix}-minimum-budget`}
            min="0"
            onChange={(event) => setMinPrice(event.target.value)}
            placeholder="Min"
            type="number"
            value={minPrice}
          />
          <label
            className="sr-only"
            htmlFor={`${idPrefix}-maximum-budget`}
          >
            Maximum budget
          </label>
          <input
            className="focus-ring min-h-10 min-w-0 rounded-lg border border-[var(--line)] bg-white px-3 text-xs text-[#61564f]"
            id={`${idPrefix}-maximum-budget`}
            min="0"
            onChange={(event) => setMaxPrice(event.target.value)}
            placeholder="Max"
            type="number"
            value={maxPrice}
          />
        </div>
      </fieldset>

      {category.hasGuestCapacity ? (
        <SelectField
          label="Guest capacity"
          onChange={setCapacity}
          value={capacity}
        >
          <option value="">Any guest count</option>
          <option value="50">Fits at least 50 guests</option>
          <option value="100">Fits at least 100 guests</option>
          <option value="200">Fits at least 200 guests</option>
          <option value="300">Fits at least 300 guests</option>
        </SelectField>
      ) : null}

      <SelectField
        label="Sort by"
        onChange={(value) => setSort(value as SortOption)}
        value={sort}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </SelectField>
    </div>
  );
}

function ListingCard({
  listing,
  categoryName,
  categoryDescription,
}: {
  listing: DemoListing;
  categoryName: string;
  categoryDescription: string;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(61,43,34,0.1)]">
      <div className="relative aspect-[1.55] overflow-hidden bg-[#e8dfd3]">
        <div
          aria-label={listing.imageAlt}
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.04]"
          role="img"
          style={{ backgroundImage: `url("${listing.image}")` }}
        />
        <div className="image-overlay absolute inset-0" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[var(--ink)]">
          DEMO LISTING
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <p className="text-[9px] font-semibold tracking-[0.16em] text-[var(--terracotta)]">
          {categoryName.toUpperCase()}
        </p>
        <h3 className="mt-2 text-base font-medium tracking-[-0.025em] text-[var(--ink)]">
          {listing.name}
        </h3>
        <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[var(--muted)]">
          {categoryDescription}
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted)]">
          <svg
            aria-hidden="true"
            className="size-3.5"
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
          {listing.location}, India
        </p>
        {listing.guestCapacity ? (
          <p className="mt-2 text-xs text-[var(--muted)]">
            Up to {listing.guestCapacity} guests
          </p>
        ) : null}
        <div className="mt-4 flex items-end justify-between border-t border-[var(--line)] pt-3.5">
          <p>
            <span className="block text-[10px] text-[var(--muted)]">
              Starting from
            </span>
            <span className="mt-1 block text-sm font-semibold text-[var(--ink)]">
              ₹{currency.format(listing.price)}
            </span>
          </p>
          <Link
            aria-label={`View details for demo listing ${listing.name}`}
            className="focus-ring inline-flex min-h-9 items-center gap-1 rounded-full border border-[#d9c7bc] px-3 text-[11px] font-semibold text-[var(--terracotta)] transition-colors hover:bg-[#f5ede7]"
            href={`/vendors/${getVendorSlug(listing.name, listing.location)}`}
          >
            View Details <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function CategoryListingPage({
  category,
}: {
  category: Category;
}) {
  const [location, setLocation] = useState("all");
  const [date, setDate] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [capacity, setCapacity] = useState("");
  const [sort, setSort] = useState<SortOption>("recommended");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredListings = useMemo(() => {
    const min = minPrice === "" ? undefined : Number(minPrice);
    const max = maxPrice === "" ? undefined : Number(maxPrice);
    const minimumCapacity = capacity === "" ? undefined : Number(capacity);
    const results = category.listings.filter((listing) => {
      return (
        (location === "all" || listing.location === location) &&
        (min === undefined || listing.price >= min) &&
        (max === undefined || listing.price <= max) &&
        (minimumCapacity === undefined ||
          (listing.guestCapacity !== undefined &&
            listing.guestCapacity >= minimumCapacity))
      );
    });

    switch (sort) {
      case "price-low":
        return results.sort((a, b) => a.price - b.price);
      case "price-high":
        return results.sort((a, b) => b.price - a.price);
      default:
        return results;
    }
  }, [capacity, category.listings, location, maxPrice, minPrice, sort]);

  function clearFilters() {
    setLocation("all");
    setDate("");
    setMinPrice("");
    setMaxPrice("");
    setCapacity("");
    setSort("recommended");
  }

  const panelProps = {
    category,
    location,
    setLocation,
    date,
    setDate,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    capacity,
    setCapacity,
    sort,
    setSort,
    clearFilters,
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="border-b border-[var(--line)] bg-[var(--background)]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-5 px-5 py-4 sm:px-8 lg:px-12 lg:py-5">
          <Brand />
          <nav aria-label="Main navigation" className="flex items-center gap-5">
            <Link
              className="focus-ring hidden rounded-sm text-xs text-[#61564f] transition-colors hover:text-[var(--terracotta)] sm:inline-flex"
              href="/categories"
            >
              Browse vendor services
            </Link>
            <Link
                aria-label="Back to homepage"
              className="focus-ring inline-flex min-h-10 items-center justify-center rounded-full bg-[var(--terracotta)] px-4 text-xs font-medium text-white transition-colors hover:bg-[#843c2b] sm:px-5"
              href="/"
            >
              <span className="sm:hidden" aria-hidden="true">←</span>
              <span className="hidden sm:inline">Back to home</span>
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="border-b border-[var(--line)] bg-[#f0ebe3]">
          <div className="mx-auto max-w-[1320px] px-5 py-9 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
              <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href="/">
                Home
              </Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <Link
                className="focus-ring rounded-sm hover:text-[var(--terracotta)]"
                href="/categories"
              >
                Vendor services
              </Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span aria-current="page" className="text-[var(--ink)]">
                {category.shortName}
              </span>
            </nav>

            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px_260px] lg:items-end">
              <div className="max-w-2xl">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--terracotta)] uppercase">
                  EXPLORE {category.shortName.toUpperCase()}
                </p>
                <h1 className="serif mt-3 text-4xl leading-[1.04] text-[var(--ink)] sm:text-5xl lg:text-[3.6rem]">
                  {category.name}
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
                  {category.description}
                </p>
                <p className="mt-3 text-xs leading-5 text-[#6e584d]">
                  Illustrative listing for website preview. Not available for actual booking.
                </p>
              </div>
              <label className="block w-full max-w-[260px] text-[10px] font-semibold tracking-[0.12em] text-[#766b64] uppercase">
                Explore near
                <span className="relative mt-2 block">
                  <select
                    className="focus-ring min-h-12 w-full appearance-none rounded-xl border border-[#ddd2c7] bg-white px-4 pr-10 text-sm font-medium tracking-normal text-[var(--ink)] normal-case"
                    onChange={(event) => setLocation(event.target.value)}
                    value={location}
                  >
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="all">All locations</option>
                    {locations
                      .filter((city) => city !== "Bengaluru")
                      .map((city) => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                  </select>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--terracotta)]"
                  >
                   ⌄
                  </span>
                </span>
              </label>
              <div className="relative hidden aspect-[1.65] overflow-hidden rounded-2xl bg-[#e8dfd3] lg:block">
                <Image
                  alt={category.listings[0].imageAlt}
                  className="object-cover"
                  fill
                  sizes="300px"
                  src={assignedImage("services", "category-heroes", category.slug)}
                />
              </div>
            </div>
            <p aria-live="polite" className="mt-5 text-xs text-[#766b64]">
              <span className="font-semibold text-[var(--ink)]">
                {filteredListings.length} demo{" "}
                {filteredListings.length === 1 ? "listing" : "listings"}
              </span>{" "}
              {location === "all" ? "across India" : `in ${location}`}
            </p>
            <Link
              className="focus-ring mt-4 inline-flex min-h-10 items-center rounded-full bg-[var(--terracotta)] px-5 text-xs font-semibold text-white hover:bg-[#843c2b]"
              href="#service-listings"
            >
              Search Listings <span aria-hidden="true" className="ml-2">↓</span>
            </Link>
          </div>
        </section>

        <div className="mx-auto max-w-[1320px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <div className="flex items-center justify-between gap-4 lg:hidden">
            <p className="text-xs text-[var(--muted)]">
              Showing{" "}
              <span className="font-semibold text-[var(--ink)]">
                {filteredListings.length}
              </span>{" "}
              of {category.listings.length} listings
            </p>
            <button
              aria-expanded={filtersOpen}
              className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--paper)] px-4 text-xs font-semibold text-[var(--ink)]"
              onClick={() => setFiltersOpen(true)}
              type="button"
            >
              <span aria-hidden="true">☷</span> Filters
            </button>
          </div>

          <div className="mt-5 grid gap-8 lg:mt-0 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-9">
            <aside className="hidden self-start rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 lg:block">
              <FilterPanel idPrefix="desktop" {...panelProps} />
            </aside>

            <section aria-label={`${category.name} listings`} id="service-listings">
              <div className="mb-5 hidden items-center justify-between lg:flex">
                <p className="text-xs text-[var(--muted)]">
                  Showing{" "}
                  <span className="font-semibold text-[var(--ink)]">
                    {filteredListings.length}
                  </span>{" "}
                  of {category.listings.length} listings
                </p>
                <label className="flex items-center gap-2 text-xs text-[var(--muted)]">
                  Sort by
                  <select
                    className="focus-ring min-h-10 rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 text-xs font-medium text-[var(--ink)]"
                    onChange={(event) => setSort(event.target.value as SortOption)}
                    value={sort}
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {filteredListings.length ? (
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                  {filteredListings.map((listing) => (
                    <ListingCard
                      categoryName={category.shortName}
                      categoryDescription={category.description}
                      key={listing.id}
                      listing={listing}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#d8cbbd] bg-[var(--paper)] px-6 py-14 text-center">
                  <p className="serif text-2xl text-[var(--ink)]">
                    No listings match those filters.
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Try another location or adjust your budget and guest count.
                  </p>
                  <button
                    className="focus-ring mt-5 rounded-full bg-[var(--terracotta)] px-5 py-3 text-xs font-semibold text-white hover:bg-[#843c2b]"
                    onClick={clearFilters}
                    type="button"
                  >
                    Clear filters
                  </button>
                </div>
              )}
              <p className="mt-6 text-[10px] leading-5 text-[var(--muted)]">
                Illustrative listing for website preview. Not available for actual booking. Names, prices, locations and images are fictional examples; no customer enquiries or bookings are sent.
              </p>
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--line)] bg-[#2e2723] text-white">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>© 2026 MOMENTA. Make Your Moments Unforgettable.</p>
          <Link className="focus-ring rounded-sm hover:text-white" href="/">
            Return to the homepage <span aria-hidden="true">→</span>
          </Link>
        </div>
      </footer>

      {filtersOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close filters"
            className="absolute inset-0 bg-[#211b18]/50"
            onClick={() => setFiltersOpen(false)}
            type="button"
          />
          <section
            aria-labelledby="mobile-filter-title"
            aria-modal="true"
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-[var(--background)] p-5 shadow-2xl"
            role="dialog"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2
                className="serif text-2xl text-[var(--ink)]"
                id="mobile-filter-title"
              >
                Refine your search
              </h2>
              <button
                aria-label="Close filters"
                className="focus-ring flex size-10 items-center justify-center rounded-full border border-[var(--line)] text-lg text-[var(--ink)]"
                onClick={() => setFiltersOpen(false)}
                type="button"
              >
                ×
              </button>
            </div>
            <FilterPanel idPrefix="mobile" {...panelProps} />
            <button
              className="focus-ring mt-8 min-h-12 rounded-full bg-[var(--terracotta)] px-5 text-sm font-semibold text-white hover:bg-[#843c2b]"
              onClick={() => setFiltersOpen(false)}
              type="button"
            >
              Show {filteredListings.length} listings
            </button>
          </section>
        </div>
      ) : null}
    </div>
  );
}
