import type { Metadata } from "next";
import { MarketplaceIndexPage } from "@/components/marketplace-pages";
import { photographyCollections } from "@/data/marketplace";
import { assignedImage } from "@/data/image-assignments";

export const metadata: Metadata = {
  title: "Photography & Videography | MOMENTA",
    description:
    "Explore photography and videography specialties separately from vendor service categories.",
};

export default function Page() {
  return (
    <MarketplaceIndexPage
      collections={photographyCollections}
      crossLink={{
        label: "Photography vendor services",
        href: "/categories/photography",
        image: assignedImage("indexes", "photography", "vendor-services"),
        imageAlt: "Photography portfolio",
      }}
      description="Browse demo portfolios by specialty, then explore illustrative sample pricing and coverage."
      title="Photography & Videography"
    />
  );
}
