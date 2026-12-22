import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketplaceCollectionPage } from "@/components/marketplace-pages";
import { experiencePages, getDiscoveryPage } from "@/data/customer-discovery";
import { getMarketplaceCollection } from "@/data/marketplace";

export function generateStaticParams() {
  return experiencePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getDiscoveryPage("experience", slug);

  if (!page) {
    notFound();
  }

  return {
    title: `${page.title} | MOMENTA`,
    description: page.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getDiscoveryPage("experience", slug);

  if (!page) {
    notFound();
  }

  const collection = getMarketplaceCollection("experience", slug);
  if (!collection) {
    notFound();
  }

  return <MarketplaceCollectionPage collection={collection} />;
}
