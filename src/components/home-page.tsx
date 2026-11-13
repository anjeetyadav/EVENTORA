import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import AuthNavigation from "@/components/auth-navigation";
import { featuredVendors } from "@/data/vendors";
import { createClient } from "@/lib/supabase/server";
import { getVendorSlug } from "@/lib/vendor-slug";

type IconName =
  | "arrow"
  | "calendar"
  | "camera"
  | "cake"
  | "chevron"
  | "cutlery"
  | "decor"
  | "hotel"
  | "map"
  | "music"
  | "people"
  | "pin"
  | "planner"
  | "search"
  | "sparkle"
  | "star"
  | "venue";

function Icon({
  name,
  className = "size-5",
}: {
  name: IconName;
  className?: string;
}) {
  const shared = {
    "aria-hidden": true as const,
    className,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "arrow":
      return (
        <svg {...shared}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...shared}>
          <rect x="3.5" y="5" width="17" height="16" rx="2" />
          <path d="M7.5 3v4M16.5 3v4M3.5 10h17" />
        </svg>
      );
    case "camera":
      return (
        <svg {...shared}>
          <path d="M4 7.5h3l1.5-2h7l1.5 2h3a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-16A1.5 1.5 0 0 1 3.5 18V9A1.5 1.5 0 0 1 5 7.5Z" />
          <circle cx="12" cy="13" r="3.2" />
        </svg>
      );
    case "cake":
      return (
        <svg {...shared}>
          <path d="M4 12h16v8H4zM4 16h16M8 12V9.5a2 2 0 1 1 4 0V12M15 12V8.5a2 2 0 1 1 4 0V12M7 4v2M12 3v2M17 4v2" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...shared}>
          <path d="m7 10 5 5 5-5" />
        </svg>
      );
    case "cutlery":
      return (
        <svg {...shared}>
          <path d="M7 3v6M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 9v12M16 3v18M16 3c2.2 2 3 4.5 3 7h-3" />
        </svg>
      );
    case "decor":
      return (
        <svg {...shared}>
          <path d="m12 3 1.6 6.4L20 11l-6.4 1.6L12 19l-1.6-6.4L4 11l6.4-1.6L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        </svg>
      );
    case "hotel":
      return (
        <svg {...shared}>
          <path d="M4 21V5l8-2 8 2v16M4 9h16M9 9v3M15 9v3M9 15h.01M15 15h.01M10 21v-3h4v3" />
        </svg>
      );
    case "map":
      return (
        <svg {...shared}>
          <path d="m3.5 6 5-2 7 2 5-2v14l-5 2-7-2-5 2V6Z" />
          <path d="M8.5 4v14M15.5 6v14" />
        </svg>
      );
    case "music":
      return (
        <svg {...shared}>
          <path d="M9 18V5l11-2v13M9 8l11-2M5.5 21a3.5 2.5 0 1 0 0-5 3.5 2.5 0 0 0 0 5ZM16.5 19a3.5 2.5 0 1 0 0-5 3.5 2.5 0 0 0 0 5Z" />
        </svg>
      );
    case "people":
      return (
        <svg {...shared}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20ZM16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.5V20" />
        </svg>
      );
    case "pin":
      return (
        <svg {...shared}>
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case "planner":
      return (
        <svg {...shared}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h7M8.5 18h4" />
        </svg>
      );
    case "search":
      return (
        <svg {...shared}>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      );
    case "sparkle":
      return (
        <svg {...shared}>
          <path d="m12 3 1.7 6.3L20 11l-6.3 1.7L12 19l-1.7-6.3L4 11l6.3-1.7L12 3ZM19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" />
        </svg>
      );
    case "star":
      return (
        <svg {...shared}>
          <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
        </svg>
      );
    case "venue":
      return (
        <svg {...shared}>
          <path d="M3.5 20.5h17M5 20V9l7-5 7 5v11M8.5 12h.01M15.5 12h.01M10 20v-5h4v5" />
        </svg>
      );
  }
}

type HomepageCategory = {
  name: string;
  slug: string;
};

const categoryStyles: Record<string, { icon: IconName; tone: string }> = {
  venues: { icon: "venue", tone: "rose" },
  catering: { icon: "cutlery", tone: "sage" },
  decoration: { icon: "decor", tone: "gold" },
  photography: { icon: "camera", tone: "blue" },
  "event-planners": { icon: "planner", tone: "lilac" },
  entertainment: { icon: "music", tone: "plum" },
  cakes: { icon: "cake", tone: "mint" },
};

const fallbackCategoryStyle: { icon: IconName; tone: string } = {
  icon: "sparkle",
  tone: "peach",
};

async function HomepageCategoryCards() {
  let categories: HomepageCategory[] | null = null;

  await connection();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("categories")
      .select("name, slug")
      .eq("is_active", true)
      .order("name");

    if (error) {
      console.error("Failed to fetch homepage categories from Supabase.", error);
    } else {
      categories = data ?? [];
    }
  } catch (error) {
    console.error("Failed to fetch homepage categories from Supabase.", error);
  }

  if (categories === null) {
    return (
      <p role="alert" className="col-span-full text-sm text-[var(--muted)]">
        Categories are temporarily unavailable. Please try again later.
      </p>
    );
  }

  if (categories.length === 0) {
    return (
      <p role="status" className="col-span-full text-sm text-[var(--muted)]">
        No categories are available right now.
      </p>
    );
  }

  return categories.map(({ name, slug }) => {
    const style = categoryStyles[slug] ?? fallbackCategoryStyle;

    return (
      <CategoryCard
        key={slug}
        title={name}
        slug={slug}
        icon={style.icon}
        tone={style.tone}
      />
    );
  });
}

const categoryLoadingFallback = (
  <p role="status" className="col-span-full text-sm text-[var(--muted)]">
    Loading categories...
  </p>
);

const steps: { number: string; title: string; description: string }[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Find venues and event professionals that fit your celebration, city and style.",
  },
  {
    number: "02",
    title: "Compare",
    description:
      "Explore service details, starting prices and inspiration in one thoughtful place.",
  },
  {
    number: "03",
    title: "Build your event",
    description:
      "Bring the pieces of your celebration together with your own planning shortlist.",
  },
  {
    number: "04",
    title: "Request a quote",
    description:
      "When you're ready, connect with the right team and start a conversation.",
  },
];

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      aria-label="EVENTORA home"
      className={`focus-ring inline-flex items-center gap-2.5 rounded-sm ${
        inverse ? "text-white" : "text-[var(--ink)]"
      }`}
      href="#top"
    >
      <span className="flex size-9 items-center justify-center rounded-full border border-current">
        <Icon name="sparkle" className="size-[18px]" />
      </span>
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-[0.18em]">
          EVENTORA
        </span>
        <span
          className={`mt-1.5 block text-[9px] tracking-[0.17em] ${
            inverse ? "text-white/65" : "text-[var(--muted)]"
          }`}
        >
          DISCOVER. COMPARE. CELEBRATE.
        </span>
      </span>
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  id?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${
          light ? "text-[#d6ab8e]" : "text-[var(--terracotta)]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`serif mt-3 text-[2.4rem] leading-[1.06] sm:text-[3.1rem] ${
          light ? "text-white" : "text-[var(--ink)]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 max-w-xl text-sm leading-7 ${
            light ? "text-white/65" : "text-[var(--muted)]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

function CategoryCard({
  title,
  icon,
  tone,
  slug,
}: {
  title: string;
  icon: IconName;
  tone: string;
  slug: string;
}) {
  return (
    <Link
      className="focus-ring group rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(61,43,34,0.09)] sm:p-4"
      href={`/categories/${slug}`}
    >
      <span
        className={`category-art category-art--${tone} flex aspect-[1.28] items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:scale-[1.02]`}
      >
        <Icon
          name={icon}
          className="size-8 drop-shadow-sm sm:size-9"
        />
      </span>
      <span className="mt-3 block text-[12px] font-medium text-[var(--ink)] sm:text-sm">
        {title}
      </span>
      <span className="mt-1.5 block text-[10px] text-[var(--muted)]">
        Explore services <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

function VendorCard({
  vendor,
}: {
  vendor: (typeof featuredVendors)[number];
}) {
  const vendorHref = `/vendors/${getVendorSlug(vendor.name, vendor.location)}`;

  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(61,43,34,0.1)]">
      <Link
        aria-label={`View details for demonstration listing: ${vendor.name}`}
        className="focus-ring relative block aspect-[1.45] overflow-hidden"
        href={vendorHref}
      >
        <span
          aria-label={vendor.imageAlt}
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.04]"
          role="img"
          style={{ backgroundImage: `url("${vendor.image}")` }}
        />
        <span className="image-overlay absolute inset-0" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[var(--ink)]">
          DEMO LISTING
        </span>
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)]">
          <Icon name="star" className="size-3.5 fill-[#c28b4d] text-[#c28b4d]" />
          {vendor.rating}
        </span>
      </Link>
      <div className="p-4 sm:p-5">
        <p className="text-[9px] font-semibold tracking-[0.16em] text-[var(--terracotta)]">
          {vendor.category}
        </p>
        <h3 className="mt-2 text-base font-medium tracking-[-0.025em] text-[var(--ink)]">
          {vendor.name}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted)]">
          <Icon name="pin" className="size-3.5" />
          {vendor.location}
        </p>
        <div className="mt-4 flex items-end justify-between border-t border-[var(--line)] pt-3.5">
          <p>
            <span className="block text-[10px] text-[var(--muted)]">
              Starting from
            </span>
            <span className="mt-1 block text-sm font-semibold text-[var(--ink)]">
              {vendor.priceLabel}
            </span>
          </p>
          <Link
            className="focus-ring inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-[var(--terracotta)] transition-colors hover:text-[#723927]"
            href={vendorHref}
          >
            View details
            <Icon name="arrow" className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen overflow-hidden">
      <header className="relative z-10 border-b border-[var(--line)] bg-[var(--background)]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-4 sm:px-8 lg:flex-nowrap lg:px-12 lg:py-5">
          <BrandMark />
          <nav
            aria-label="Main navigation"
            className="order-3 flex w-full items-center gap-6 overflow-x-auto border-t border-[var(--line)] pt-3 text-xs text-[#61564f] sm:gap-8 lg:order-0 lg:w-auto lg:border-0 lg:pt-0"
          >
            <a className="focus-ring shrink-0 rounded-sm transition-colors hover:text-[var(--terracotta)]" href="#featured">
              Explore events
            </a>
            <a className="focus-ring shrink-0 rounded-sm transition-colors hover:text-[var(--terracotta)]" href="#categories">
              Categories
            </a>
            <a className="focus-ring shrink-0 rounded-sm transition-colors hover:text-[var(--terracotta)]" href="#list-your-business">
              List your business
            </a>
          </nav>
          <div className="ml-auto flex items-center gap-3 sm:gap-5 lg:ml-0">
            <Suspense
              fallback={
                <div
                  aria-label="Loading account navigation"
                  className="flex items-center gap-3 sm:gap-5"
                  role="status"
                >
                  <span className="sr-only">Loading account navigation</span>
                  <span className="h-4 w-12 animate-pulse rounded bg-[#e9e3da]" />
                  <span className="h-10 w-20 animate-pulse rounded-full bg-[#e9e3da]" />
                </div>
              }
            >
              <AuthNavigation />
            </Suspense>
          </div>
        </div>
      </header>

      <main>
        <section
          aria-labelledby="hero-title"
          className="relative isolate bg-[#f0ebe3]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-[0.23]"
            style={{
              backgroundImage:
                "radial-gradient(#a78f7c 0.55px, transparent 0.55px)",
              backgroundSize: "11px 11px",
              maskImage:
                "linear-gradient(90deg, transparent 0%, #000 55%, #000 100%)",
            }}
          />
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 pb-12 pt-11 sm:px-8 sm:pb-16 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-10 lg:px-12 lg:pb-[5.5rem] lg:pt-[4.5rem]">
            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#d8cbbd] bg-white/45 px-3 py-2 text-[9px] font-semibold tracking-[0.16em] text-[#745244] sm:text-[10px]">
                <span className="size-1.5 rounded-full bg-[var(--terracotta)]" />
                YOUR CELEBRATION, BEAUTIFULLY PLANNED
              </p>
              <h1
                id="hero-title"
                className="serif mt-6 max-w-[610px] text-[3.35rem] leading-[0.98] text-[var(--ink)] sm:text-[4.6rem] lg:text-[5.2rem]"
              >
                Make Every
                <br />
                Celebration
                <br />
                <span className="text-[var(--terracotta)]">Extraordinary.</span>
              </h1>
              <p className="mt-5 max-w-[460px] text-sm leading-7 text-[#71655d] sm:text-base">
                Find the people and places behind your best moments. Discover
                event services, compare your options and bring your plans
                together — all in one place.
              </p>
              <div className="mt-6 flex items-center gap-3 text-xs text-[#6b5b51]">
                <span className="flex -space-x-2" aria-hidden="true">
                  <span className="flex size-7 items-center justify-center rounded-full border-2 border-[#f0ebe3] bg-[#c4a18e] text-[9px] text-white">V</span>
                  <span className="flex size-7 items-center justify-center rounded-full border-2 border-[#f0ebe3] bg-[#9e8477] text-[9px] text-white">P</span>
                  <span className="flex size-7 items-center justify-center rounded-full border-2 border-[#f0ebe3] bg-[#748678] text-[9px] text-white">C</span>
                </span>
                A thoughtful start to something wonderful
              </div>

              <form
                action="#featured"
                aria-label="Search event services (preview)"
                className="soft-shadow mt-8 grid gap-2 rounded-2xl border border-[#eee8e0] bg-white p-3 sm:grid-cols-2 sm:p-4 lg:relative lg:mr-[-7.5rem] lg:grid-cols-[1fr_1fr_auto] lg:gap-x-5 lg:gap-y-3"
                method="get"
              >
                <label className="min-w-0 border-b border-[var(--line)] pb-2 sm:border-b-0 sm:pb-0 lg:border-b lg:pb-3">
                  <span className="flex items-center gap-2 text-[10px] font-semibold text-[var(--ink)]">
                    <Icon name="pin" className="size-4 text-[var(--terracotta)]" />
                    Location
                  </span>
                  <span className="relative mt-1 block">
                    <select
                      className="focus-ring w-full appearance-none rounded-sm bg-transparent py-1 pr-6 text-xs text-[#766b64]"
                      defaultValue=""
                      name="city"
                    >
                      <option value="" disabled>
                        Choose a city
                      </option>
                      <option>Jaipur</option>
                      <option>Mumbai</option>
                      <option>Delhi</option>
                      <option>Bengaluru</option>
                      <option>Hyderabad</option>
                    </select>
                    <Icon
                      name="chevron"
                      className="pointer-events-none absolute right-0 top-1 size-4 text-[#8b7e75]"
                    />
                  </span>
                </label>
                <label className="min-w-0 border-b border-[var(--line)] pb-2 sm:border-b-0 sm:pb-0 lg:border-b lg:pb-3">
                  <span className="flex items-center gap-2 text-[10px] font-semibold text-[var(--ink)]">
                    <Icon name="sparkle" className="size-4 text-[var(--terracotta)]" />
                    Event type
                  </span>
                  <span className="relative mt-1 block">
                    <select
                      className="focus-ring w-full appearance-none rounded-sm bg-transparent py-1 pr-6 text-xs text-[#766b64]"
                      defaultValue=""
                      name="event"
                    >
                      <option value="" disabled>
                        What are you celebrating?
                      </option>
                      <option>Wedding</option>
                      <option>Birthday</option>
                      <option>Engagement</option>
                      <option>Corporate event</option>
                      <option>Other celebration</option>
                    </select>
                    <Icon
                      name="chevron"
                      className="pointer-events-none absolute right-0 top-1 size-4 text-[#8b7e75]"
                    />
                  </span>
                </label>
                <label className="min-w-0 border-b border-[var(--line)] pb-2 sm:pb-0 lg:border-b-0 lg:pb-0">
                  <span className="flex items-center gap-2 text-[10px] font-semibold text-[var(--ink)]">
                    <Icon name="calendar" className="size-4 text-[var(--terracotta)]" />
                    Event date
                  </span>
                  <input
                    className="focus-ring mt-1 w-full rounded-sm bg-transparent py-1 text-xs text-[#766b64]"
                    name="date"
                    type="date"
                  />
                </label>
                <label className="min-w-0 sm:pb-0">
                  <span className="flex items-center gap-2 text-[10px] font-semibold text-[var(--ink)]">
                    <Icon name="people" className="size-4 text-[var(--terracotta)]" />
                    Guests
                  </span>
                  <span className="relative mt-1 block">
                    <select
                      className="focus-ring w-full appearance-none rounded-sm bg-transparent py-1 pr-6 text-xs text-[#766b64]"
                      defaultValue=""
                      name="guests"
                    >
                      <option value="" disabled>
                        Select guest count
                      </option>
                      <option>Under 50</option>
                      <option>50–150</option>
                      <option>150–300</option>
                      <option>300+</option>
                    </select>
                    <Icon
                      name="chevron"
                      className="pointer-events-none absolute right-0 top-1 size-4 text-[#8b7e75]"
                    />
                  </span>
                </label>
                <button
                  className="focus-ring mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--terracotta)] px-5 text-sm font-medium text-white transition-colors hover:bg-[#843c2b] sm:col-span-2 lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:mt-0 lg:min-h-11 lg:self-center lg:px-4"
                  type="submit"
                >
                  <Icon name="search" className="size-4" />
                  Search events
                </button>
                <p className="text-[10px] leading-5 text-[#8b7e75] sm:col-span-2">
                  A preview search — real listings and availability are coming
                  soon.
                </p>
              </form>
            </div>

            <div className="relative mx-auto w-full max-w-[610px] lg:ml-auto lg:mt-4">
              <div
                aria-label="A warmly lit outdoor celebration beneath the trees"
                className="hero-photo relative min-h-[370px] overflow-hidden rounded-[48%_48%_24px_24px] sm:min-h-[490px] lg:min-h-[570px]"
                role="img"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=90')",
                }}
              >
                <div className="absolute inset-x-0 bottom-0 z-[1] px-7 pb-7 text-white sm:px-10 sm:pb-10">
                  <p className="text-[9px] font-semibold tracking-[0.2em] text-white/75">
                    MOMENTS MADE TOGETHER
                  </p>
                  <p className="serif mt-2 max-w-[310px] text-3xl leading-tight sm:text-4xl">
                    The little details make the day.
                  </p>
                </div>
              </div>
              <div className="absolute -left-2 top-14 hidden max-w-[165px] rounded-2xl border border-white/60 bg-white/95 p-4 shadow-[0_12px_35px_rgba(61,43,34,0.12)] sm:block lg:-left-12 lg:top-24">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#f3e7df] text-[var(--terracotta)]">
                  <Icon name="sparkle" className="size-5" />
                </span>
                <p className="mt-3 text-xs font-semibold text-[var(--ink)]">
                  Your day, your way
                </p>
                <p className="mt-1 text-[10px] leading-5 text-[var(--muted)]">
                  Start with an idea. Find the pieces that make it yours.
                </p>
              </div>
              <div className="absolute -bottom-5 right-4 z-[2] rounded-2xl border border-white/60 bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(61,43,34,0.12)] sm:bottom-7 sm:-right-3 lg:-right-5">
                <span className="flex items-center gap-2 text-xs font-medium text-[var(--ink)]">
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#edf0e9] text-[#61775f]">
                    <Icon name="map" className="size-4" />
                  </span>
                  Made for celebrations across India
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="categories-title"
          className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
          id="categories"
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              id="categories-title"
              eyebrow="THE RIGHT PEOPLE, ALL IN ONE PLACE"
              title="Find your kind of wonderful."
              description="From the first toast to the last dance, discover the services that bring your plans to life."
            />
            <a
              className="focus-ring inline-flex w-fit items-center gap-2 rounded-sm pb-1 text-xs font-semibold text-[var(--terracotta)] transition-colors hover:text-[#723927]"
              href="#featured"
            >
              Explore all categories <Icon name="arrow" className="size-4" />
            </a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4 sm:gap-4 lg:grid-cols-8">
            <Suspense fallback={categoryLoadingFallback}>
              <HomepageCategoryCards />
            </Suspense>
          </div>
        </section>

        <section
          aria-labelledby="featured-title"
          className="border-y border-[var(--line)] bg-[#f2eee7]"
          id="featured"
        >
          <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <SectionHeading
                  id="featured-title"
                  eyebrow="A LITTLE INSPIRATION"
                  title="Meet your dream team."
                  description="A few ideas to get you started — the EVENTORA marketplace is on its way."
                />
              </div>
              <span className="inline-flex w-fit items-center rounded-full border border-[#d9cfc3] px-3 py-2 text-[9px] font-semibold tracking-[0.12em] text-[#79695c]">
                ILLUSTRATIVE EXAMPLES ONLY
              </span>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4">
              {featuredVendors.map((vendor) => (
                <VendorCard key={vendor.name} vendor={vendor} />
              ))}
            </div>
            <p
              className="mt-5 text-[10px] leading-5 text-[#81766e]"
              id="vendor-demo-note"
            >
              These vendor names, ratings, locations, images and prices are
              fictional examples for design demonstration only. They do not
              represent real businesses or current offers; vendor profiles and
              enquiries are not available yet.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="how-title"
          className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
          id="how-it-works"
        >
          <SectionHeading
            id="how-title"
            eyebrow="A MORE THOUGHTFUL WAY TO PLAN"
            title="Good things come together."
            description="A clear first step for the celebration you've been imagining."
          />
          <div className="mt-10 grid gap-0 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article
                className="relative border-l border-[var(--line)] py-2 pl-5 pr-5 first:border-0 first:pl-0 sm:pb-5 sm:pt-2 lg:pl-6"
                key={step.number}
              >
                <span className="serif text-4xl text-[#bc8e76]">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-semibold text-[var(--ink)]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[245px] text-xs leading-6 text-[var(--muted)]">
                  {step.description}
                </p>
                {index < steps.length - 1 ? (
                  <Icon
                    name="arrow"
                    className="absolute right-4 top-5 hidden size-4 text-[#c6b8aa] lg:block"
                  />
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="builder-title"
          className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24"
          id="event-builder"
        >
          <div className="relative mx-auto grid max-w-[1230px] overflow-hidden rounded-[28px] bg-[#3c302b] lg:grid-cols-[1.05fr_0.95fr]">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "radial-gradient(#f4e1d1 0.7px, transparent 0.7px)",
                backgroundSize: "13px 13px",
              }}
            />
            <div className="relative z-[1] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-[9px] font-semibold tracking-[0.16em] text-[#e1c4ad]">
                <Icon name="sparkle" className="size-3.5" />
                SOMETHING LOVELY IS IN THE WORKS
              </p>
              <h2
                id="builder-title"
                className="serif mt-5 max-w-[560px] text-4xl leading-[1.04] text-white sm:text-5xl"
              >
                Big ideas. One beautiful plan.
              </h2>
              <p className="mt-4 max-w-[495px] text-sm leading-7 text-white/65">
                Our future Event Builder will bring your venue, food, decor and
                more into one thoughtful plan — with a clearer picture of your
                celebration budget.
              </p>
              <a
                className="focus-ring mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f1e4d8] px-5 text-xs font-semibold text-[#42332d] transition-colors hover:bg-white"
                href="#list-your-business"
              >
                Discover EVENTORA <Icon name="arrow" className="size-4" />
              </a>
            </div>
            <div className="relative min-h-[260px] lg:min-h-[390px]">
              <div
                aria-label="A candlelit event table with carefully arranged flowers"
                className="absolute inset-4 overflow-hidden rounded-[22px] bg-cover bg-center sm:inset-6 lg:inset-8"
                role="img"
                style={{
                  backgroundImage:
                    "linear-gradient(0deg, rgb(34 25 21 / 10%), rgb(34 25 21 / 10%)), url('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85')",
                }}
              />
              <div className="absolute bottom-9 left-8 rounded-xl border border-white/70 bg-white/95 px-4 py-3 shadow-xl sm:bottom-12 sm:left-12 lg:bottom-14 lg:left-14">
                <p className="text-[9px] font-semibold tracking-[0.15em] text-[var(--muted)]">
                  YOUR EVENT, AT A GLANCE
                </p>
                <p className="serif mt-1 text-lg text-[var(--ink)]">
                  Venue · Food · Details
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="vendor-cta-title"
          className="border-y border-[#e8d8ca] bg-[#e8d8ca]"
          id="list-your-business"
        >
          <div className="mx-auto flex max-w-[1320px] flex-col gap-7 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-14 lg:px-12">
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold tracking-[0.19em] text-[#85533f]">
                FOR THE PEOPLE WHO MAKE IT HAPPEN
              </p>
              <h2
                id="vendor-cta-title"
                className="serif mt-3 text-3xl leading-tight text-[var(--ink)] sm:text-4xl"
              >
                Let more people find your kind of magic.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#76665c]">
                EVENTORA is creating a considered home for India&apos;s event
                professionals. Business listings are coming soon.
              </p>
            </div>
            <a
              className="focus-ring inline-flex min-h-12 w-fit shrink-0 items-center justify-center gap-3 rounded-full bg-[var(--ink)] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#59443b]"
              href="#vendor-interest"
            >
              I&apos;m an event professional <Icon name="arrow" className="size-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#2e2723] text-white" id="footer">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12 lg:px-12 lg:py-16">
          <div>
            <BrandMark inverse />
            <p className="mt-5 max-w-[260px] text-xs leading-6 text-white/55">
              A more considered way to discover the people and places behind
              India&apos;s most memorable celebrations.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-white">Explore</h2>
            <ul className="mt-4 space-y-3 text-xs text-white/60">
              <li><a className="focus-ring rounded-sm hover:text-white" href="#featured">Featured vendors</a></li>
              <li><a className="focus-ring rounded-sm hover:text-white" href="#categories">Event categories</a></li>
              <li><a className="focus-ring rounded-sm hover:text-white" href="#how-it-works">How it works</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-white">For professionals</h2>
            <ul className="mt-4 space-y-3 text-xs text-white/60">
              <li><a className="focus-ring rounded-sm hover:text-white" href="#list-your-business">List your business</a></li>
              <li><a className="focus-ring rounded-sm hover:text-white" href="#vendor-interest">Vendor information</a></li>
              <li><a className="focus-ring rounded-sm hover:text-white" href="#event-builder">Event Builder</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-white">Your EVENTORA</h2>
            <ul className="mt-4 space-y-3 text-xs text-white/60">
              <li><a className="focus-ring rounded-sm hover:text-white" href="#about">About us</a></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/login">Customer sign in</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/signup">Create an account</Link></li>
              <li><a className="focus-ring rounded-sm hover:text-white" href="#account-access">Help & support</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-5 text-[10px] text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <p>© 2026 EVENTORA. Discover. Compare. Celebrate.</p>
            <p>Thoughtfully bringing celebrations together across India.</p>
          </div>
        </div>
        <div className="sr-only">
          <p id="account-access">
            Sign in and account creation are available from the page navigation.
          </p>
          <p id="vendor-interest">
            Vendor registration is not available yet. Business listings are
            coming soon.
          </p>
          <p id="about">EVENTORA is building an event discovery marketplace for India.</p>
        </div>
      </footer>
    </div>
  );
}
