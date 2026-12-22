import type { Metadata } from "next";
import { MarketplaceIndexPage } from "@/components/marketplace-pages";
import { tripMarketplaceCollections } from "@/data/marketplace";

export const metadata: Metadata = {
  title: "Trips & Adventures | MOMENTA",
  description:
    "Explore trip topics and weekend getaway planning with MOMENTA.",
};

export default function Page() {
  return (
    <MarketplaceIndexPage
      collections={tripMarketplaceCollections}
      description="Browse demo stays, trips and outdoor experiences. Every sample is illustrative; destinations, travel arrangements and availability are unconfirmed."
      title="Trips & Adventures"
    />
  );
}
