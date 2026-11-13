import { categories, type CategorySlug, type DemoListing } from "@/data/categories";
import { getVendorSlug } from "@/lib/vendor-slug";

export { getVendorSlug } from "@/lib/vendor-slug";

type PackageTemplate = {
  name: string;
  description: string;
  multiplier: number;
  inclusions: string[];
};

type CategoryDetails = {
  about: string;
  services: string[];
  amenities: string[];
  packages: PackageTemplate[];
  bookingPolicy: string;
  cancellationPolicy: string;
};

export type FeaturedVendor = {
  name: string;
  category: string;
  categorySlug: CategorySlug;
  location: string;
  price: number;
  priceLabel: string;
  rating: number;
  image: string;
  imageAlt: string;
  pricingModel: string;
};

export type VendorPackage = {
  name: string;
  description: string;
  price: number;
  inclusions: string[];
};

export type VendorProfile = {
  slug: string;
  name: string;
  category: string;
  categorySlug: CategorySlug;
  location: string;
  price: number;
  pricingModel: string;
  rating: number;
  guestCapacity?: number;
  image: string;
  imageAlt: string;
  gallery: { image: string; imageAlt: string }[];
  about: string;
  services: string[];
  amenities: string[];
  packages: VendorPackage[];
  bookingPolicy: string;
  cancellationPolicy: string;
};

export const featuredVendors: FeaturedVendor[] = [
  {
    name: "The Marigold Courtyard",
    category: "HERITAGE VENUE",
    categorySlug: "venues",
    location: "Jaipur, Rajasthan",
    price: 120000,
    priceLabel: "₹1,20,000",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=85",
    imageAlt: "An elegant outdoor wedding venue with warm evening lights",
    pricingModel: "per event",
  },
  {
    name: "Saffron & Sage",
    category: "CATERING",
    categorySlug: "catering",
    location: "Mumbai, Maharashtra",
    price: 1450,
    priceLabel: "₹1,450 / plate",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A beautifully arranged dinner table ready for a celebration",
    pricingModel: "per plate",
  },
  {
    name: "House of Gulmohar",
    category: "CELEBRATION DESIGN",
    categorySlug: "decoration",
    location: "Bengaluru, Karnataka",
    price: 85000,
    priceLabel: "₹85,000",
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A floral wedding table with candles and delicate decor",
    pricingModel: "per event",
  },
  {
    name: "Still & Story Studio",
    category: "PHOTOGRAPHY",
    categorySlug: "photography",
    location: "Delhi, NCR",
    price: 65000,
    priceLabel: "₹65,000",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A lively evening celebration under strings of lights",
    pricingModel: "per event",
  },
];

const categoryDetails: Record<CategorySlug, CategoryDetails> = {
  venues: {
    about:
      "A warm, welcoming setting imagined for meaningful celebrations, with room for guests to gather and make a day of it.",
    services: ["Venue hire", "Event-day venue coordination", "Setup and breakdown"],
    amenities: ["Indoor and outdoor event spaces", "Guest parking", "Getting-ready room"],
    packages: [
      {
        name: "Intimate Gathering",
        description: "A considered venue setup for a smaller celebration.",
        multiplier: 0.8,
        inclusions: ["Main event space", "Basic seating layout", "Venue host"],
      },
      {
        name: "Signature Celebration",
        description: "A flexible setting for a full day with your guests.",
        multiplier: 1,
        inclusions: ["Private venue access", "Welcome area", "Event-day coordination"],
      },
      {
        name: "Grand Occasion",
        description: "More space and time for a larger celebration.",
        multiplier: 1.5,
        inclusions: ["Extended venue access", "Multiple event spaces", "Dedicated venue lead"],
      },
    ],
    bookingPolicy:
      "A demo booking would be confirmed after agreeing on the event date, guest count and venue schedule. No booking is available through this profile.",
    cancellationPolicy:
      "This fictional listing has no real cancellation terms. Any real booking would require a written agreement directly with the venue.",
  },
  catering: {
    about:
      "A fictional kitchen concept focused on generous menus, thoughtful presentation and a relaxed dining experience.",
    services: ["Custom event menus", "Buffet and plated service", "Dietary menu planning"],
    amenities: ["Vegetarian menu options", "Service staff", "Tasting session by arrangement"],
    packages: [
      {
        name: "Essential Menu",
        description: "A balanced selection of crowd-pleasing favourites.",
        multiplier: 0.8,
        inclusions: ["Welcome beverage", "Two mains", "Dessert selection"],
      },
      {
        name: "Celebration Menu",
        description: "A fuller menu designed for a special gathering.",
        multiplier: 1,
        inclusions: ["Two welcome beverages", "Four mains", "Dessert selection"],
      },
      {
        name: "Grand Feast",
        description: "An expansive spread with more choice for every guest.",
        multiplier: 1.4,
        inclusions: ["Live food station", "Six mains", "Dessert table"],
      },
    ],
    bookingPolicy:
      "A demo catering booking would require a confirmed headcount, menu selection and service schedule. No booking is available through this profile.",
    cancellationPolicy:
      "This fictional listing has no real cancellation terms. Confirm any deposit, headcount changes and cancellation terms in writing with a real caterer.",
  },
  decoration: {
    about:
      "A fictional event design studio bringing together floral details, considered colour and a sense of occasion.",
    services: ["Event styling", "Floral arrangements", "Tablescape design"],
    amenities: ["Design consultation", "Setup and breakdown", "Reusable styling pieces"],
    packages: [
      {
        name: "Essential Styling",
        description: "A few thoughtful details to make the gathering feel special.",
        multiplier: 0.75,
        inclusions: ["Welcome sign", "Table accents", "Simple floral details"],
      },
      {
        name: "Signature Setting",
        description: "A coordinated look for the main celebration space.",
        multiplier: 1,
        inclusions: ["Custom colour palette", "Ceremony backdrop", "Table styling"],
      },
      {
        name: "Full Venue Story",
        description: "A cohesive design across the key event spaces.",
        multiplier: 1.55,
        inclusions: ["Entry installation", "Floral feature", "Dining and stage styling"],
      },
    ],
    bookingPolicy:
      "A demo styling booking would begin with a design brief, venue details and event schedule. No booking is available through this profile.",
    cancellationPolicy:
      "This fictional listing has no real cancellation terms. Any real agreement should explain design approvals, deposits and cancellation timelines.",
  },
  photography: {
    about:
      "A fictional photography team with a documentary-inspired approach to the joyful, in-between moments of an event.",
    services: ["Event photography", "Portrait sessions", "Edited digital gallery"],
    amenities: ["Pre-event planning call", "Online image gallery", "Second photographer by arrangement"],
    packages: [
      {
        name: "The Essentials",
        description: "A focused set of coverage for the key moments.",
        multiplier: 0.75,
        inclusions: ["Up to four hours", "One photographer", "Edited image gallery"],
      },
      {
        name: "The Full Story",
        description: "Longer coverage from arrivals through the main celebration.",
        multiplier: 1,
        inclusions: ["Up to eight hours", "One photographer", "Preview gallery"],
      },
      {
        name: "Every Moment",
        description: "An extended team for a fuller event-day story.",
        multiplier: 1.6,
        inclusions: ["Full-day coverage", "Two photographers", "Priority edited gallery"],
      },
    ],
    bookingPolicy:
      "A demo photography booking would be confirmed against the event date, hours of coverage and image delivery expectations. No booking is available through this profile.",
    cancellationPolicy:
      "This fictional listing has no real cancellation terms. A real contract should clarify rescheduling, retainers and image delivery.",
  },
  "event-planners": {
    about:
      "A fictional planning team helping bring the schedule, suppliers and small details of a celebration into one thoughtful plan.",
    services: ["Full-service planning", "Vendor coordination", "Event-day management"],
    amenities: ["Planning timeline", "Dedicated point of contact", "Guest logistics support"],
    packages: [
      {
        name: "Planning Session",
        description: "A guided starting point for shaping your event plan.",
        multiplier: 0.65,
        inclusions: ["Planning consultation", "Budget overview", "Next-step checklist"],
      },
      {
        name: "Thoughtful Planning",
        description: "Support coordinating the main parts of the celebration.",
        multiplier: 1,
        inclusions: ["Planning timeline", "Vendor coordination", "Event-day lead"],
      },
      {
        name: "Full Celebration",
        description: "A hands-on planning partnership from first brief to event day.",
        multiplier: 1.65,
        inclusions: ["Full planning support", "Guest logistics", "On-site planning team"],
      },
    ],
    bookingPolicy:
      "A demo planning engagement would begin with a discovery conversation and a written scope of work. No booking is available through this profile.",
    cancellationPolicy:
      "This fictional listing has no real cancellation terms. Any real planning agreement should specify milestones, retainer terms and cancellation notice.",
  },
  entertainment: {
    about:
      "A fictional live act bringing an upbeat, personal soundtrack to celebrations and gatherings.",
    services: ["Live performance", "Set-list planning", "Sound check coordination"],
    amenities: ["Basic sound equipment", "Flexible set lengths", "Song requests by arrangement"],
    packages: [
      {
        name: "Acoustic Set",
        description: "A relaxed live set for arrivals or a smaller gathering.",
        multiplier: 0.7,
        inclusions: ["One performer", "One 60-minute set", "Basic sound setup"],
      },
      {
        name: "The Celebration Set",
        description: "A lively performance shaped around your event.",
        multiplier: 1,
        inclusions: ["Full act", "Two live sets", "Set-list consultation"],
      },
      {
        name: "All-Night Energy",
        description: "An extended performance plan for a dance-floor finish.",
        multiplier: 1.6,
        inclusions: ["Full act", "Three live sets", "Extended sound support"],
      },
    ],
    bookingPolicy:
      "A demo performance booking would be confirmed against the date, venue sound requirements and performance schedule. No booking is available through this profile.",
    cancellationPolicy:
      "This fictional listing has no real cancellation terms. Confirm travel, rescheduling and cancellation conditions in a written agreement with any real performer.",
  },
  cakes: {
    about:
      "A fictional cake studio creating a centrepiece for the table and a sweet finish for the celebration.",
    services: ["Custom celebration cakes", "Dessert tables", "Flavour consultation"],
    amenities: ["Eggless options by arrangement", "Custom flavour selection", "Local delivery by arrangement"],
    packages: [
      {
        name: "Little Celebration",
        description: "A simply finished cake for a smaller get-together.",
        multiplier: 0.8,
        inclusions: ["One-tier cake", "Classic flavour", "Simple finish"],
      },
      {
        name: "Signature Cake",
        description: "A custom cake with a little more room for detail.",
        multiplier: 1,
        inclusions: ["Two-tier cake", "Flavour consultation", "Custom colour palette"],
      },
      {
        name: "Sweet Table",
        description: "A coordinated cake and dessert selection for the group.",
        multiplier: 2,
        inclusions: ["Celebration cake", "Assorted mini desserts", "Dessert table styling"],
      },
    ],
    bookingPolicy:
      "A demo cake order would be confirmed with serving size, flavour, design approval and delivery details. No booking is available through this profile.",
    cancellationPolicy:
      "This fictional listing has no real cancellation terms. For any real order, confirm design changes, deposit and cancellation timing directly with the baker.",
  },
};

type VendorSeed = DemoListing & {
  categorySlug: CategorySlug;
  pricingModel: string;
};

function createProfile(seed: VendorSeed): VendorProfile {
  const category = categories.find(({ slug }) => slug === seed.categorySlug);

  if (!category) {
    throw new Error(`Unknown vendor category: ${seed.categorySlug}`);
  }

  const details = categoryDetails[seed.categorySlug];
  const gallery = [
    { image: seed.image, imageAlt: seed.imageAlt },
    ...category.listings
      .filter((listing) => listing.id !== seed.id)
      .map((listing) => ({ image: listing.image, imageAlt: listing.imageAlt })),
    ...featuredVendors
      .filter((vendor) => vendor.categorySlug === seed.categorySlug)
      .map((vendor) => ({ image: vendor.image, imageAlt: vendor.imageAlt })),
  ].filter(
    (item, index, items) =>
      items.findIndex((galleryItem) => galleryItem.image === item.image) ===
      index,
  );

  return {
    slug: getVendorSlug(seed.name, seed.location),
    name: seed.name,
    category: category.shortName,
    categorySlug: seed.categorySlug,
    location: seed.location,
    price: seed.price,
    pricingModel: seed.pricingModel,
    rating: seed.rating,
    guestCapacity: seed.guestCapacity,
    image: seed.image,
    imageAlt: seed.imageAlt,
    gallery: gallery.slice(0, 4),
    about: `${seed.name} is a fictional demo listing. ${details.about}`,
    services: details.services,
    amenities: details.amenities,
    packages: details.packages.map((packageTemplate) => ({
      name: packageTemplate.name,
      description: packageTemplate.description,
      price: Math.round(
        (seed.price * packageTemplate.multiplier) / 10,
      ) * 10,
      inclusions: packageTemplate.inclusions,
    })),
    bookingPolicy: details.bookingPolicy,
    cancellationPolicy: details.cancellationPolicy,
  };
}

const categoryVendorProfiles = categories.flatMap((category) =>
  category.listings.map((listing) =>
    createProfile({
      ...listing,
      categorySlug: category.slug,
      pricingModel: category.pricingModel,
    }),
  ),
);

const featuredVendorProfiles = featuredVendors.map((vendor, index) =>
  createProfile({
    id: `featured-${index}`,
    name: vendor.name,
    location: vendor.location,
    price: vendor.price,
    rating: vendor.rating,
    image: vendor.image,
    imageAlt: vendor.imageAlt,
    categorySlug: vendor.categorySlug,
    pricingModel: vendor.pricingModel,
  }),
);

const profilesBySlug = new Map<string, VendorProfile>();
for (const profile of [...categoryVendorProfiles, ...featuredVendorProfiles]) {
  if (!profilesBySlug.has(profile.slug)) {
    profilesBySlug.set(profile.slug, profile);
  }
}

export const vendorProfiles = [...profilesBySlug.values()];

export function getVendor(slug: string) {
  return vendorProfiles.find((profile) => profile.slug === slug);
}

export function getSimilarVendors(vendor: VendorProfile) {
  return vendorProfiles
    .filter(
      (profile) =>
        profile.categorySlug === vendor.categorySlug &&
        profile.slug !== vendor.slug,
    )
    .slice(0, 3);
}
