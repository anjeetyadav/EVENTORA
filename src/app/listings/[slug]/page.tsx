import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketplaceListingDetailPage } from "@/components/marketplace-pages";
import {
  getMarketplaceListing,
  marketplaceCollections,
} from "@/data/marketplace";

const listings = marketplaceCollections
  .filter((collection) => collection.domain !== "service")
  .flatMap((collection) => collection.listings);

export function generateStaticParams() {
  return listings.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = getMarketplaceListing(slug);
  if (!listing) {
    notFound();
  }
  return {
    title: `${listing.name} | MOMENTA Demo`,
    description: listing.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = getMarketplaceListing(slug);
  if (!listing) {
    notFound();
  }
  return <MarketplaceListingDetailPage listing={listing} />;
}
