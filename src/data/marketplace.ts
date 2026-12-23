import { categories, type CategorySlug } from "@/data/categories";
import {
  experiencePages,
  occasionPages,
  type DiscoveryDomain,
  type DiscoveryPageData,
} from "@/data/customer-discovery";
import { photographySpecialties, tripTopics } from "@/data/discovery";
import { assignedImage } from "@/data/image-assignments";
import { getVendorSlug } from "@/lib/vendor-slug";

export type MarketplaceDomain =
  | DiscoveryDomain
  | "photography"
  | "service";

export type MarketplaceLink = {
  label: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type MarketplacePackage = {
  name: string;
  description: string;
  price: number;
  priceUnit: string;
  image: string;
  imageAlt: string;
  inclusions: string[];
};

export type MarketplaceListing = {
  slug: string;
  name: string;
  domain: MarketplaceDomain;
  collectionSlug: string;
  collectionTitle: string;
  categoryLabel: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  detailImage: string;
  indexImage: string;
  gallery: { image: string; imageAlt: string }[];
  startingPrice: number;
  priceUnit: string;
  guestCapacity?: number;
  features: string[];
  packages: MarketplacePackage[];
  href: string;
};

export type MarketplaceCollection = {
  domain: MarketplaceDomain;
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  indexImage: string;
  indexHref: string;
  categoryLabel: string;
  listings: MarketplaceListing[];
  packages: MarketplacePackage[];
  related: MarketplaceLink[];
  relatedServices: MarketplaceLink[];
};

type CollectionSeed = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  categoryLabel: string;
  names: [string, string, string];
  listingDescription: string;
  features: [string, string, string];
  images: [string, string, string];
  prices: [number, number, number];
  priceUnit: string;
  guestCapacity?: [number, number, number];
  locations?: [string, string, string];
  packages?: boolean;
  related: MarketplaceLink[];
  relatedServices: CategorySlug[];
};

const local = (path: string) => `/images/${path}`;

const links = {
  wedding: {
    label: "Weddings",
    href: "/occasions/weddings",
    image: local("occasions/weddings-1.jpg"),
    imageAlt: "Wedding ceremony",
  },
  engagement: {
    label: "Engagements",
    href: "/occasions/engagements",
    image: local("occasions/engagements-1.jpg"),
    imageAlt: "Engagement celebration",
  },
  birthday: {
    label: "Birthdays",
    href: "/occasions/birthdays",
    image: local("occasions/birthdays-1.jpg"),
    imageAlt: "Birthday celebration",
  },
  anniversary: {
    label: "Anniversaries",
    href: "/occasions/anniversaries",
    image: local("occasions/anniversaries-1.jpg"),
    imageAlt: "Anniversary dinner",
  },
  surprise: {
    label: "Surprises",
    href: "/occasions/surprises",
    image: local("occasions/surprises-1.jpg"),
    imageAlt: "Surprise celebration",
  },
  proposal: {
    label: "Proposals",
    href: "/occasions/proposals",
    image: local("occasions/proposals-1.jpg"),
    imageAlt: "Proposal moment",
  },
  babyShower: {
    label: "Baby Showers",
    href: "/occasions/baby-showers",
    image: local("occasions/baby-showers-1.jpg"),
    imageAlt: "Baby shower gathering",
  },
  housewarming: {
    label: "Housewarming",
    href: "/occasions/housewarming",
    image: local("occasions/housewarming-1.jpg"),
    imageAlt: "Housewarming celebration",
  },
  graduation: {
    label: "Graduation",
    href: "/occasions/graduation",
    image: local("occasions/graduation-1.jpg"),
    imageAlt: "Graduation celebration",
  },
  corporate: {
    label: "Corporate Events",
    href: "/occasions/corporate-events",
    image: local("occasions/corporate-events-1.jpg"),
    imageAlt: "Corporate conference",
  },
  festival: {
    label: "Festivals",
    href: "/occasions/festivals",
    image: local("occasions/festivals-1.jpg"),
    imageAlt: "Cultural festival",
  },
  candlelight: {
    label: "Candlelight Dinner",
    href: "/experiences/candlelight-dinner",
    image: local("experiences/candlelight-dinner-1.jpg"),
    imageAlt: "Candlelit dining table",
  },
  rooftop: {
    label: "Rooftop Dining",
    href: "/experiences/rooftop-dining",
    image: local("experiences/rooftop-dining-1.jpg"),
    imageAlt: "Rooftop dining terrace",
  },
  couple: {
    label: "Couple Experiences",
    href: "/experiences/couple-spa",
    image: local("experiences/couple-spa-1.jpg"),
    imageAlt: "Couple enjoying an activity together",
  },
  friends: {
    label: "Friends & Outings",
    href: "/experiences/friends-and-outings",
    image: local("experiences/friends-and-outings-1.jpg"),
    imageAlt: "Friends enjoying an outing",
  },
  adventure: {
    label: "Adventure Activities",
    href: "/experiences/adventure-activities",
    image: local("experiences/adventure-activities-1.jpg"),
    imageAlt: "Hikers on a mountain trail",
  },
  music: {
    label: "Live Music & Entertainment",
    href: "/experiences/live-music",
    image: local("experiences/live-music-1.jpg"),
    imageAlt: "Musician performing live",
  },
  getaway: {
    label: "Weekend Getaways",
    href: "/trips/weekend-getaways",
    image: local("trips/weekend-getaways-1.jpg"),
    imageAlt: "A quiet mountain retreat",
  },
};

const serviceLink = (slug: CategorySlug): MarketplaceLink => {
  const category = categories.find((item) => item.slug === slug);
  if (!category) {
    throw new Error(`Unknown vendor service category: ${slug}`);
  }
  const image = serviceImages[slug][0];
  return {
    label: category.name,
    href: `/categories/${slug}`,
    image,
    imageAlt: `${category.name} demo service`,
  };
};

const serviceImages: Record<CategorySlug, [string, string, string]> = {
  venues: [
    local("services/venues-1.jpg"),
    local("services/venues-2.jpg"),
    local("services/venues-3.jpg"),
  ],
  catering: [
    local("services/catering-1.jpg"),
    local("services/catering-2.jpg"),
    local("services/catering-3.jpg"),
  ],
  decoration: [
    local("services/decoration-1.jpg"),
    local("services/decoration-2.jpg"),
    local("services/decoration-3.jpg"),
  ],
  photography: [
    local("services/photography-1.jpg"),
    local("services/photography-2.jpg"),
    local("services/photography-3.jpg"),
  ],
  "event-planners": [
    local("services/event-planners-1.jpg"),
    local("services/event-planners-2.jpg"),
    local("services/event-planners-3.jpg"),
  ],
  entertainment: [
    local("services/entertainment-1.jpg"),
    local("services/entertainment-2.jpg"),
    local("services/entertainment-3.jpg"),
  ],
  cakes: [
    local("services/cakes-1.jpg"),
    local("services/cakes-2.jpg"),
    local("services/cakes-3.jpg"),
  ],
};

const occasionSeeds: Record<string, Omit<CollectionSeed, "slug" | "title" | "description" | "image" | "imageAlt">> = {
  weddings: {
    categoryLabel: "WEDDING VENUES & SERVICES",
    names: ["The Vow Courtyard", "Ever After Estate", "The Wedding Atelier"],
    listingDescription: "A fictional wedding venue concept for ceremonies and receptions.",
    features: ["Ceremony and reception spaces", "Wedding-day coordination", "Guest gathering areas"],
    images: [local("occasions/weddings.jpg"), local("occasions/engagements.jpg"), local("occasions/anniversaries.jpg")],
    prices: [95000, 145000, 185000],
    priceUnit: "event",
    guestCapacity: [150, 300, 500],
    packages: true,
    related: [links.engagement, links.proposal, links.anniversary],
    relatedServices: ["venues", "decoration", "catering", "photography", "event-planners", "entertainment"],
  },
  engagements: {
    categoryLabel: "ENGAGEMENT VENUES & CELEBRATIONS",
    names: ["The Ring Ceremony Room", "Promise & Petal Studio", "The Engagement Courtyard"],
    listingDescription: "A fictional engagement celebration concept for ring ceremonies and family gatherings.",
    features: ["Ring ceremony setup", "Guest seating and flow", "Floral styling"],
    images: [local("occasions/engagements.jpg"), local("occasions/proposals.jpg"), local("occasions/weddings.jpg")],
    prices: [45000, 68000, 98000],
    priceUnit: "event",
    guestCapacity: [50, 100, 200],
    packages: true,
    related: [links.wedding, links.proposal, links.couple],
    relatedServices: ["venues", "decoration", "catering", "photography", "cakes"],
  },
  birthdays: {
    categoryLabel: "BIRTHDAY VENUES & PARTIES",
    names: ["The Birthday Social", "Confetti Courtyard", "The Party Room Collective"],
    listingDescription: "A fictional birthday venue concept for family parties and milestone celebrations.",
    features: ["Party-ready gathering space", "Theme-friendly setup", "Room for cake and activities"],
    images: [local("occasions/birthdays.jpg"), local("occasions/baby-showers.jpg"), local("occasions/graduation.jpg")],
    prices: [18000, 32000, 55000],
    priceUnit: "event",
    guestCapacity: [30, 60, 120],
    packages: true,
    related: [links.surprise, links.graduation, links.friends],
    relatedServices: ["venues", "decoration", "catering", "entertainment", "cakes", "photography"],
  },
  anniversaries: {
    categoryLabel: "ANNIVERSARY DINING & CELEBRATIONS",
    names: ["The Golden Hour Table", "A Story Together", "The Anniversary House"],
    listingDescription: "A fictional anniversary celebration concept for intimate dinners and family gatherings.",
    features: ["Intimate dining setting", "Personalised table styling", "Celebration menu options"],
    images: [local("occasions/anniversaries.jpg"), local("experiences/candlelight-dinner.jpg"), local("occasions/proposals.jpg")],
    prices: [12000, 28000, 52000],
    priceUnit: "event",
    guestCapacity: [2, 20, 60],
    packages: true,
    related: [links.candlelight, links.proposal, links.getaway],
    relatedServices: ["venues", "catering", "decoration", "photography", "cakes"],
  },
  surprises: {
    categoryLabel: "SURPRISE SETUPS & CELEBRATIONS",
    names: ["The Secret Celebration Studio", "A Little Surprise", "The Reveal Room"],
    listingDescription: "A fictional surprise-planning concept for room reveals and small gatherings.",
    features: ["Reveal-ready room styling", "Discreet setup concept", "Optional celebration table"],
    images: [local("occasions/surprises.jpg"), local("occasions/birthdays.jpg"), local("occasions/proposals.jpg")],
    prices: [8500, 18000, 36000],
    priceUnit: "setup",
    guestCapacity: [2, 12, 35],
    packages: true,
    related: [links.birthday, links.proposal, links.candlelight],
    relatedServices: ["decoration", "venues", "cakes", "photography", "catering"],
  },
  proposals: {
    categoryLabel: "PROPOSAL LOCATIONS & SETUPS",
    names: ["The Yes Moment Terrace", "A Promise by Candlelight", "The Proposal Garden"],
    listingDescription: "A fictional proposal setup concept for private, personal moments.",
    features: ["Private setting concept", "Proposal-ready styling", "Optional discreet photography"],
    images: [local("occasions/proposals.jpg"), local("experiences/candlelight-dinner.jpg"), local("occasions/engagements.jpg")],
    prices: [15000, 32000, 65000],
    priceUnit: "setup",
    guestCapacity: [2, 2, 20],
    packages: true,
    related: [links.engagement, links.candlelight, links.couple],
    relatedServices: ["venues", "decoration", "catering", "photography"],
  },
  "baby-showers": {
    categoryLabel: "BABY SHOWER VENUES & CELEBRATIONS",
    names: ["Little Cloud Gathering", "The Welcome Baby Room", "A New Chapter Studio"],
    listingDescription: "A fictional baby shower venue concept for comfortable family gatherings.",
    features: ["Comfortable guest seating", "Gentle theme styling", "Refreshment and gift area"],
    images: [local("occasions/baby-showers.jpg"), local("occasions/housewarming.jpg"), local("occasions/birthdays.jpg")],
    prices: [18000, 34000, 58000],
    priceUnit: "event",
    guestCapacity: [25, 50, 90],
    packages: true,
    related: [links.birthday, links.housewarming, links.friends],
    relatedServices: ["venues", "decoration", "catering", "cakes", "photography"],
  },
  housewarming: {
    categoryLabel: "HOUSEWARMING GATHERINGS",
    names: ["The New Home Table", "Welcome Home Social", "The Housewarming Courtyard"],
    listingDescription: "A fictional housewarming gathering concept for hosts and their guests.",
    features: ["Relaxed gathering layout", "Food-sharing setup", "Welcome table styling"],
    images: [local("occasions/housewarming.jpg"), local("occasions/baby-showers.jpg"), local("occasions/festivals.jpg")],
    prices: [12000, 26000, 48000],
    priceUnit: "event",
    guestCapacity: [20, 45, 80],
    packages: true,
    related: [links.birthday, links.friends, links.getaway],
    relatedServices: ["catering", "decoration", "cakes", "venues"],
  },
  graduation: {
    categoryLabel: "GRADUATION PARTIES",
    names: ["The Next Chapter Hall", "The Cap & Gown Social", "The Graduate's Table"],
    listingDescription: "A fictional graduation party concept for graduates, family and classmates.",
    features: ["Post-ceremony gathering space", "Photo-friendly details", "Food and cake setup"],
    images: [local("occasions/graduation.jpg"), local("occasions/birthdays.jpg"), local("occasions/festivals.jpg")],
    prices: [18000, 36000, 62000],
    priceUnit: "event",
    guestCapacity: [30, 70, 140],
    packages: true,
    related: [links.birthday, links.friends, links.music],
    relatedServices: ["venues", "catering", "cakes", "entertainment", "photography"],
  },
  "corporate-events": {
    categoryLabel: "CONFERENCE & CORPORATE VENUES",
    names: ["The Assembly Conference House", "Northstar Meeting Rooms", "The Company Gathering"],
    listingDescription: "A fictional corporate venue concept for conferences, meetings and team events.",
    features: ["Meeting and presentation layouts", "Breakout gathering areas", "Event coordination concept"],
    images: [local("occasions/corporate-events.jpg"), local("experiences/live-music-entertainment.jpg"), local("occasions/festivals.jpg")],
    prices: [42000, 85000, 165000],
    priceUnit: "event",
    guestCapacity: [40, 120, 300],
    packages: true,
    related: [links.friends, links.music, links.festival],
    relatedServices: ["venues", "catering", "event-planners", "entertainment", "photography"],
  },
  festivals: {
    categoryLabel: "FESTIVAL VENUES & CELEBRATIONS",
    names: ["The Community Courtyard", "The Festival Gathering", "The Celebration Grounds"],
    listingDescription: "A fictional community event concept for festival gatherings and cultural celebrations.",
    features: ["Community gathering layout", "Decor and lighting concept", "Space for performances"],
    images: [local("occasions/festivals.jpg"), local("experiences/live-music-entertainment.jpg"), local("occasions/birthdays.jpg")],
    prices: [38000, 78000, 145000],
    priceUnit: "event",
    guestCapacity: [60, 180, 400],
    packages: true,
    related: [links.music, links.birthday, links.friends],
    relatedServices: ["venues", "decoration", "catering", "entertainment", "event-planners"],
  },
  "college-fests": {
    categoryLabel: "COLLEGE FEST VENUES & EVENTS",
    names: ["The Campus Stage", "Student Fest Collective", "The College Courtyard"],
    listingDescription: "A fictional college-fest venue concept for student stages, activities and campus celebrations.",
    features: ["Campus stage and gathering layout", "Student activity zones", "Performance and event coordination"],
    images: [local("occasions/college-fests-1.jpg"), local("occasions/college-fests-2.jpg"), local("occasions/college-fests-3.jpg")],
    prices: [42000, 78000, 145000],
    priceUnit: "event",
    guestCapacity: [100, 300, 800],
    packages: true,
    related: [links.graduation, links.music, links.friends],
    relatedServices: ["venues", "catering", "entertainment", "event-planners", "photography"],
  },
};

const experienceSeeds: Record<string, Omit<CollectionSeed, "slug" | "title" | "description" | "image" | "imageAlt">> = {
  "candlelight-dinner": {
    categoryLabel: "PRIVATE & CANDLELIT DINING",
    names: ["The Candle Room", "A Table for Two", "The Evening Atelier"],
    listingDescription: "A fictional dining experience concept for an intimate evening.",
    features: ["Private or intimate tables", "Candlelit table styling", "Menu-led dining"],
    images: [local("experiences/candlelight-dinner.jpg"), local("occasions/anniversaries.jpg"), local("restaurants/cafe-interior.jpg")],
    prices: [6500, 12500, 22000],
    priceUnit: "couple",
    guestCapacity: [2, 2, 4],
    packages: true,
    related: [links.anniversary, links.proposal, links.rooftop],
    relatedServices: ["venues", "catering", "decoration", "cakes"],
  },
  "rooftop-dining": {
    categoryLabel: "ROOFTOP & SKYLINE DINING",
    names: ["The Skyline Table", "Above the City Dining", "The Sunset Terrace"],
    listingDescription: "A fictional rooftop dining concept with an open-air city setting.",
    features: ["Rooftop dining atmosphere", "Outdoor seating concept", "Sunset and evening dining"],
    images: [local("experiences/rooftop-dining.jpg"), local("restaurants/cafe-interior.jpg"), local("occasions/corporate-events.jpg")],
    prices: [4800, 9200, 16800],
    priceUnit: "couple",
    guestCapacity: [2, 4, 8],
    packages: true,
    related: [links.candlelight, links.friends, links.getaway],
    relatedServices: ["venues", "catering", "entertainment"],
  },
  "couple-spa": {
    categoryLabel: "COUPLE EXPERIENCES",
    names: ["Together, Slowly", "The Two of Us Studio", "Shared Hour Experiences"],
    listingDescription: "A fictional couple activity concept for wellness, creativity and shared time.",
    features: ["Activities for two", "Relaxed shared setting", "Choice of experience format"],
    images: [local("experiences/couple-experiences.jpg"), local("experiences/candlelight-dinner.jpg"), local("experiences/weekend-getaways.jpg")],
    prices: [5200, 9800, 18500],
    priceUnit: "couple",
    guestCapacity: [2, 2, 2],
    packages: true,
    related: [links.candlelight, links.proposal, links.getaway],
    relatedServices: ["venues", "catering"],
  },
  "friends-and-outings": {
    categoryLabel: "GROUP ACTIVITIES & OUTINGS",
    names: ["The Friends' Field Day", "Gather & Play", "The Social Club Experience"],
    listingDescription: "A fictional group outing concept for friends looking to spend time together.",
    features: ["Group-friendly activities", "Flexible session formats", "Social gathering space"],
    images: [local("occasions/friends-outings.jpg"), local("occasions/birthdays.jpg"), local("experiences/live-music-entertainment.jpg")],
    prices: [3800, 7600, 14800],
    priceUnit: "group",
    guestCapacity: [6, 12, 24],
    packages: true,
    related: [links.adventure, links.birthday, links.music],
    relatedServices: ["venues", "catering", "entertainment"],
  },
  "adventure-activities": {
    categoryLabel: "OUTDOOR & ADVENTURE ACTIVITIES",
    names: ["Trail & Tide Adventures", "The Open Air Collective", "Beyond the Trail"],
    listingDescription: "A fictional outdoor activity concept. Participation requirements and safety must be confirmed with a real operator.",
    features: ["Guided outdoor activity concept", "Group participation options", "Safety briefing required"],
    images: [local("experiences/adventure-activities.jpg"), local("experiences/weekend-getaways.jpg"), local("occasions/friends-outings.jpg")],
    prices: [1800, 4200, 8500],
    priceUnit: "person",
    guestCapacity: [4, 8, 16],
    packages: true,
    related: [links.friends, links.getaway, links.graduation],
    relatedServices: ["event-planners", "entertainment"],
  },
  "live-music": {
    categoryLabel: "LIVE MUSIC & ENTERTAINMENT",
    names: ["The Listening Room Sessions", "The Evening Set", "The Live Music Collective"],
    listingDescription: "A fictional live performance concept for private gatherings and nights out.",
    features: ["Live performance concept", "Set and event format planning", "Sound requirements to confirm"],
    images: [local("experiences/live-music-entertainment.jpg"), local("occasions/festivals.jpg"), local("occasions/corporate-events.jpg")],
    prices: [18000, 36000, 68000],
    priceUnit: "performance",
    guestCapacity: [40, 120, 300],
    packages: true,
    related: [links.festival, links.corporate, links.friends],
    relatedServices: ["entertainment", "venues", "event-planners"],
  },
  "couple-dates": {
    categoryLabel: "COUPLE DATE EXPERIENCES",
    names: ["The Date Table", "Two of Us Café", "The Shared Evening"],
    listingDescription: "A fictional couple-date concept for a relaxed meal or shared outing.",
    features: ["Table or café experience", "Couple-friendly planning", "Personal date details"],
    images: [local("experiences/couple-dates-1.jpg"), local("experiences/couple-dates-2.jpg"), local("experiences/couple-dates-3.jpg")],
    prices: [3500, 7200, 14500],
    priceUnit: "couple",
    guestCapacity: [2, 2, 4],
    packages: true,
    related: [links.candlelight, links.proposal, links.couple],
    relatedServices: ["venues", "catering", "decoration", "photography"],
  },
};

const photoSeeds: Omit<CollectionSeed, "description" | "related" | "relatedServices" | "packages">[] = [
  { slug: "wedding-photography", title: "Wedding Photography", image: local("occasions/weddings.jpg"), imageAlt: "Wedding photography portfolio", categoryLabel: "WEDDING PHOTOGRAPHY", names: ["The Vow Story Studio", "Still & Ceremony", "The Wedding Frame"], listingDescription: "A fictional wedding photography portfolio concept for ceremony and reception coverage.", features: ["Wedding day coverage", "Edited digital gallery", "Coverage details to confirm"], images: [local("occasions/weddings.jpg"), local("occasions/engagements.jpg"), local("occasions/anniversaries.jpg")], prices: [48000, 72000, 110000], priceUnit: "event" },
  { slug: "pre-wedding-photography", title: "Pre-wedding Photography", image: local("occasions/engagements.jpg"), imageAlt: "Pre-wedding photography portfolio", categoryLabel: "PRE-WEDDING PHOTOGRAPHY", names: ["Before the Vows", "Two in Focus", "The Pre-wedding Story"], listingDescription: "A fictional pre-wedding photography concept for couple portraits and planned sessions.", features: ["Couple portrait session", "Location planning", "Edited digital gallery"], images: [local("occasions/engagements.jpg"), local("experiences/couple-experiences.jpg"), local("occasions/proposals.jpg")], prices: [18000, 32000, 52000], priceUnit: "session" },
  { slug: "engagement-photography", title: "Engagement Photography", image: local("occasions/engagements.jpg"), imageAlt: "Engagement photography portfolio", categoryLabel: "ENGAGEMENT PHOTOGRAPHY", names: ["The Ring Story", "Promise in Focus", "The Engagement Frame"], listingDescription: "A fictional engagement photography concept for ring ceremonies and portraits.", features: ["Ring ceremony coverage", "Family portraits", "Edited digital gallery"], images: [local("occasions/engagements.jpg"), local("occasions/proposals.jpg"), local("occasions/weddings.jpg")], prices: [22000, 38000, 62000], priceUnit: "event" },
  { slug: "birthday-photography", title: "Birthday Photography", image: local("occasions/birthdays.jpg"), imageAlt: "Birthday photography portfolio", categoryLabel: "BIRTHDAY PHOTOGRAPHY", names: ["The Birthday Edit", "Candles & Candid", "The Party Frame"], listingDescription: "A fictional birthday photography concept for party moments and portraits.", features: ["Party coverage", "Cake and portrait moments", "Edited digital gallery"], images: [local("occasions/birthdays.jpg"), local("occasions/graduation.jpg"), local("occasions/festivals.jpg")], prices: [12000, 22000, 38000], priceUnit: "event" },
  { slug: "couple-photography", title: "Couple Photography", image: local("experiences/couple-experiences.jpg"), imageAlt: "Couple photography portfolio", categoryLabel: "COUPLE PHOTOGRAPHY", names: ["The Two of Us in Focus", "Between Moments Studio", "The Couple Portrait Co."], listingDescription: "A fictional couple portrait concept for relaxed lifestyle photography.", features: ["Portrait session", "Location planning", "Edited digital gallery"], images: [local("experiences/couple-experiences.jpg"), local("occasions/anniversaries.jpg"), local("experiences/candlelight-dinner.jpg")], prices: [12000, 24000, 42000], priceUnit: "session" },
  { slug: "maternity-newborn", title: "Maternity & Newborn", image: local("occasions/baby-showers.jpg"), imageAlt: "Maternity and newborn photography portfolio", categoryLabel: "MATERNITY & NEWBORN PHOTOGRAPHY", names: ["Little Beginnings Studio", "The New Chapter Portraits", "Soft Light Family Stories"], listingDescription: "A fictional family photography concept for maternity and newborn portraits.", features: ["Family portrait session", "Gentle, home-led setup", "Edited digital gallery"], images: [local("occasions/baby-showers.jpg"), local("occasions/housewarming.jpg"), local("occasions/anniversaries.jpg")], prices: [16000, 28000, 48000], priceUnit: "session" },
  { slug: "portrait-fashion", title: "Portrait & Fashion", image: local("occasions/graduation.jpg"), imageAlt: "Portrait photography portfolio", categoryLabel: "PORTRAIT & FASHION PHOTOGRAPHY", names: ["The Portrait Atelier", "Lightwell Portraits", "The Frame Studio"], listingDescription: "A fictional portrait photography concept for personal, fashion and portfolio sessions.", features: ["Portrait-led session", "Studio or location planning", "Edited digital gallery"], images: [local("occasions/graduation.jpg"), local("occasions/corporate-events.jpg"), local("experiences/couple-experiences.jpg")], prices: [10000, 22000, 40000], priceUnit: "session" },
  { slug: "corporate-photography", title: "Corporate Photography", image: local("occasions/corporate-events.jpg"), imageAlt: "Corporate photography portfolio", categoryLabel: "CORPORATE PHOTOGRAPHY", names: ["The Company Story Studio", "Workday in Focus", "The Corporate Frame"], listingDescription: "A fictional corporate photography concept for conferences, teams and business events.", features: ["Conference and team coverage", "Event portrait options", "Edited digital gallery"], images: [local("occasions/corporate-events.jpg"), local("experiences/live-music-entertainment.jpg"), local("occasions/festivals.jpg")], prices: [28000, 52000, 88000], priceUnit: "event" },
  { slug: "travel-photography", title: "Travel Photography", image: local("experiences/weekend-getaways.jpg"), imageAlt: "Travel photography portfolio", categoryLabel: "TRAVEL PHOTOGRAPHY", names: ["The Open Road Journal", "Elsewhere in Focus", "The Travel Frame"], listingDescription: "A fictional travel photography concept for destinations, journeys and portraits.", features: ["Travel-led photo session", "Location and schedule planning", "Edited digital gallery"], images: [local("experiences/weekend-getaways.jpg"), local("experiences/adventure-activities.jpg"), local("occasions/festivals.jpg")], prices: [18000, 36000, 68000], priceUnit: "session" },
  { slug: "cinematic-videography", title: "Cinematic Videography", image: local("experiences/live-music-entertainment.jpg"), imageAlt: "Cinematic videography portfolio", categoryLabel: "CINEMATIC VIDEOGRAPHY", names: ["The Moving Story Co.", "Frame by Frame Films", "The Cinema Edit"], listingDescription: "A fictional videography concept for event films and short-form highlights.", features: ["Event film concept", "Edited highlight video", "Delivery scope to confirm"], images: [local("experiences/live-music-entertainment.jpg"), local("occasions/weddings.jpg"), local("occasions/engagements.jpg")], prices: [32000, 58000, 96000], priceUnit: "event" },
  { slug: "drone-photography", title: "Drone Photography", image: local("experiences/adventure-activities.jpg"), imageAlt: "Aerial photography portfolio", categoryLabel: "DRONE PHOTOGRAPHY", names: ["Above the Moment", "The Aerial Frame", "Skyline Story Studio"], listingDescription: "A fictional aerial imaging concept. Flight permissions and site requirements must be confirmed for any real project.", features: ["Aerial image concept", "Location and permissions check", "Edited digital gallery"], images: [local("experiences/adventure-activities.jpg"), local("experiences/weekend-getaways.jpg"), local("occasions/corporate-events.jpg")], prices: [18000, 32000, 56000], priceUnit: "session" },
  { slug: "other-photography-services", title: "Other Photography Services", image: local("experiences/couple-experiences.jpg"), imageAlt: "Photography portfolio", categoryLabel: "PHOTOGRAPHY SERVICES", names: ["The Everyday Story Studio", "Good Light Collective", "The Photo Session Co."], listingDescription: "A fictional photography concept for custom briefs and sessions.", features: ["Custom brief discussion", "Location and schedule planning", "Edited digital gallery"], images: [local("experiences/couple-experiences.jpg"), local("occasions/housewarming.jpg"), local("occasions/festivals.jpg")], prices: [12000, 26000, 48000], priceUnit: "session" },
];

const tripSeeds: CollectionSeed[] = [
  { slug: "weekend-getaways", title: "Weekend Getaways", description: "Browse illustrative short-break stays and experiences for a change of scene.", image: local("experiences/weekend-getaways.jpg"), imageAlt: "A mountain retreat for a weekend getaway", categoryLabel: "WEEKEND GETAWAYS", names: ["The Quiet Valley Stay", "The Hillhouse Weekend", "The Cedar Grove Retreat"], listingDescription: "A fictional short-stay concept. Destination, transport, inclusions and dates are not confirmed.", features: ["Short-break stay concept", "Destination-led experience", "Trip details to confirm"], images: [local("experiences/weekend-getaways.jpg"), local("experiences/adventure-activities.jpg"), local("experiences/couple-experiences.jpg")], prices: [8500, 14500, 26000], priceUnit: "night", packages: true, related: [links.adventure, links.couple, links.friends], relatedServices: ["event-planners"] },
  { slug: "domestic-trips", title: "Domestic Trips", description: "Explore demo trip concepts for journeys within India.", image: local("experiences/weekend-getaways.jpg"), imageAlt: "A scenic domestic trip", categoryLabel: "DOMESTIC TRIPS", names: ["The India Trail Journey", "Across the States Travel Co.", "The Local Latitude Tour"], listingDescription: "A fictional domestic trip concept. Destinations, transport and travel dates are illustrative only.", features: ["India itinerary concept", "Local experience ideas", "Travel terms to confirm"], images: [local("experiences/weekend-getaways.jpg"), local("experiences/adventure-activities.jpg"), local("occasions/festivals.jpg")], prices: [12500, 24500, 42000], priceUnit: "person", packages: true, related: [links.getaway, links.adventure, links.festival], relatedServices: [] },
  { slug: "international-trips", title: "International Trips", description: "Explore illustrative international travel concepts and itinerary ideas.", image: local("experiences/weekend-getaways.jpg"), imageAlt: "A travel escape", categoryLabel: "INTERNATIONAL TRIPS", names: ["Elsewhere Escape Co.", "The Faraway Itinerary", "The Open Passport Journey"], listingDescription: "A fictional international trip concept. Entry requirements, flights and travel dates are not confirmed.", features: ["Itinerary concept", "Destination experience ideas", "Travel requirements to confirm"], images: [local("experiences/weekend-getaways.jpg"), local("experiences/rooftop-dining.jpg"), local("experiences/adventure-activities.jpg")], prices: [68000, 112000, 185000], priceUnit: "person", packages: true, related: [links.couple, links.getaway, links.adventure], relatedServices: [] },
  { slug: "trekking", title: "Trekking", description: "Browse demo guided trekking concepts with routes and requirements to confirm.", image: local("experiences/adventure-activities.jpg"), imageAlt: "Trekking trail", categoryLabel: "TREKKING", names: ["The Ridge & Valley Trek", "Footpath Adventure Co.", "The High Trail Collective"], listingDescription: "A fictional trekking concept. Route conditions, guides, permits and safety arrangements are not confirmed.", features: ["Guided route concept", "Group trek format", "Safety and permits to confirm"], images: [local("experiences/adventure-activities.jpg"), local("experiences/weekend-getaways.jpg"), local("occasions/friends-outings.jpg")], prices: [2400, 5200, 9800], priceUnit: "person", packages: true, related: [links.adventure, links.friends, links.getaway], relatedServices: [] },
  { slug: "camping-glamping", title: "Camping & Glamping", description: "Discover demo outdoor stays, from simple camp setups to comfortable retreats.", image: local("experiences/weekend-getaways.jpg"), imageAlt: "A quiet outdoor retreat", categoryLabel: "CAMPING & GLAMPING", names: ["Under Open Skies Camp", "The Canvas & Cedar Retreat", "The Starlit Stay"], listingDescription: "A fictional outdoor stay concept. Site conditions, facilities and dates are not confirmed.", features: ["Outdoor stay concept", "Overnight setting", "Facilities and safety to confirm"], images: [local("experiences/weekend-getaways.jpg"), local("experiences/adventure-activities.jpg"), local("occasions/housewarming.jpg")], prices: [4200, 8800, 16500], priceUnit: "night", packages: true, related: [links.adventure, links.getaway, links.friends], relatedServices: [] },
  { slug: "adventure-activities", title: "Adventure Activities", description: "Explore demo adventure and outdoor activity concepts for individuals and groups.", image: local("experiences/adventure-activities.jpg"), imageAlt: "Adventure activity outdoors", categoryLabel: "TRIP ADVENTURE ACTIVITIES", names: ["The Outdoor Hour Co.", "Wildpath Activities", "The Adventure Field"], listingDescription: "A fictional adventure activity concept. Operator credentials and safety requirements are not verified.", features: ["Outdoor activity concept", "Group participation options", "Safety details to confirm"], images: [local("experiences/adventure-activities.jpg"), local("occasions/friends-outings.jpg"), local("experiences/weekend-getaways.jpg")], prices: [1500, 3800, 7200], priceUnit: "person", packages: true, related: [links.adventure, links.friends, links.getaway], relatedServices: [] },
  { slug: "road-trips", title: "Road Trips", description: "Plan an illustrative road trip around routes, stops and time on the road.", image: local("experiences/weekend-getaways.jpg"), imageAlt: "A road trip through scenic countryside", categoryLabel: "ROAD TRIPS", names: ["The Long Way Around", "Open Road Itineraries", "The Scenic Route Collective"], listingDescription: "A fictional road trip concept. Route conditions, transport and accommodations are not confirmed.", features: ["Route and stop concept", "Flexible itinerary idea", "Transport details to confirm"], images: [local("experiences/weekend-getaways.jpg"), local("experiences/adventure-activities.jpg"), local("occasions/festivals.jpg")], prices: [6800, 14200, 28000], priceUnit: "person", packages: true, related: [links.getaway, links.adventure, links.friends], relatedServices: [] },
  { slug: "beach-mountain-getaways", title: "Beach & Mountain Getaways", description: "Browse demo escapes for coastlines, hills and scenic stays.", image: local("experiences/weekend-getaways.jpg"), imageAlt: "A scenic mountain getaway", categoryLabel: "BEACH & MOUNTAIN GETAWAYS", names: ["Coast & Canopy Stays", "The Mountain Window", "The Blue Horizon Retreat"], listingDescription: "A fictional destination stay concept. Locations, transport and availability are illustrative only.", features: ["Scenic stay concept", "Outdoor and local experience ideas", "Trip details to confirm"], images: [local("experiences/weekend-getaways.jpg"), local("experiences/adventure-activities.jpg"), local("experiences/rooftop-dining.jpg")], prices: [9200, 16800, 29500], priceUnit: "night", packages: true, related: [links.getaway, links.adventure, links.couple], relatedServices: [] },
  { slug: "wildlife-nature", title: "Wildlife & Nature", description: "Explore demo nature-focused trips and responsible outdoor experiences.", image: local("experiences/adventure-activities.jpg"), imageAlt: "Nature trail", categoryLabel: "WILDLIFE & NATURE", names: ["The Wild Meadow Journey", "Fieldnotes Nature Trips", "The Quiet Forest Route"], listingDescription: "A fictional nature trip concept. Wildlife sightings, park access and guides are not guaranteed.", features: ["Nature-led itinerary concept", "Responsible observation focus", "Access and guide details to confirm"], images: [local("experiences/adventure-activities.jpg"), local("experiences/weekend-getaways.jpg"), local("occasions/festivals.jpg")], prices: [4800, 9800, 18500], priceUnit: "person", packages: true, related: [links.adventure, links.getaway, links.friends], relatedServices: [] },
  { slug: "spiritual-cultural-trips", title: "Spiritual & Cultural Trips", description: "Explore demo cultural and heritage trip concepts with thoughtful local context.", image: local("occasions/festivals.jpg"), imageAlt: "Cultural gathering", categoryLabel: "SPIRITUAL & CULTURAL TRIPS", names: ["The Living Heritage Trail", "Culture & Context Journeys", "The Sacred Places Route"], listingDescription: "A fictional cultural trip concept. Itineraries, access and local arrangements are not confirmed.", features: ["Cultural route concept", "Local context and heritage", "Access details to confirm"], images: [local("occasions/festivals.jpg"), local("experiences/weekend-getaways.jpg"), local("occasions/housewarming.jpg")], prices: [3800, 8200, 15600], priceUnit: "person", packages: true, related: [links.festival, links.getaway, links.friends], relatedServices: [] },
  { slug: "cruises", title: "Cruises", description: "Browse illustrative cruise and water-based escape concepts.", image: local("experiences/rooftop-dining.jpg"), imageAlt: "Evening dining with a city view", categoryLabel: "CRUISES & WATER ESCAPES", names: ["The Bluewater Passage", "The Harbour Evening", "Open Sea Journeys"], listingDescription: "A fictional cruise concept. Vessel operators, routes, safety and schedules are not verified.", features: ["Water-based trip concept", "Route and onboard experience ideas", "Operator details to confirm"], images: [local("experiences/rooftop-dining.jpg"), local("experiences/weekend-getaways.jpg"), local("experiences/candlelight-dinner.jpg")], prices: [12500, 28500, 58000], priceUnit: "person", packages: true, related: [links.getaway, links.couple, links.friends], relatedServices: [] },
  { slug: "group-tours", title: "Group Tours", description: "Find demo group journey concepts for shared discovery and organised outings.", image: local("occasions/friends-outings.jpg"), imageAlt: "Friends on a group outing", categoryLabel: "GROUP TOURS", names: ["The Together Travel Club", "The Group Trail Collective", "Common Ground Journeys"], listingDescription: "A fictional group tour concept. Group size, schedules and operator details are not confirmed.", features: ["Shared itinerary concept", "Group activity options", "Travel details to confirm"], images: [local("occasions/friends-outings.jpg"), local("experiences/adventure-activities.jpg"), local("occasions/festivals.jpg")], prices: [3200, 7800, 14500], priceUnit: "person", packages: true, related: [links.friends, links.getaway, links.adventure], relatedServices: [] },
];

function packageNames(title: string): [string, string, string] {
  return [`Essential ${title}`, `Signature ${title}`, `Full ${title} Experience`];
}

function createCollection(
  domain: MarketplaceDomain,
  seed: CollectionSeed,
  options: { indexHref: string; related?: MarketplaceLink[] },
): MarketplaceCollection {
  const locations = seed.locations ?? ["Bengaluru", "Mysuru", "Hyderabad"];
  const listingSlugs = seed.names.map((name, index) =>
    domain === "service"
      ? getVendorSlug(name, locations[index])
      : `${domain}-${seed.slug}-${index + 1}`,
  );
  const listingData = seed.names.map((name, index) => {
    const hasWideListingImage =
      (domain === "occasion" &&
        seed.slug === "weddings" &&
        index === 0) ||
      (domain === "occasion" &&
        seed.slug === "birthdays" &&
        index < 2) ||
      (domain === "experience" &&
        seed.slug === "couple-dates" &&
        (index === 0 || index === 2));
    const listingImageName =
      domain === "occasion" && seed.slug === "baby-showers" && index === 0
        ? "little-cloud-gathering"
        : `${index + 1}${hasWideListingImage ? "-wide" : ""}`;
    const packages = seed.packages
      ? packageNames(seed.title).map((packageName, packageIndex) => ({
          name: packageName,
          description: `An illustrative ${seed.title.toLowerCase()} option. Scope and price are examples only.`,
          price: Math.round(
            (seed.prices[index] * [0.8, 1, 1.45][packageIndex]) / 100,
          ) * 100,
          priceUnit: seed.priceUnit,
          image:
            domain === "experience" && seed.slug === "couple-spa" && packageIndex === 1
              ? assignedImage("marketplace", domain, seed.slug, "packages", "signature-couple-experiences")
              : assignedImage("marketplace", domain, seed.slug, "packages", `${packageIndex + 1}`),
          imageAlt: `${packageName} illustrative package`,
          inclusions: seed.features.slice(0, packageIndex + 1),
        }))
      : [];
    return {
      slug: listingSlugs[index],
      name,
      domain,
      collectionSlug: seed.slug,
      collectionTitle: seed.title,
      categoryLabel: seed.categoryLabel,
      location: locations[index],
      description: seed.listingDescription,
      image: assignedImage("marketplace", domain, seed.slug, "listing-cards", listingImageName),
      imageAlt: `${name} — illustrative category-appropriate demo listing`,
      detailImage: assignedImage("marketplace", domain, seed.slug, "listing-details", `${index + 1}-cover`),
      indexImage: assignedImage("marketplace", domain, seed.slug, "index-featured", `${index + 1}`),
      gallery: [1, 2].map((galleryIndex) => ({
        image: assignedImage("marketplace", domain, seed.slug, "listing-details", `${index + 1}-gallery-${galleryIndex}`),
        imageAlt: `${name} — demo portfolio image ${galleryIndex + 1}`,
      })),
      startingPrice: seed.prices[index],
      priceUnit: seed.priceUnit,
      guestCapacity: seed.guestCapacity?.[index],
      features: seed.features,
      packages,
      href:
        domain === "service"
          ? `/vendors/${listingSlugs[index]}`
          : `/listings/${listingSlugs[index]}`,
    } satisfies MarketplaceListing;
  });
  const firstListing = listingData[0];
  return {
    domain,
    slug: seed.slug,
    title: seed.title,
    description: seed.description,
    image:
      domain === "occasion" && seed.slug === "weddings"
        ? assignedImage("marketplace", domain, seed.slug, "collection-hero-wide")
        : assignedImage("marketplace", domain, seed.slug, "collection-hero"),
    imageAlt: `${seed.title} illustrative category image`,
    indexImage: assignedImage("marketplace", domain, seed.slug, "index-category"),
    indexHref: options.indexHref,
    categoryLabel: seed.categoryLabel,
    listings: listingData,
    packages: firstListing.packages,
    related: (options.related ?? []).map((item, index) => ({
      ...item,
      image: assignedImage("marketplace", domain, seed.slug, "related-categories", `${index + 1}`),
    })),
    relatedServices: seed.relatedServices.map((serviceSlug, index) => ({
      ...serviceLink(serviceSlug),
      image: assignedImage("marketplace", domain, seed.slug, "related-services", `${index + 1}`),
    })),
  };
}

function seedFromDiscoveryPage(
  page: DiscoveryPageData,
  seed: Omit<CollectionSeed, "slug" | "title" | "description" | "image" | "imageAlt">,
): CollectionSeed {
  return {
    ...seed,
    slug: page.slug,
    title: page.title,
    description: page.description,
    image: page.image,
    imageAlt: page.imageAlt,
  };
}

const occasionCollections = occasionPages.map((page) =>
  createCollection(
    "occasion",
    seedFromDiscoveryPage(page, occasionSeeds[page.slug]),
    { indexHref: "/occasions", related: page.related.map((reference) => ({
      label: reference.label,
      href:
        reference.domain === "trip"
          ? `/trips/${reference.slug}`
          : `/${reference.domain === "occasion" ? "occasions" : "experiences"}/${reference.slug}`,
      image: reference.domain === "occasion"
        ? occasionPages.find((item) => item.slug === reference.slug)?.image ?? page.image
        : reference.domain === "experience"
          ? experiencePages.find((item) => item.slug === reference.slug)?.image ?? page.image
          : local("experiences/weekend-getaways.jpg"),
      imageAlt: `${reference.label} discovery`,
    })) },
  ),
);

const experienceCollections = experiencePages.map((page) =>
  createCollection(
    "experience",
    seedFromDiscoveryPage(page, experienceSeeds[page.slug]),
    { indexHref: "/experiences", related: page.related.map((reference) => ({
      label: reference.label,
      href:
        reference.domain === "trip"
          ? `/trips/${reference.slug}`
          : `/${reference.domain === "occasion" ? "occasions" : "experiences"}/${reference.slug}`,
      image: reference.domain === "occasion"
        ? occasionPages.find((item) => item.slug === reference.slug)?.image ?? page.image
        : reference.domain === "experience"
          ? experiencePages.find((item) => item.slug === reference.slug)?.image ?? page.image
          : local("experiences/weekend-getaways.jpg"),
      imageAlt: `${reference.label} discovery`,
    })) },
  ),
);

const slugify = (value: string) =>
  value.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const tripTopicTitles: Record<string, string> = {
  "weekend-getaways": "Weekend Getaways",
  "domestic-trips": "Domestic Trips",
  "international-trips": "International Trips",
  trekking: "Trekking",
  "camping-glamping": "Camping & Glamping",
  "adventure-activities": "Adventure Activities",
  "road-trips": "Road Trips",
  "beach-mountain-getaways": "Beach & Mountain Getaways",
  "wildlife-nature": "Wildlife & Nature",
  "spiritual-cultural-trips": "Spiritual & Cultural Trips",
  cruises: "Cruises",
  "group-tours": "Group Tours",
};

const tripTopicSeeds = new Map(tripSeeds.map((seed) => [seed.slug, seed]));
export const tripCollections = tripTopics.map((topic) => {
  const slug = slugify(topic);
  const seed = tripTopicSeeds.get(slug);
  if (!seed) {
    throw new Error(`Missing marketplace data for trip topic: ${slug}`);
  }
  return createCollection("trip", seed, { indexHref: "/trips", related: seed.related });
});

const photoDescription = (title: string) =>
  `Browse illustrative ${title.toLowerCase()} portfolios and compare example coverage options.`;
const photoCollections = photoSeeds.map((seed) =>
  createCollection(
    "photography",
    {
      ...seed,
      description: photoDescription(seed.title),
      related: [links.wedding, links.birthday, links.couple],
      relatedServices: ["photography"],
      packages: true,
    },
    { indexHref: "/photography", related: [links.wedding, links.birthday, links.couple] },
  ),
);

const serviceCollectionSeeds: Record<CategorySlug, { features: [string, string, string]; prices: [number, number, number]; priceUnit: string }> = {
  venues: { features: ["Event space options", "Guest layout planning", "Venue details to confirm"], prices: [95000, 145000, 185000], priceUnit: "event" },
  catering: { features: ["Menu options", "Service format planning", "Dietary details to confirm"], prices: [950, 1250, 780], priceUnit: "guest" },
  decoration: { features: ["Styling direction", "Floral and table details", "Setup scope to confirm"], prices: [48000, 82000, 85000], priceUnit: "event" },
  photography: { features: ["Event coverage", "Portrait options", "Image delivery details to confirm"], prices: [45000, 58000, 72000], priceUnit: "event" },
  "event-planners": { features: ["Planning support", "Event coordination", "Scope to confirm"], prices: [85000, 110000, 145000], priceUnit: "event" },
  entertainment: { features: ["Performance format", "Schedule planning", "Sound details to confirm"], prices: [28000, 35000, 52000], priceUnit: "performance" },
  cakes: { features: ["Flavour selection", "Custom design concept", "Serving details to confirm"], prices: [3800, 4500, 6200], priceUnit: "cake" },
};

const serviceCollections = categories.map((category) => {
  const config = serviceCollectionSeeds[category.slug];
  const images = serviceImages[category.slug];
  const seed: CollectionSeed = {
    slug: category.slug,
    title: category.name,
    description: category.description,
    image: images[0],
    imageAlt: `${category.name} service`,
    categoryLabel: category.shortName.toUpperCase(),
    names: [
      category.listings[0].name,
      category.listings[1].name,
      category.listings[2].name,
    ],
    listingDescription: `${category.description} This fictional example is for website preview only.`,
    features: config.features,
    images,
    prices: config.prices,
    priceUnit: config.priceUnit,
    guestCapacity: category.hasGuestCapacity ? [150, 300, 500] : undefined,
    locations: [
      category.listings[0].location,
      category.listings[1].location,
      category.listings[2].location,
    ],
    related: [],
    relatedServices: [],
  };
  return createCollection("service", seed, { indexHref: "/categories" });
});

export const marketplaceCollections = [
  ...occasionCollections,
  ...experienceCollections,
  ...tripCollections,
  ...photoCollections,
  ...serviceCollections,
];

export function getMarketplaceCollection(
  domain: MarketplaceDomain,
  slug: string,
) {
  return marketplaceCollections.find(
    (collection) => collection.domain === domain && collection.slug === slug,
  );
}

export function getMarketplaceListing(slug: string) {
  return marketplaceCollections
    .flatMap((collection) => collection.listings)
    .find((listing) => listing.slug === slug && listing.domain !== "service");
}

export function getMarketplaceCollections(domain: MarketplaceDomain) {
  return marketplaceCollections.filter(
    (collection) => collection.domain === domain,
  );
}

export const photographyCollections = photoCollections;
export const serviceMarketplaceCollections = serviceCollections;
export const tripMarketplaceCollections = tripCollections;

export const discoveryCollectionForPage = (page: DiscoveryPageData) =>
  getMarketplaceCollection(page.domain, page.slug);

export const photoTopicSlugs = photographySpecialties.map((label) => ({
  label,
  slug: photoSeeds.find((seed) => seed.title === label)?.slug ?? slugify(label),
}));

export const tripTopicSlugs = tripTopics.map((label) => ({
  label,
  slug: slugify(label),
  title: tripTopicTitles[slugify(label)] ?? label,
}));
