import Image from "next/image";
import Link from "next/link";
import { DiscoverySiteShell } from "@/components/discovery-pages";
import MarketplaceListingGrid from "@/components/marketplace-listing-grid";
import {
  getMarketplaceCollection,
  type MarketplaceCollection,
  type MarketplaceListing,
  type MarketplaceLink,
  type MarketplacePackage,
} from "@/data/marketplace";
import { assignedImage } from "@/data/image-assignments";

const currency = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

const MARKETPLACE_CARD_IMAGE_SIZES =
  "(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(50vw - 2.5rem), min(437px, calc(33.333vw - 2.667rem))";

const MARKETPLACE_FULL_WIDTH_IMAGE_SIZES =
  "(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(100vw - 4rem), min(1344px, calc(100vw - 6rem))";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-semibold tracking-[0.18em] text-[var(--terracotta)] uppercase">
      {children}
    </p>
  );
}

function DemoNotice() {
  return (
    <p className="rounded-xl border border-[#e7d6c9] bg-[#f7efe8] px-4 py-3 text-xs leading-5 text-[#6e584d]">
      <strong>DEMO CONTENT.</strong> Illustrative listing for website preview. Not available for actual booking.
    </p>
  );
}

function collectionPath(collection: MarketplaceCollection) {
  const route =
    collection.domain === "occasion"
      ? "occasions"
      : collection.domain === "experience"
        ? "experiences"
        : collection.domain === "trip"
          ? "trips"
          : collection.domain === "photography"
            ? "photography"
            : "categories";
  return `/${route}/${collection.slug}`;
}

function collectionIndexLabel(collection: MarketplaceCollection) {
  return collection.domain === "occasion"
    ? "Celebrations"
    : collection.domain === "experience"
      ? "Experiences"
      : collection.domain === "trip"
        ? "Trips & Adventures"
        : collection.domain === "photography"
          ? "Photography"
          : "Vendor Services";
}

function PackageCard({
  item,
  href,
}: {
  item: MarketplacePackage;
  href: string;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)]">
      <Link aria-label={`View package: ${item.name}`} className="focus-ring block" href={href}>
        <div className="relative aspect-[1.65] bg-[#e8dfd3]">
          <Image
            alt={item.imageAlt}
            className="object-cover"
            fill
            loading="lazy"
            sizes={MARKETPLACE_CARD_IMAGE_SIZES}
            src={item.image}
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[var(--ink)]">
            DEMO PACKAGE
          </span>
        </div>
      </Link>
      <div className="p-4 sm:p-5">
        <h3 className="text-sm font-semibold text-[var(--ink)]">{item.name}</h3>
        <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{item.description}</p>
        <ul className="mt-3 space-y-1.5">
          {item.inclusions.map((inclusion) => (
            <li className="text-[11px] leading-5 text-[#665b54]" key={inclusion}>
              <span aria-hidden="true" className="mr-2 text-[var(--terracotta)]">•</span>
              {inclusion}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
          <p>
            <span className="block text-[10px] text-[var(--muted)]">Illustrative from</span>
            <strong className="mt-1 block text-sm text-[var(--ink)]">
              ₹{currency.format(item.price)} / {item.priceUnit}
            </strong>
          </p>
          <Link
            className="focus-ring inline-flex min-h-9 items-center rounded-full border border-[#d9c7bc] px-3 text-[11px] font-semibold text-[var(--terracotta)] hover:bg-[#f5ede7]"
            href={href}
          >
            View Package
          </Link>
        </div>
      </div>
    </article>
  );
}

function CategoryCard({
  item,
  imageSizes = MARKETPLACE_CARD_IMAGE_SIZES,
}: {
  item: MarketplaceLink & { price?: number; priceUnit?: string };
  imageSizes?: string;
}) {
  return (
    <Link
      className="group focus-ring overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(61,43,34,0.08)]"
      href={item.href}
    >
      <div className="relative aspect-[1.55] bg-[#e8dfd3]">
        <Image
          alt={item.imageAlt}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          fill
          loading="lazy"
          sizes={imageSizes}
          src={item.image}
        />
      </div>
      <div className="p-4">
        <h3 className="serif text-xl leading-tight text-[var(--ink)]">{item.label}</h3>
        {item.price !== undefined ? (
          <p className="mt-2 text-[11px] text-[var(--muted)]">
            Illustrative demo prices from ₹{currency.format(item.price)} / {item.priceUnit}
          </p>
        ) : null}
        <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[var(--terracotta)]">
          Explore <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

export function MarketplaceCollectionPage({
  collection,
}: {
  collection: MarketplaceCollection;
}) {
  return (
    <DiscoverySiteShell>
      <section className="bg-[#f0e9e1]">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[1fr_0.78fr] lg:items-center lg:gap-10 lg:px-12 lg:py-9">
          <div>
            <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
              <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href="/">Home</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href={collection.indexHref}>{collectionIndexLabel(collection)}</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span aria-current="page" className="text-[var(--ink)]">{collection.title}</span>
            </nav>
            <div className="mt-5">
              <Eyebrow>{collection.categoryLabel}</Eyebrow>
              <h1 className="serif mt-2 text-4xl leading-[1.03] text-[var(--ink)] sm:text-5xl lg:text-[3.6rem]">
                {collection.title}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">
                {collection.description}
              </p>
              <p className="mt-3 text-xs font-medium text-[#61564f]">
                Explore illustrative demo options in Bengaluru and other sample locations.
              </p>
              <div className="mt-4">
                <DemoNotice />
              </div>
            </div>
          </div>
          <div className="relative aspect-[1.65] overflow-hidden rounded-2xl bg-[#e8dfd3] shadow-[0_16px_40px_rgba(54,39,32,0.1)] lg:aspect-[1.55]">
            <Image
              alt={collection.imageAlt}
              className="object-cover"
              fill
              preload
              sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(100vw - 4rem), min(572px, calc(43.82vw - 3.725rem))"
              src={collection.image}
            />
          </div>
        </div>
      </section>

      <MarketplaceListingGrid listings={collection.listings} title={collection.title} />

      {collection.packages.length ? (
        <section className="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <Eyebrow>CURATED STARTING POINTS</Eyebrow>
              <h2 className="serif mt-2 text-3xl text-[var(--ink)] sm:text-4xl">
                Popular {collection.title.toLowerCase()} packages
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-5 text-[var(--muted)]">
              Example inclusions and prices only; these packages are not bookable offers.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collection.packages.map((item) => (
              <PackageCard
                href={`${collection.listings[0].href}#packages`}
                item={item}
                key={item.name}
              />
            ))}
          </div>
        </section>
      ) : null}

      {collection.relatedServices.length ? (
        <section className="border-y border-[var(--line)] bg-[#f2eee7]">
          <div className="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
            <Eyebrow>COMPLETE THE PLAN</Eyebrow>
            <h2 className="serif mt-2 text-3xl text-[var(--ink)] sm:text-4xl">Explore related services</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {collection.relatedServices.map((service) => (
                <CategoryCard item={service} key={service.href} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {collection.related.length ? (
        <section className="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
          <Eyebrow>KEEP EXPLORING</Eyebrow>
          <h2 className="serif mt-2 text-3xl text-[var(--ink)] sm:text-4xl">Related categories</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collection.related.map((item) => (
              <CategoryCard item={item} key={item.href} />
            ))}
          </div>
        </section>
      ) : null}
    </DiscoverySiteShell>
  );
}

export function MarketplaceIndexPage({
  title,
  description,
  collections,
  crossLink,
}: {
  title: string;
  description: string;
  collections: MarketplaceCollection[];
  crossLink?: MarketplaceLink;
}) {
  const featuredListings = collections.flatMap((collection) => collection.listings.slice(0, 1));

  return (
    <DiscoverySiteShell>
      <section className="bg-[#f0e9e1]">
        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
          <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
            <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href="/">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-[var(--ink)]">{title}</span>
          </nav>
          <div className="mt-5 max-w-3xl">
            <Eyebrow>DEMO MARKETPLACE</Eyebrow>
            <h1 className="serif mt-2 text-4xl leading-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">{description}</p>
            <p className="mt-3 text-xs leading-5 text-[#6e584d]">
              Demo content only. Illustrative listings for website preview; not available for actual booking.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <CategoryCard
              item={{
                label: collection.title,
                href: `/${collection.domain === "occasion" ? "occasions" : collection.domain === "experience" ? "experiences" : collection.domain === "photography" ? "photography" : collection.domain === "trip" ? "trips" : "categories"}/${collection.slug}`,
                image: collection.indexImage,
                imageAlt: collection.imageAlt,
                price: collection.listings[0]?.startingPrice,
                priceUnit: collection.listings[0]?.priceUnit,
              }}
              key={`${collection.domain}-${collection.slug}`}
            />
          ))}
        </div>
        {crossLink ? (
          <div className="mt-8">
            <CategoryCard imageSizes={MARKETPLACE_FULL_WIDTH_IMAGE_SIZES} item={crossLink} />
          </div>
        ) : null}
      </section>
      {featuredListings.length ? (
        <section className="border-y border-[var(--line)] bg-[#f2eee7]">
          <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
            <Eyebrow>FEATURED DEMO LISTINGS</Eyebrow>
            <h2 className="serif mt-2 text-3xl text-[var(--ink)] sm:text-4xl">A few ideas to get started</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredListings.slice(0, 3).map((listing) => (
                <ListingPreview image={listing.indexImage} key={listing.slug} listing={listing} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </DiscoverySiteShell>
  );
}

function ListingPreview({
  listing,
  image = listing.image,
}: {
  listing: MarketplaceListing;
  image?: string;
}) {
  return (
    <Link className="focus-ring group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)]" href={listing.href}>
      <div className="relative aspect-[1.5]">
        <Image
          alt={listing.imageAlt}
          className="object-cover transition-transform group-hover:scale-[1.03]"
          fill
          loading="lazy"
          sizes={MARKETPLACE_CARD_IMAGE_SIZES}
          src={image}
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[var(--ink)]">DEMO LISTING</span>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-[var(--ink)]">{listing.name}</h3>
        <p className="mt-1 text-xs text-[var(--muted)]">{listing.location}</p>
        <p className="mt-3 text-xs font-semibold text-[var(--terracotta)]">
          Illustrative from ₹{currency.format(listing.startingPrice)} / {listing.priceUnit}
        </p>
      </div>
    </Link>
  );
}

export function MarketplaceListingDetailPage({
  listing,
}: {
  listing: MarketplaceListing;
}) {
  const collection = getMarketplaceCollection(listing.domain, listing.collectionSlug);
  if (!collection) {
    throw new Error(`Missing marketplace collection for listing: ${listing.slug}`);
  }
  const related = collection.listings.filter((item) => item.slug !== listing.slug);

  return (
    <DiscoverySiteShell>
      <div className="mx-auto max-w-[1320px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="text-[11px] text-[#81766e]">
          <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href="/">Home</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href={collection.indexHref}>{collectionIndexLabel(collection)}</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <Link className="focus-ring rounded-sm hover:text-[var(--terracotta)]" href={collectionPath(collection)}>{collection.title}</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page" className="text-[var(--ink)]">{listing.name}</span>
        </nav>
        <section aria-label="Demo portfolio images" className="mt-5 grid gap-2.5 sm:grid-cols-3">
          <div className="relative aspect-[1.4] overflow-hidden rounded-2xl sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]">
            <Image
              alt={listing.imageAlt}
              className="object-cover"
              fill
              preload
              sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(66.667vw - 2.875rem), min(813px, calc(66.667vw - 4.208rem))"
              src={listing.detailImage}
            />
            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[var(--ink)]">DEMO PORTFOLIO</span>
          </div>
          {listing.gallery.map((image) => (
            <div className="relative aspect-[1.7] overflow-hidden rounded-2xl sm:aspect-auto" key={image.image}>
              <Image
                alt={image.imageAlt}
                className="object-cover"
                fill
                loading="lazy"
                sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(33.333vw - 1.75rem), min(401px, calc(33.333vw - 2.417rem))"
                src={image.image}
              />
            </div>
          ))}
        </section>
        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section>
            <Eyebrow>{listing.categoryLabel}</Eyebrow>
            <h1 className="serif mt-2 text-4xl leading-tight text-[var(--ink)] sm:text-5xl">{listing.name}</h1>
            <p className="mt-3 text-sm text-[var(--muted)]">{listing.location}</p>
            <div className="mt-5 max-w-3xl"><DemoNotice /></div>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-[#61564f]">{listing.description}</p>
            <section aria-labelledby="listing-features" className="mt-8">
              <h2 className="serif text-2xl text-[var(--ink)]" id="listing-features">Services & features</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {listing.features.map((feature) => (
                  <li className="rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm text-[#61564f]" key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
            {listing.packages.length ? (
              <section aria-labelledby="listing-packages" className="mt-9" id="packages">
                <h2 className="serif text-2xl text-[var(--ink)]" id="listing-packages">Example packages</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {listing.packages.map((item) => (
                    <article className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4" key={item.name}>
                      <h3 className="text-sm font-semibold text-[var(--ink)]">{item.name}</h3>
                      <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{item.description}</p>
                      <p className="mt-3 text-sm font-semibold text-[var(--ink)]">Illustrative from ₹{currency.format(item.price)} / {item.priceUnit}</p>
                      <ul className="mt-2 list-inside list-disc text-xs leading-5 text-[var(--muted)]">
                        {item.inclusions.map((inclusion) => <li key={inclusion}>{inclusion}</li>)}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
          </section>
          <aside className="self-start rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 soft-shadow lg:sticky lg:top-24">
            <p className="text-[9px] font-semibold tracking-[0.15em] text-[var(--terracotta)]">ILLUSTRATIVE STARTING PRICE</p>
            <p className="mt-3 text-2xl font-semibold text-[var(--ink)]">₹{currency.format(listing.startingPrice)}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">per {listing.priceUnit}; not a confirmed offer</p>
            <button className="mt-5 min-h-11 w-full cursor-not-allowed rounded-full bg-[#d7c8bd] px-5 text-xs font-semibold text-[#665b54]" disabled type="button">Enquiry coming soon</button>
            <p className="mt-3 text-[10px] leading-5 text-[var(--muted)]">No booking, enquiry or payment takes place. Demo listings are not available for actual booking.</p>
            <Link className="focus-ring mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-full border border-[#d9c7bc] px-4 text-xs font-semibold text-[var(--terracotta)]" href={collectionPath(collection)}>Back to {collection.title}</Link>
          </aside>
        </div>
        {related.length ? (
          <section className="mt-10 border-t border-[var(--line)] pt-8">
            <Eyebrow>MORE TO DISCOVER</Eyebrow>
            <h2 className="serif mt-2 text-3xl text-[var(--ink)]">More demo listings</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <ListingPreview
                  image={assignedImage("marketplace", listing.domain, listing.collectionSlug, "related-listings", listing.slug, `${index + 1}`)}
                  key={item.slug}
                  listing={item}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </DiscoverySiteShell>
  );
}
