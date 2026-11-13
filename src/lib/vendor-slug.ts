function slugPart(value: string) {
  return value
    .split(",")[0]
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getVendorSlug(name: string, location: string) {
  return `${slugPart(name)}-${slugPart(location)}`;
}
