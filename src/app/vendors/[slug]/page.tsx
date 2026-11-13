import { notFound } from "next/navigation";
import VendorDetailPage from "@/components/vendor-detail-page";
import { getSimilarVendors, getVendor, vendorProfiles } from "@/data/vendors";

export function generateStaticParams() {
  return vendorProfiles.map(({ slug }) => ({ slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vendor = getVendor(slug);

  if (!vendor) {
    notFound();
  }

  return (
    <VendorDetailPage
      similarVendors={getSimilarVendors(vendor)}
      vendor={vendor}
    />
  );
}
