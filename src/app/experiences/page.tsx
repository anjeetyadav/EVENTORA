import type { Metadata } from "next";
import { DiscoveryIndexPage } from "@/components/discovery-pages";
import { experiencePages } from "@/data/customer-discovery";

export const metadata: Metadata = {
  title: "Experiences & Outings | MOMENTA",
  description:
    "Explore activity-led pages for date ideas, outings and entertainment with MOMENTA.",
};

export default function Page() {
  return (
    <DiscoveryIndexPage
      crossLink={{
        label: "Weekend Getaways",
        href: "/trips/weekend-getaways",
        description:
          "Weekend Getaways are part of the dedicated Trips & Adventures domain, not the experience taxonomy.",
      }}
      description="Explore activity-led pages for date ideas, outings and entertainment."
      domain="experience"
      note="Experience pages feature clearly labelled illustrative listings and packages. Friends & Outings is an experience category; Weekend Getaways remains under Trips."
      pages={experiencePages}
      title="Explore Experiences"
    />
  );
}
