import type { Metadata } from "next";
import { DiscoveryIndexPage } from "@/components/discovery-pages";
import { occasionPages } from "@/data/customer-discovery";

export const metadata: Metadata = {
  title: "Celebrations to Plan | MOMENTA",
  description:
    "Browse occasion-specific ideas for celebrations and milestones with MOMENTA.",
};

export default function Page() {
  return (
    <DiscoveryIndexPage
      crossLink={{
        label: "Friends & Outings",
        href: "/experiences/friends-and-outings",
        description:
          "Friends & Outings is an experience in MOMENTA's taxonomy, so it has its own experience discovery page.",
      }}
      description="Browse occasion-specific starting points for the celebrations and milestones you have in mind."
      domain="occasion"
      note="Each occasion page features clearly labelled illustrative listings and packages. They are not real businesses or bookable offers."
      pages={occasionPages}
      title="Explore Celebrations"
    />
  );
}
