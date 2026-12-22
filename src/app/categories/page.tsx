import type { Metadata } from "next";
import { MarketplaceIndexPage } from "@/components/marketplace-pages";
import { serviceMarketplaceCollections } from "@/data/marketplace";

export const metadata: Metadata = {
  title: "Vendor Services | MOMENTA",
  description:
    "Browse MOMENTA's existing vendor service categories, separate from customer occasions and experiences.",
};

export default function Page() {
  return (
    <MarketplaceIndexPage
      collections={serviceMarketplaceCollections}
      description="Explore the services businesses provide. Vendor services remain distinct from occasions, experiences, photography specialties and trips."
      title="Browse Vendor Services"
    />
  );
}
