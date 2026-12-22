import { Suspense } from "react";
import Link from "next/link";
import AuthNavigation from "@/components/auth-navigation";
import DiscoverySearch from "@/components/discovery-search";
import { vendorServiceCategories } from "@/data/discovery";
import {
  getDiscoveryPage,
  getDiscoveryPath,
  homepageExperienceCards,
  homepageOccasionCards,
  homepageTripCards,
  type DiscoveryDomain,
} from "@/data/customer-discovery";
import { assignedImage } from "@/data/image-assignments";
import { photoTopicSlugs, tripTopicSlugs } from "@/data/marketplace";

function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function SparkleIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      <path d="m12 3 1.7 6.3L20 11l-6.3 1.7L12 19l-1.7-6.3L4 11l6.3-1.7L12 3Z" />
    </svg>
  );
}

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      aria-label="MOMENTA home"
      className={`focus-ring inline-flex items-center gap-2.5 rounded-sm ${
        inverse ? "text-white" : "text-[var(--ink)]"
      }`}
      href="/"
    >
      <span className="flex size-9 items-center justify-center rounded-full border border-current text-[var(--terracotta)]">
        <SparkleIcon className="size-[18px]" />
      </span>
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-[0.18em]">
          MOMENTA
        </span>
        <span
          className={`mt-1.5 block text-[11px] tracking-[0.17em] ${
            inverse ? "text-white/65" : "text-[var(--muted)]"
          }`}
        >
          MAKE YOUR MOMENTS UNFORGETTABLE.
        </span>
      </span>
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description: string;
  id?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--terracotta)] uppercase">
        {eyebrow}
      </p>
      <h2
        className="serif mt-3 text-[2.4rem] leading-[1.06] text-[var(--ink)] sm:text-[3.2rem]"
        id={id}
      >
        {title}
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
        {description}
      </p>
    </div>
  );
}

type ImageCardData = {
  title: string;
  image: string;
  imageAlt: string;
  href: string;
  id?: string;
};

function ImageCard({
  card,
  compact = false,
}: {
  card: ImageCardData;
  compact?: boolean;
}) {
  return (
    <Link
      aria-label={`Explore ${card.title}`}
      className={`group focus-ring relative block scroll-mt-28 overflow-hidden rounded-2xl bg-[#8e7064] ${
        compact ? "aspect-[1.7] sm:aspect-[2.1]" : "aspect-[1.15] sm:aspect-[1.2]"
      }`}
      href={card.href}
      id={card.id}
    >
      <span
        aria-label={card.imageAlt}
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.04]"
        role="img"
        style={{
          backgroundImage: `linear-gradient(180deg, rgb(31 26 24 / 2%) 20%, rgb(31 26 24 / 72%) 100%), url("${card.image}")`,
        }}
      />
      <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white sm:inset-x-5 sm:bottom-5">
        <span className="serif text-[1.45rem] leading-tight sm:text-[1.7rem]">
          {card.title}
        </span>
        <span className="mb-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-white/60 transition-colors group-hover:bg-white group-hover:text-[var(--ink)]">
          <ArrowIcon className="size-4" />
        </span>
      </span>
    </Link>
  );
}

const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "Celebrations", href: "/occasions" },
  { label: "Experiences", href: "/experiences" },
  { label: "Photography", href: "/photography" },
  { label: "Trips", href: "/trips" },
  { label: "Event Builder", href: "/#event-builder" },
  { label: "MOMENTA Originals", href: "/#originals" },
];

const mobileNavigation = [
  ...mainNavigation,
  { label: "Become a Partner", href: "/vendor/apply" },
];

function getDiscoveryCards(
  references: {
    domain: DiscoveryDomain;
    slug: string;
    id: string;
  }[],
): ImageCardData[] {
  return references.map((reference) => {
    const page = getDiscoveryPage(reference.domain, reference.slug);

    if (!page) {
      throw new Error(
        `Missing homepage discovery page: ${reference.domain}/${reference.slug}`,
      );
    }

    return {
      title: page.title,
      image: assignedImage("home", "categories", reference.domain, reference.slug),
      imageAlt: page.imageAlt,
      href: getDiscoveryPath(page.domain, page.slug),
      id: reference.id,
    };
  });
}

const occasionCards = getDiscoveryCards(homepageOccasionCards);
const experienceCards = getDiscoveryCards(homepageExperienceCards);
const tripCards = getDiscoveryCards(homepageTripCards);

const trustBenefits = [
  {
    title: "Occasion-led discovery",
    description: "Explore dedicated pages for the celebration you have in mind.",
    href: "/occasions",
  },
  {
    title: "Distinct vendor services",
    description: "Browse provider categories separately from occasions and experiences.",
    href: "/categories",
  },
  {
    title: "Photography discovery",
    description: "Explore specialties in the dedicated Photography & Videography hub.",
    href: "/photography",
  },
  {
    title: "Vendor applications",
    description: "Share your business details through the existing application.",
    href: "/vendor/apply",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--background)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-3.5 sm:px-8 lg:px-12">
          <BrandMark />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-3 text-[11px] text-[#61564f] xl:flex"
          >
            {mainNavigation.map((item) => (
              <Link
                className="focus-ring whitespace-nowrap rounded-sm hover:text-[var(--terracotta)]"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            ))}
          </nav>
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
        <details className="group border-t border-[var(--line)] px-5 py-2.5 xl:hidden">
          <summary className="discovery-summary focus-ring mx-auto flex min-h-9 max-w-[1440px] cursor-pointer list-none items-center justify-between rounded-sm text-xs font-medium text-[var(--ink)] sm:px-3">
            Browse MOMENTA
            <svg
              aria-hidden="true"
              className="size-4 transition-transform group-open:rotate-180"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
            >
              <path d="m7 10 5 5 5-5" />
            </svg>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="mx-auto grid max-w-[1440px] grid-cols-2 gap-1 pb-2 pt-2 sm:grid-cols-3 sm:px-3"
          >
            {mobileNavigation.map((item) => (
              <Link
                className="focus-ring flex min-h-10 items-center rounded-lg px-2 text-xs text-[#61564f] hover:bg-[#f1ebe4] hover:text-[var(--terracotta)]"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </header>

      <main>
        <section
          aria-labelledby="hero-title"
          className="bg-[#f0e9e1]"
          id="top"
        >
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12 lg:px-12 lg:py-20">
            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#d8cbbd] bg-white/70 px-3 py-2 text-[11px] font-semibold tracking-[0.1em] text-[#745244] sm:text-xs sm:tracking-[0.16em]">
                <span className="size-1.5 rounded-full bg-[var(--terracotta)]" />
                CELEBRATIONS, EXPERIENCES & JOURNEYS
              </p>
              <h1
                className="serif mt-6 max-w-[660px] text-[3.2rem] leading-[0.98] text-[var(--ink)] sm:text-[4.5rem] lg:text-[5.15rem]"
                id="hero-title"
              >
                Make Your Moments{" "}
                <span className="text-[var(--terracotta)]">Unforgettable.</span>
              </h1>
              <p className="mt-5 max-w-[500px] text-sm leading-7 text-[#71655d] sm:text-base">
                Discover thoughtful ideas for the moments that matter. Find
                celebrations, experiences and services to help you get started.
              </p>
              <DiscoverySearch />
              <p className="mt-5 text-[11px] font-medium tracking-[0.13em] text-[#806e62]">
                A BENGALURU-FIRST DISCOVERY MARKETPLACE
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
              <div
                aria-label="Illustrative image of an outdoor celebration"
                className="hero-photo relative min-h-[330px] overflow-hidden rounded-[38%_38%_22px_22px] bg-[#a98c77] sm:min-h-[450px] lg:min-h-[540px]"
                role="img"
                style={{
                  backgroundImage:
                    `linear-gradient(180deg, rgb(29 24 22 / 3%) 30%, rgb(29 24 22 / 52%) 100%), url('${assignedImage("home", "hero")}')`,
                }}
              >
                <div className="absolute inset-x-0 bottom-0 z-[1] px-6 pb-7 text-white sm:px-9 sm:pb-9">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-white/75">
                    DISCOVER. COMPARE. CELEBRATE.
                  </p>
                  <p className="serif mt-2 max-w-[330px] text-3xl leading-tight sm:text-4xl">
                    Begin with a moment worth remembering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="occasions-title"
          className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20"
          id="occasions"
        >
          <SectionHeading
            description="Find a starting point for the celebration you have in mind."
            eyebrow="WHAT ARE YOU CELEBRATING?"
            id="occasions-title"
            title="Explore Every Occasion"
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {occasionCards.map((card) => (
              <ImageCard card={card} key={card.title} />
            ))}
          </div>
        </section>

        <section
          aria-labelledby="experiences-title"
          className="border-y border-[var(--line)] bg-[#f2eee7]"
          id="experiences"
        >
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20">
            <SectionHeading
              description="Explore activity-led ideas for dates, outings and entertainment."
              eyebrow="WHAT WOULD YOU LOVE TO DO?"
              id="experiences-title"
              title="Explore Experiences"
            />
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {experienceCards.map((card) => (
                <ImageCard card={card} key={card.title} />
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 border-t border-[#ded5cb] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-[var(--muted)]">
                These pages share ideas; live experience listings and
                availability are not connected yet.
              </p>
              <Link
                className="focus-ring inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[var(--terracotta)] hover:text-[#642535]"
                href="/experiences"
              >
                Browse all experiences <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="restaurants-title"
          className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20"
          id="restaurants"
        >
          <SectionHeading
            description="Explore restaurant and café discoveries as they become available."
            eyebrow="A TABLE FOR EVERY OCCASION"
            id="restaurants-title"
            title="Popular Restaurants & Cafes"
          />
          <div className="mt-8 grid overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--paper)] md:grid-cols-[0.9fr_1.1fr]">
            <div
              aria-label="A warmly lit café dining room with wooden tables"
              className="relative min-h-[220px] bg-cover bg-center md:min-h-[300px]"
              role="img"
              style={{
                backgroundImage:
                  `linear-gradient(0deg, rgb(34 25 21 / 10%), rgb(34 25 21 / 10%)), url('${assignedImage("home", "restaurants")}')`,
              }}
            >
              <span className="absolute left-4 top-4 rounded-full border border-white/55 bg-[#211b18]/65 px-3 py-2 text-[10px] font-semibold tracking-[0.12em] text-white uppercase">
                Illustrative café photo
              </span>
            </div>
            <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-12">
              <p className="text-[11px] font-semibold tracking-[0.17em] text-[var(--terracotta)]">
                LISTINGS NOT CONNECTED
              </p>
              <h3 className="serif mt-3 text-3xl leading-tight text-[var(--ink)] sm:text-4xl">
                No restaurant or café listings to show just yet.
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-6 text-[var(--muted)]">
                The current catalog has no restaurant or café records, so we
                have not displayed business names, ratings or availability.
                Event catering is a separate service category if you need food
                for a gathering.
              </p>
              <Link
                className="focus-ring mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--terracotta)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#642535]"
                href="/categories/catering"
              >
                Browse event catering <ArrowIcon className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="events-title"
          className="px-5 pb-14 sm:px-8 sm:pb-18 lg:px-12 lg:pb-20"
          id="events"
        >
          <div className="relative mx-auto min-h-[340px] max-w-[1440px] overflow-hidden rounded-[26px] bg-[#482d32] sm:min-h-[390px]">
            <div
              aria-label="Illustrative image of a live event audience"
              className="absolute inset-0 bg-cover bg-center"
              role="img"
              style={{
                backgroundImage:
                  `linear-gradient(90deg, rgb(38 24 28 / 88%) 0%, rgb(38 24 28 / 64%) 55%, rgb(38 24 28 / 20%) 100%), url('${assignedImage("home", "events")}')`,
              }}
            />
            <div className="relative flex min-h-[340px] max-w-3xl flex-col justify-center px-6 py-10 sm:min-h-[390px] sm:px-10 lg:px-14">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#e5c4b8]">
                BENGALURU · ILLUSTRATIVE CATEGORY PREVIEW · NO LIVE EVENTS
              </p>
              <h2
                className="serif mt-4 text-4xl leading-[1.04] text-white sm:text-5xl lg:text-6xl"
                id="events-title"
              >
                Popular Events in Bengaluru
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
                Illustrative event-category inspiration only. No real event
                names, dates, venues or ticket listings are shown.
              </p>
              <ul
                aria-label="Event types"
                className="mt-6 flex flex-wrap gap-2"
              >
                {[
                  "Concerts",
                  "Exhibitions",
                  "Workshops",
                  "Live entertainment",
                  "Community events",
                ].map((eventType) => (
                  <li
                    className="rounded-full border border-white/35 bg-white/10 px-3 py-2 text-[11px] text-white"
                    key={eventType}
                  >
                    {eventType}
                  </li>
                ))}
              </ul>
              <Link
                className="focus-ring mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/60 px-5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#392b29]"
                href="/experiences/live-music"
              >
                Explore live entertainment ideas <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="more-discoveries-title"
          className="border-y border-[var(--line)] bg-[#f2eee7]"
        >
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20">
            <SectionHeading
              description="Continue to the separate photography and trip-planning discovery hubs."
              eyebrow="A LITTLE FURTHER"
              id="more-discoveries-title"
              title="More to Discover"
            />
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <article
                className="scroll-mt-28 rounded-[22px] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-8"
                id="photography"
              >
                <p className="text-[11px] font-semibold tracking-[0.17em] text-[var(--terracotta)]">
                  PHOTOGRAPHY & VIDEOGRAPHY
                </p>
                <h3 className="serif mt-3 text-3xl text-[var(--ink)]">
                  Keep the moments that matter.
                </h3>
                <ul
                  aria-label="Photography specialties"
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {photoTopicSlugs.slice(0, 8).map(({ label, slug }) => (
                    <li
                      className="rounded-full border border-[#e2d4c8] px-3 py-2 text-[11px] text-[#61564f]"
                      key={slug}
                    >
                      <Link className="focus-ring rounded-sm" href={`/photography/${slug}`}>{label}</Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
                  Explore illustrative portfolios and example coverage options by specialty.
                </p>
                <Link
                  className="focus-ring mt-6 inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[var(--terracotta)] hover:text-[#642535]"
                  href="/photography"
                >
                  Explore photography specialties <ArrowIcon />
                </Link>
              </article>
              <article
                className="scroll-mt-28 rounded-[22px] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-8"
                id="trips"
              >
                <p className="text-[11px] font-semibold tracking-[0.17em] text-[var(--terracotta)]">
                  TRIPS & ADVENTURES
                </p>
                <h3 className="serif mt-3 text-3xl text-[var(--ink)]">
                  The journey is yours.
                </h3>
                <ul
                  aria-label="Trip and adventure topics"
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {tripTopicSlugs.slice(0, 8).map(({ label, slug }) => (
                    <li
                      className="rounded-full border border-[#e2d4c8] px-3 py-2 text-[11px] text-[#61564f]"
                      key={slug}
                    >
                      <Link className="focus-ring rounded-sm" href={`/trips/${slug}`}>{label}</Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs leading-6 text-[var(--muted)]">
                  Browse illustrative stays and trip experiences; no booking or travel availability is confirmed.
                </p>
                <div className="mt-5">
                  {tripCards.map((card) => (
                    <ImageCard card={card} compact key={card.title} />
                  ))}
                </div>
                <Link
                  className="focus-ring mt-4 inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[var(--terracotta)] hover:text-[#642535]"
                  href="/trips"
                >
                  Explore trip planning <ArrowIcon />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="trust-title"
          className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20"
        >
          <SectionHeading
            description="Useful ways to get started with the features available today."
            eyebrow="A THOUGHTFUL PLACE TO BEGIN"
            id="trust-title"
            title="Explore with clarity"
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustBenefits.map((benefit, index) => (
              <li
                className="rounded-2xl"
                key={benefit.title}
              >
                <Link
                  aria-label={`Explore ${benefit.title}`}
                  className="focus-ring group block h-full rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 transition-colors hover:border-[#c5aa99]"
                  href={benefit.href}
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#f2e7e1] text-sm font-semibold text-[var(--terracotta)]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-[var(--ink)]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-[var(--muted)]">
                    {benefit.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[var(--terracotta)]">
                    Explore <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-label="MOMENTA planning features"
          className="mx-auto grid max-w-[1440px] gap-4 px-5 pb-14 sm:grid-cols-2 sm:px-8 sm:pb-18 lg:px-12 lg:pb-20"
        >
          <article
            className="scroll-mt-28 rounded-[22px] bg-[#392b29] p-6 text-white sm:p-8"
            id="event-builder"
          >
            <p className="text-[11px] font-semibold tracking-[0.17em] text-[#e1c4ad]">
              EVENT BUILDER · COMING SOON
            </p>
            <h2 className="serif mt-3 text-3xl leading-tight sm:text-4xl">
              Many details. One clear plan.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/65">
              Planning tools are in development and are not available yet.
            </p>
            <Link
              className="focus-ring mt-5 inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-white hover:text-[#e1c4ad]"
              href="/occasions"
            >
              Explore celebrations in the meantime <ArrowIcon />
            </Link>
          </article>
          <article
            className="scroll-mt-28 rounded-[22px] bg-[#ead9ca] p-6 text-[var(--ink)] sm:p-8"
            id="originals"
          >
            <p className="text-[11px] font-semibold tracking-[0.17em] text-[#85533f]">
              CURATED EXPERIENCES · COMING SOON
            </p>
            <h2 className="serif mt-3 text-3xl leading-tight sm:text-4xl">
              MOMENTA Originals
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#76665c]">
              Curated plans are in development. No MOMENTA Originals packages
              are available yet; explore individual discovery pages for
              inspiration instead.
            </p>
            <ul
              aria-label="Related discovery inspiration"
              className="mt-5 flex flex-wrap gap-2"
            >
              {[
                { label: "Candlelight Dinner", href: "/experiences/candlelight-dinner" },
                { label: "Live Music", href: "/experiences/live-music" },
                { label: "Weekend Getaways", href: "/trips/weekend-getaways" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    className="focus-ring inline-flex min-h-10 items-center rounded-full border border-[#cbb5a7] px-3 text-xs font-medium text-[#59443b] transition-colors hover:bg-white/60"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-5 text-[#76665c]">
              These are standalone discovery pages, not curated Originals
              offers.
            </p>
          </article>
        </section>

        <section
          aria-labelledby="partner-title"
          className="border-y border-[#e8d8ca] bg-[#e8d8ca]"
          id="partner"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-12 lg:px-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.19em] text-[#85533f]">
                VENDOR APPLICATIONS
              </p>
              <h2
                className="serif mt-3 text-3xl leading-tight text-[var(--ink)] sm:text-4xl"
                id="partner-title"
              >
                Bring your business to MOMENTA.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#76665c]">
                Share your business details through the existing vendor
                application. Submitting an application does not guarantee a
                listing.
              </p>
            </div>
            <Link
              className="focus-ring inline-flex min-h-12 w-fit shrink-0 items-center justify-center gap-3 rounded-full bg-[var(--ink)] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#59443b]"
              href="/vendor/apply"
            >
              Start vendor application <ArrowIcon />
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-[#2e2723] text-white" id="footer">
        <div className="mx-auto grid max-w-[1440px] gap-9 px-5 py-10 sm:grid-cols-2 sm:px-8 sm:py-12 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-12 lg:px-12">
          <div id="about">
            <BrandMark inverse />
            <p className="mt-5 max-w-[290px] text-xs leading-6 text-white/60">
              A considered way to discover celebrations, experiences,
              photography and travel ideas. Starting in Bengaluru.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-white">Discover</h2>
            <ul className="mt-4 space-y-3 text-xs text-white/65">
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/occasions">Celebrations</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/experiences">Experiences</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/photography">Photography</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/trips">Trips</Link></li>
              {vendorServiceCategories.map((category) => (
                <li key={category.href}>
                  <Link
                    className="focus-ring rounded-sm hover:text-white"
                    href={category.href}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-white">Plan with MOMENTA</h2>
            <ul className="mt-4 space-y-3 text-xs text-white/65">
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/#event-builder">Event Builder</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/#originals">MOMENTA Originals</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/vendor/apply">Become a Partner</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-white">Account & information</h2>
            <ul className="mt-4 space-y-3 text-xs text-white/65">
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/login">Login</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/signup">Create an account</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="#about">About Us</Link></li>
              <li><span>Help · Coming soon</span></li>
              <li><span>FAQs · Coming soon</span></li>
              <li><span>Terms · Coming soon</span></li>
              <li><span>Privacy · Coming soon</span></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="#contact">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-5 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <p>© 2026 MOMENTA. Make Your Moments Unforgettable.</p>
            <p id="footer-resources">
              Help, FAQs, Terms and Privacy pages are coming soon. Official
              social links are not configured yet.
            </p>
            <p id="contact">
              No public email address or phone contact is configured yet.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
