import Link from "next/link";
import VendorEnquiryForm from "@/components/vendor-enquiry-form";
import type { VendorProfile } from "@/data/vendors";

const currency = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

function priceUnit(pricingModel: string) {
  return pricingModel.replace(/^per\s+/, "");
}

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div>
      <p className="text-[9px] font-semibold tracking-[0.18em] text-[var(--terracotta)] uppercase">
        {eyebrow}
      </p>
      <h2
        className="serif mt-2 text-3xl leading-tight text-[var(--ink)] sm:text-4xl"
        id={id}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function DemoPhoto({
  image,
  imageAlt,
  className = "",
}: {
  image: string;
  imageAlt: string;
  className?: string;
}) {
  return (
    <div
      aria-label={imageAlt}
      className={`relative overflow-hidden bg-[#e8dfd3] bg-cover bg-center ${className}`}
      role="img"
      style={{ backgroundImage: `url("${image}")` }}
    />
  );
}

function IncludedList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li
          className="flex items-start gap-2.5 text-xs leading-5 text-[#665b54]"
          key={item}
        >
          <span
            aria-hidden="true"
            className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#edf1e9] text-[10px] font-semibold text-[#61775f]"
          >
            ✓
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function SimilarVendorCard({ vendor }: { vendor: VendorProfile }) {
  return (
    <Link
      className="focus-ring group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(61,43,34,0.09)]"
      href={`/vendors/${vendor.slug}`}
    >
      <DemoPhoto
        className="aspect-[1.7] transition-transform duration-500 group-hover:scale-[1.02]"
        image={vendor.image}
        imageAlt={vendor.imageAlt}
      />
      <div className="p-4">
        <p className="text-[9px] font-semibold tracking-[0.15em] text-[var(--terracotta)] uppercase">
          DEMO · {vendor.category}
        </p>
        <h3 className="mt-2 text-sm font-semibold text-[var(--ink)]">
          {vendor.name}
        </h3>
        <p className="mt-1 text-[11px] text-[var(--muted)]">
          {vendor.location} · ★ {vendor.rating.toFixed(1)}
        </p>
      </div>
    </Link>
  );
}

export default function VendorDetailPage({
  vendor,
  similarVendors,
}: {
  vendor: VendorProfile;
  similarVendors: VendorProfile[];
}) {
  const gallery = vendor.gallery.slice(0, 4);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="border-b border-[var(--line)] bg-[var(--background)]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-5 px-5 py-4 sm:px-8 lg:px-12 lg:py-5">
          <Link
            aria-label="EVENTORA home"
            className="focus-ring inline-flex items-center gap-2.5 rounded-sm text-[var(--ink)]"
            href="/"
          >
            <span className="flex size-9 items-center justify-center rounded-full border border-current text-[var(--terracotta)]">
              <span aria-hidden="true" className="text-lg">✳</span>
            </span>
            <span className="leading-none">
              <span className="block text-[15px] font-semibold tracking-[0.18em]">
                EVENTORA
              </span>
              <span className="mt-1.5 block text-[9px] tracking-[0.17em] text-[var(--muted)]">
                DISCOVER. COMPARE. CELEBRATE.
              </span>
            </span>
          </Link>
          <Link
            className="focus-ring inline-flex min-h-10 items-center rounded-full border border-[var(--line)] px-4 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[#d1b3a3] hover:text-[var(--terracotta)]"
            href={`/categories/${vendor.categorySlug}`}
          >
            ← <span className="ml-2 hidden sm:inline">Back to {vendor.category}</span>
            <span className="ml-2 sm:hidden">Listings</span>
          </Link>
        </div>
      </header>

      <main className="pb-28">
        <div className="mx-auto max-w-[1320px] px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
            <Link
              className="focus-ring rounded-sm hover:text-[var(--terracotta)]"
              href="/"
            >
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <Link
              className="focus-ring rounded-sm hover:text-[var(--terracotta)]"
              href={`/categories/${vendor.categorySlug}`}
            >
              {vendor.category}
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-[var(--ink)]">
              {vendor.name}
            </span>
          </nav>

          <section aria-label={`${vendor.name} image gallery`} className="mt-5">
            <div className="grid gap-2.5 md:grid-cols-4 md:grid-rows-2">
              <div className="relative min-h-[260px] overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 md:min-h-[440px]">
                <DemoPhoto
                  className="absolute inset-0"
                  image={gallery[0].image}
                  imageAlt={gallery[0].imageAlt}
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[var(--ink)]">
                  DEMO PORTFOLIO
                </span>
              </div>
              {gallery.slice(1).map((photo) => (
                <DemoPhoto
                  className="min-h-[150px] rounded-2xl md:min-h-0"
                  image={photo.image}
                  imageAlt={photo.imageAlt}
                  key={photo.image}
                />
              ))}
            </div>
          </section>

          <div className="mt-8 grid gap-9 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
            <div className="min-w-0 space-y-10 sm:space-y-12">
              <section aria-labelledby="vendor-title">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#f0e2d9] px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[#81533f]">
                    DEMO LISTING
                  </span>
                  <span className="rounded-full border border-[var(--line)] px-3 py-1.5 text-[9px] font-medium tracking-[0.08em] text-[var(--muted)]">
                    FICTIONAL PROFILE
                  </span>
                </div>
                <h1
                  className="serif mt-4 text-4xl leading-[1.04] text-[var(--ink)] sm:text-5xl lg:text-[3.7rem]"
                  id="vendor-title"
                >
                  {vendor.name}
                </h1>
                <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-[var(--terracotta)] uppercase">
                  {vendor.category}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true">⌖</span>
                    {vendor.location}, India
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true" className="text-[#b47b39]">★</span>
                    <strong className="text-[var(--ink)]">
                      {vendor.rating.toFixed(1)}
                    </strong>
                    <span>demo rating</span>
                  </span>
                  {vendor.guestCapacity ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span aria-hidden="true">♧</span>
                      Up to {vendor.guestCapacity} guests
                    </span>
                  ) : null}
                </div>
              </section>

              <section aria-labelledby="about-title">
                <SectionHeading
                  eyebrow="A LITTLE ABOUT"
                  id="about-title"
                  title="The story"
                />
                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#6f645d]">
                  {vendor.about}
                </p>
                <p className="mt-3 text-[10px] leading-5 text-[var(--muted)]">
                  This description is fictional and provided for product
                  demonstration only.
                </p>
              </section>

              <section aria-labelledby="services-title">
                <SectionHeading
                  eyebrow="WHAT THEY OFFER"
                  id="services-title"
                  title="Services & amenities"
                />
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">
                      Services
                    </h3>
                    <IncludedList items={vendor.services} />
                  </div>
                  <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">
                      Amenities & details
                    </h3>
                    <IncludedList items={vendor.amenities} />
                  </div>
                </div>
              </section>

              <section aria-labelledby="packages-title">
                <SectionHeading
                  eyebrow="OPTIONS TO EXPLORE"
                  id="packages-title"
                  title="Packages"
                  description="Illustrative starting points only. Final scope and pricing would depend on your event."
                />
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {vendor.packages.map((vendorPackage, index) => (
                    <article
                      className={`rounded-2xl border p-5 ${
                        index === 1
                          ? "border-[#c89d86] bg-[#f8f0ea]"
                          : "border-[var(--line)] bg-[var(--paper)]"
                      }`}
                      key={vendorPackage.name}
                    >
                      {index === 1 ? (
                        <span className="text-[9px] font-semibold tracking-[0.15em] text-[var(--terracotta)]">
                          SIGNATURE
                        </span>
                      ) : null}
                      <h3 className="mt-2 text-sm font-semibold text-[var(--ink)]">
                        {vendorPackage.name}
                      </h3>
                      <p className="mt-2 min-h-10 text-xs leading-5 text-[var(--muted)]">
                        {vendorPackage.description}
                      </p>
                      <p className="mt-4 text-lg font-semibold text-[var(--ink)]">
                        ₹{currency.format(vendorPackage.price)}
                      </p>
                      <p className="mt-0.5 text-[10px] text-[var(--muted)]">
                        / {priceUnit(vendor.pricingModel)}
                      </p>
                      <IncludedList items={vendorPackage.inclusions} />
                    </article>
                  ))}
                </div>
              </section>

              <section aria-labelledby="policies-title">
                <SectionHeading
                  eyebrow="BEFORE YOU PLAN"
                  id="policies-title"
                  title="Booking & cancellation"
                />
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <article className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">
                      Booking policy
                    </h3>
                    <p className="mt-3 text-xs leading-6 text-[var(--muted)]">
                      {vendor.bookingPolicy}
                    </p>
                  </article>
                  <article className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">
                      Cancellation policy
                    </h3>
                    <p className="mt-3 text-xs leading-6 text-[var(--muted)]">
                      {vendor.cancellationPolicy}
                    </p>
                  </article>
                </div>
              </section>
            </div>

            <aside className="hidden self-start lg:sticky lg:top-6 lg:block">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 soft-shadow">
                <p className="text-[9px] font-semibold tracking-[0.16em] text-[var(--terracotta)]">
                  DEMO STARTING PRICE
                </p>
                <p className="mt-3 text-2xl font-semibold text-[var(--ink)]">
                  ₹{currency.format(vendor.price)}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  / {priceUnit(vendor.pricingModel)}
                </p>
                <div className="my-5 border-t border-[var(--line)]" />
                <dl className="space-y-3 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--muted)]">Category</dt>
                    <dd className="text-right font-medium text-[var(--ink)]">
                      {vendor.category}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--muted)]">Demo rating</dt>
                    <dd className="font-medium text-[var(--ink)]">
                      ★ {vendor.rating.toFixed(1)}
                    </dd>
                  </div>
                  {vendor.guestCapacity ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-[var(--muted)]">Capacity</dt>
                      <dd className="font-medium text-[var(--ink)]">
                        {vendor.guestCapacity} guests
                      </dd>
                    </div>
                  ) : null}
                </dl>
                <a
                  className="focus-ring mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--terracotta)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#843c2b]"
                  href="#request-quote"
                >
                  Request a Quote <span aria-hidden="true" className="ml-2">→</span>
                </a>
                <p className="mt-3 text-center text-[10px] leading-5 text-[var(--muted)]">
                  No booking or payment takes place on EVENTORA.
                </p>
              </div>
            </aside>
          </div>

          {similarVendors.length ? (
            <section aria-labelledby="similar-title" className="mt-12 sm:mt-16">
              <SectionHeading
                eyebrow="MORE TO DISCOVER"
                id="similar-title"
                title="Similar vendors"
                description={`A few more fictional ${vendor.category.toLowerCase()} listings to explore.`}
              />
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {similarVendors.map((similarVendor) => (
                  <SimilarVendorCard
                    key={similarVendor.slug}
                    vendor={similarVendor}
                  />
                ))}
              </div>
            </section>
          ) : null}

          <section
            aria-labelledby="request-quote-title"
            className="mx-auto mt-12 max-w-3xl scroll-mt-8 sm:mt-16"
            id="request-quote"
          >
            <VendorEnquiryForm vendorName={vendor.name} />
          </section>

          <p className="mx-auto mt-8 max-w-3xl text-center text-[10px] leading-5 text-[var(--muted)]">
            All vendor details on this page—including images, packages,
            services, amenities, prices, ratings and policies—are fictional
            demo content. The quote form does not send or store information.
          </p>
        </div>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--paper)]/95 px-4 py-3 shadow-[0_-8px_28px_rgba(61,43,34,0.08)] backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 lg:px-4">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[var(--ink)]">
              {vendor.name}
            </p>
            <p className="mt-0.5 text-[10px] text-[var(--muted)]">
              From ₹{currency.format(vendor.price)} /{" "}
              {priceUnit(vendor.pricingModel)}
            </p>
          </div>
          <a
            className="focus-ring inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[var(--terracotta)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#843c2b] sm:px-6"
            href="#request-quote"
          >
            Request a Quote <span aria-hidden="true" className="ml-2">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
