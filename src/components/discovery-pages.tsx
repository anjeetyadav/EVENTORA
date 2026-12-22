import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import AuthNavigation from "@/components/auth-navigation";
import {
  getDiscoveryIndexPath,
  getDiscoveryPage,
  getDiscoveryPath,
  type DiscoveryPageData,
} from "@/data/customer-discovery";
import { categories } from "@/data/categories";
import { assignedImage } from "@/data/image-assignments";
import {
  photographySpecialties,
  tripTopics,
  vendorServiceCategories,
} from "@/data/discovery";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Celebrations", href: "/occasions" },
  { label: "Experiences", href: "/experiences" },
  { label: "Photography", href: "/photography" },
  { label: "Trips", href: "/trips" },
  { label: "Event Builder", href: "/#event-builder" },
  { label: "MOMENTA Originals", href: "/#originals" },
];

function DiscoveryBrand() {
  return (
    <Link
      aria-label="MOMENTA home"
      className="focus-ring rounded-sm text-[var(--ink)]"
      href="/"
    >
      <span className="block text-[15px] font-semibold tracking-[0.18em]">
        MOMENTA
      </span>
      <span className="mt-1 block text-[9px] tracking-[0.16em] text-[var(--muted)]">
        MAKE YOUR MOMENTS UNFORGETTABLE.
      </span>
    </Link>
  );
}

export function DiscoverySiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--background)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-3.5 sm:px-8 lg:px-12">
          <DiscoveryBrand />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-3 text-[11px] text-[#61564f] xl:flex"
          >
            {navigation.map((item) => (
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
            <span aria-hidden="true" className="text-[var(--terracotta)]">
              +
            </span>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="mx-auto grid max-w-[1440px] grid-cols-2 gap-1 pb-2 pt-2 sm:grid-cols-3 sm:px-3"
          >
            {navigation.map((item) => (
              <Link
                className="focus-ring flex min-h-10 items-center rounded-lg px-2 text-xs text-[#61564f] hover:bg-[#f1ebe4] hover:text-[var(--terracotta)]"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            ))}
            <Link
              className="focus-ring flex min-h-10 items-center rounded-lg px-2 text-xs text-[#61564f] hover:bg-[#f1ebe4] hover:text-[var(--terracotta)]"
              href="/vendor/apply"
            >
              Become a Partner
            </Link>
          </nav>
        </details>
      </header>

      <main>{children}</main>

      <footer className="bg-[#2e2723] text-white">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-9 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.2fr_1fr_1.4fr] lg:px-12">
          <div>
            <Link
              aria-label="MOMENTA home"
              className="focus-ring rounded-sm text-sm font-semibold tracking-[0.18em] text-white"
              href="/"
            >
              MOMENTA
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-6 text-white/60">
              A considered way to discover celebrations, experiences,
              photography and travel ideas. Starting in Bengaluru.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold">Discover</h2>
            <ul className="mt-3 space-y-2 text-xs text-white/65">
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/occasions">Celebrations</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/experiences">Experiences</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/photography">Photography</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/trips">Trips & Adventures</Link></li>
              {vendorServiceCategories.map((category) => (
                <li key={category.href}>
                  <Link className="focus-ring rounded-sm hover:text-white" href={category.href}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold">MOMENTA</h2>
            <ul className="mt-3 space-y-2 text-xs text-white/65">
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/#event-builder">Event Builder · Coming soon</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/#originals">MOMENTA Originals · Coming soon</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/vendor/apply">Become a Partner</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/login">Login</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/signup">Create an account</Link></li>
              <li><Link className="focus-ring rounded-sm hover:text-white" href="/#footer-resources">About, Help, FAQs, Terms & Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-[1440px] px-5 py-4 text-[11px] text-white/50 sm:px-8 lg:px-12">
            © 2026 MOMENTA. Demo listings are illustrative and not available for actual booking.
          </p>
        </div>
      </footer>
    </div>
  );
}

function PageEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--terracotta)] uppercase">
      {children}
    </p>
  );
}

function DiscoveryCard({ page }: { page: DiscoveryPageData }) {
  return (
    <Link
      className="group focus-ring overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] transition-transform hover:-translate-y-0.5"
      href={getDiscoveryPath(page.domain, page.slug)}
    >
      <div className="relative aspect-[1.45] overflow-hidden bg-[#a98c77]">
        <Image
          alt={page.imageAlt}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          src={assignedImage("discovery-index", page.domain, page.slug)}
        />
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="serif text-xl leading-tight text-[var(--ink)] sm:text-2xl">
          {page.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-xs leading-5 text-[var(--muted)]">
          {page.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[var(--terracotta)]">
          Explore this page <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

export function DiscoveryIndexPage({
  domain,
  pages,
  title,
  description,
  note,
  crossLink,
}: {
  domain: "occasion" | "experience";
  pages: DiscoveryPageData[];
  title: string;
  description: string;
  note: string;
  crossLink: { label: string; href: string; description: string };
}) {
  return (
    <DiscoverySiteShell>
      <section className="bg-[#f0e9e1]">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
            <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href="/">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-[var(--ink)]">{title}</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <PageEyebrow>{domain === "occasion" ? "CELEBRATIONS" : "ACTIVITIES & OUTINGS"}</PageEyebrow>
            <h1 className="serif mt-3 text-4xl leading-[1.04] text-[var(--ink)] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              {description}
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <DiscoveryCard key={`${page.domain}-${page.slug}`} page={page} />
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[#f2eee7] p-5 sm:p-7">
          <h2 className="serif text-2xl text-[var(--ink)]">{crossLink.label}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
            {crossLink.description}
          </p>
          <Link
            className="focus-ring mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--terracotta)] px-5 text-xs font-semibold text-white hover:bg-[#843c2b]"
            href={crossLink.href}
          >
            Explore {crossLink.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="mt-6 text-xs leading-5 text-[var(--muted)]">{note}</p>
      </section>
    </DiscoverySiteShell>
  );
}

export function DiscoveryJourneyPage({ page }: { page: DiscoveryPageData }) {
  const indexPath = getDiscoveryIndexPath(page.domain);
  const domainLabel =
    page.domain === "occasion"
      ? "OCCASION DISCOVERY"
      : page.domain === "experience"
        ? "EXPERIENCE DISCOVERY"
        : "TRIPS & ADVENTURES";
  const resolvedRelated = page.related.map((reference) => {
    const relatedPage = getDiscoveryPage(reference.domain, reference.slug);

    if (!relatedPage) {
      throw new Error(
        `Missing related discovery page: ${reference.domain}/${reference.slug}`,
      );
    }

    return {
      ...reference,
      href: getDiscoveryPath(reference.domain, reference.slug),
    };
  });

  return (
    <DiscoverySiteShell>
      <section className="bg-[#f0e9e1]">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-[1fr_0.88fr] lg:items-center lg:gap-12 lg:px-12 lg:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
              <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href="/">Home</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href={indexPath}>
                {page.domain === "occasion" ? "Celebrations" : page.domain === "experience" ? "Experiences" : "Trips"}
              </Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span aria-current="page" className="text-[var(--ink)]">{page.title}</span>
            </nav>
            <PageEyebrow>{domainLabel}</PageEyebrow>
            <h1 className="serif mt-3 text-4xl leading-[1.04] text-[var(--ink)] sm:text-5xl lg:text-6xl">
              {page.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              {page.description}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#61564f]">
              {page.introduction}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--terracotta)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#843c2b]"
                href="#planning-ideas"
              >
                Explore ideas <span aria-hidden="true">↓</span>
              </Link>
              {page.serviceSuggestions?.length ? (
                <Link
                  className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d9c7bc] px-5 text-xs font-semibold text-[var(--terracotta)] transition-colors hover:bg-[#f5ede7]"
                  href="#service-suggestions"
                >
                  See service ideas
                </Link>
              ) : null}
              <Link
                className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d9c7bc] px-5 text-xs font-semibold text-[var(--terracotta)] transition-colors hover:bg-[#f5ede7]"
                href={indexPath}
              >
                Browse {page.domain === "occasion" ? "celebrations" : page.domain === "experience" ? "experiences" : "trip ideas"}
              </Link>
              <button
                aria-describedby="enquiry-availability"
                className="inline-flex min-h-11 cursor-not-allowed items-center rounded-full border border-[var(--line)] px-5 text-xs font-semibold text-[var(--muted)]"
                disabled
                type="button"
              >
                Enquiries coming soon
              </button>
            </div>
          </div>
          <div className="relative aspect-[1.2] min-h-[250px] overflow-hidden rounded-[24px] bg-[#a98c77] shadow-[0_20px_55px_rgba(54,39,32,0.12)] sm:aspect-[1.35] lg:aspect-[1.08]">
            <Image
              alt={page.imageAlt}
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              src={assignedImage("discovery", page.domain, page.slug, "hero")}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#211b18]/50 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12"
        id="planning-ideas"
      >
        <div className="max-w-2xl">
          <PageEyebrow>THOUGHTFUL STARTING POINTS</PageEyebrow>
          <h2 className="serif mt-3 text-3xl leading-tight text-[var(--ink)] sm:text-4xl">
            Ideas for {page.title.toLowerCase()}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            Planning suggestions only. These are not provider listings, packages or confirmed offers.
          </p>
        </div>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {page.ideas.map((idea, index) => (
            <li
              className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5"
              key={idea.title}
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-[#f2e7e1] text-xs font-semibold text-[var(--terracotta)]">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-sm font-semibold text-[var(--ink)]">{idea.title}</h3>
              <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{idea.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      {page.serviceSuggestions?.length ? (
        <section
          className="border-t border-[var(--line)] bg-[var(--paper)]"
          id="service-suggestions"
        >
          <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
            <div className="max-w-2xl">
              <PageEyebrow>SERVICE IDEAS</PageEyebrow>
              <h2 className="serif mt-3 text-3xl leading-tight text-[var(--ink)] sm:text-4xl">
                Services to consider
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                A starting checklist for {page.title.toLowerCase()}. These are planning prompts, not provider listings or confirmed availability.
              </p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {page.serviceSuggestions.map((suggestion) => (
                <li
                  className="flex min-h-16 items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--background)] px-5 py-4 text-sm font-medium text-[var(--ink)]"
                  key={suggestion}
                >
                  <span aria-hidden="true" className="text-[var(--terracotta)]">✦</span>
                  {suggestion}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="border-y border-[var(--line)] bg-[#f2eee7]">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-12">
          <div>
            <PageEyebrow>LISTINGS NOT CONNECTED</PageEyebrow>
            <h2 className="serif mt-3 text-3xl leading-tight text-[var(--ink)]">
              No listings connected to {page.title} just yet.
            </h2>
          </div>
          <div className="rounded-2xl border border-dashed border-[#d8cbbd] bg-[var(--paper)] p-5 sm:p-7">
            <p className="text-sm leading-6 text-[var(--muted)]">
              This preview does not load live {page.domain} listings or listing-to-taxonomy matches. We will not fill this page with unrelated services, invented packages, ratings or availability.
            </p>
            <p className="mt-3 text-xs leading-5 text-[var(--muted)]" id="enquiry-availability">
              Customer enquiry requests are not connected yet. Search filters and enquiry actions can be enabled when matching live inventory and a real request flow are available.
            </p>
            <Link
              className="focus-ring mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-[#d9c7bc] px-4 text-xs font-semibold text-[var(--terracotta)] transition-colors hover:bg-[#f5ede7]"
              href={indexPath}
            >
              Explore more {page.domain === "occasion" ? "celebrations" : page.domain === "experience" ? "experiences" : "trip ideas"}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {resolvedRelated.length > 0 ? (
        <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
          <PageEyebrow>KEEP EXPLORING</PageEyebrow>
          <h2 className="serif mt-3 text-3xl text-[var(--ink)] sm:text-4xl">
            Related discovery paths
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {resolvedRelated.map((reference) => (
              <li key={`${reference.domain}-${reference.slug}`}>
                <Link
                  className="focus-ring flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--paper)] px-5 py-4 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[#c5aa99] hover:text-[var(--terracotta)]"
                  href={reference.href}
                >
                  {reference.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </DiscoverySiteShell>
  );
}

export function PhotographyDiscoveryPage() {
  return (
    <DiscoverySiteShell>
      <section className="bg-[#f0e9e1]">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
            <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href="/">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-[var(--ink)]">Photography</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <PageEyebrow>DEDICATED DISCOVERY HUB</PageEyebrow>
            <h1 className="serif mt-3 text-4xl leading-[1.04] text-[var(--ink)] sm:text-5xl lg:text-6xl">
              Photography & Videography
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              Explore creative specialties separately from vendor service categories. The specialties below are discovery topics, not live photographer listings.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <h2 className="serif text-3xl text-[var(--ink)] sm:text-4xl">Browse photography specialties</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {photographySpecialties.map((specialty) => (
            <li
              className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 text-sm font-medium text-[var(--ink)]"
              key={specialty}
            >
              {specialty}
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-2xl border border-dashed border-[#d8cbbd] bg-[#f2eee7] p-5 sm:p-7">
          <PageEyebrow>LISTINGS NOT CONNECTED</PageEyebrow>
          <h2 className="serif mt-3 text-2xl text-[var(--ink)] sm:text-3xl">
            No live photography specialty listings are shown here.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--muted)]">
            The current preview does not load photographer matches by specialty. The separate vendor-service photography route remains available and clearly marks its existing sample listings as fictional demo data.
          </p>
          <Link
            className="focus-ring mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--terracotta)] px-5 text-xs font-semibold text-white hover:bg-[#843c2b]"
            href="/categories/photography"
          >
            Open photography vendor-service catalog <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </DiscoverySiteShell>
  );
}

export function VendorServicesIndexPage() {
  return (
    <DiscoverySiteShell>
      <section className="bg-[#f0e9e1]">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
            <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href="/">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-[var(--ink)]">Vendor Services</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <PageEyebrow>PROVIDER CAPABILITIES</PageEyebrow>
            <h1 className="serif mt-3 text-4xl leading-[1.04] text-[var(--ink)] sm:text-5xl lg:text-6xl">
              Browse Vendor Services
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              These categories describe what a provider offers. They remain separate from occasions, experiences, photography specialties and trips.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                className="focus-ring block h-full rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 transition-colors hover:border-[#c5aa99]"
                href={`/categories/${category.slug}`}
              >
                <h2 className="serif text-2xl text-[var(--ink)]">{category.name}</h2>
                <p className="mt-2 text-xs leading-5 text-[var(--muted)]">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[var(--terracotta)]">
                  Browse service category <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs leading-5 text-[var(--muted)]">
          Existing service-category pages identify their sample listings as fictional design examples. They are not real providers, prices, ratings or current offers.
        </p>
      </section>
    </DiscoverySiteShell>
  );
}

export function TripsDiscoveryPage() {
  const weekendGetaway = getDiscoveryPage("trip", "weekend-getaways");

  if (!weekendGetaway) {
    throw new Error("Missing weekend-getaways trip discovery page.");
  }

  return (
    <DiscoverySiteShell>
      <section className="bg-[#f0e9e1]">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
            <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href="/">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-[var(--ink)]">Trips & Adventures</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <PageEyebrow>DEDICATED TRIP-PLANNING DOMAIN</PageEyebrow>
            <h1 className="serif mt-3 text-4xl leading-[1.04] text-[var(--ink)] sm:text-5xl lg:text-6xl">
              Trips & Adventures
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              Trip ideas need destination, travel-window and traveller details. They are kept separate from occasion and experience listings.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr]">
          <DiscoveryCard page={weekendGetaway} />
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 sm:p-7">
            <h2 className="serif text-2xl text-[var(--ink)]">Trip topics</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {tripTopics.map((topic) => (
                <li
                  className="rounded-full border border-[#e2d4c8] px-3 py-2 text-xs text-[#61564f]"
                  key={topic}
                >
                  {topic}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-5 text-[var(--muted)]">
              These are planning topics only. Trip inventory, availability, quotes and booking are not connected in this preview.
            </p>
          </div>
        </div>
      </section>
    </DiscoverySiteShell>
  );
}
