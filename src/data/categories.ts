import { assignedImage } from "@/data/image-assignments";

export type CategorySlug =
  | "venues"
  | "catering"
  | "decoration"
  | "photography"
  | "event-planners"
  | "entertainment"
  | "cakes";

export type DemoListing = {
  id: string;
  name: string;
  location: string;
  price: number;
  guestCapacity?: number;
  image: string;
  imageAlt: string;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  pricingModel: "per event" | "per guest" | "per performance" | "per cake";
  hasGuestCapacity: boolean;
  listings: DemoListing[];
};

export const categories: Category[] = [
  {
    slug: "venues",
    name: "Venues",
    shortName: "Venues",
    description:
      "Explore event spaces for celebrations and gatherings, from gardens to intimate city venues.",
    pricingModel: "per event",
    hasGuestCapacity: true,
    listings: [
      {
        id: "venues-1",
        name: "The Banyan House",
        location: "Bengaluru",
        price: 95000,
        guestCapacity: 300,
        image: assignedImage("services", "listing-cards", "venues", "1"),
        imageAlt: "An elegant event venue decorated for a celebration",
      },
      {
        id: "venues-2",
        name: "Garden of Amara",
        location: "Bengaluru",
        price: 145000,
        guestCapacity: 500,
        image: assignedImage("services", "listing-cards", "venues", "2"),
        imageAlt: "A warmly lit outdoor wedding celebration",
      },
      {
        id: "venues-3",
        name: "The Ivory Courtyard",
        location: "Jaipur",
        price: 185000,
        guestCapacity: 250,
        image: assignedImage("services", "listing-cards", "venues", "3"),
        imageAlt: "A romantic courtyard set up for a wedding",
      },
      {
        id: "venues-4",
        name: "Lakeview House",
        location: "Hyderabad",
        price: 125000,
        guestCapacity: 150,
        image: assignedImage("services", "listing-cards", "venues", "4"),
        imageAlt: "A refined event table with flowers and candles",
      },
    ],
  },
  {
    slug: "catering",
    name: "Catering",
    shortName: "Catering",
    description:
      "Explore thoughtful menus and generous spreads for every kind of gathering.",
    pricingModel: "per guest",
    hasGuestCapacity: true,
    listings: [
      {
        id: "catering-1",
        name: "Saffron & Sage Kitchen",
        location: "Bengaluru",
        price: 950,
        guestCapacity: 500,
        image: assignedImage("services", "listing-cards", "catering", "1"),
        imageAlt: "A beautifully presented meal for a celebration",
      },
      {
        id: "catering-2",
        name: "The Gathered Table",
        location: "Mumbai",
        price: 1250,
        guestCapacity: 350,
        image: assignedImage("services", "listing-cards", "catering", "2"),
        imageAlt: "An elegant table laid for a special occasion",
      },
      {
        id: "catering-3",
        name: "Cardamom & Co.",
        location: "Hyderabad",
        price: 780,
        guestCapacity: 200,
        image: assignedImage("services", "listing-cards", "catering", "3"),
        imageAlt: "A colorful selection of freshly prepared dishes",
      },
    ],
  },
  {
    slug: "decoration",
    name: "Event Decoration",
    shortName: "Decoration",
    description:
      "Discover floral details, tablescapes and thoughtful styling to make the space your own.",
    pricingModel: "per event",
    hasGuestCapacity: false,
    listings: [
      {
        id: "decoration-1",
        name: "House of Gulmohar",
        location: "Bengaluru",
        price: 85000,
        image: assignedImage("services", "listing-cards", "decoration", "1"),
        imageAlt: "A floral celebration table with candles and delicate decor",
      },
      {
        id: "decoration-2",
        name: "Petal & Pine Studio",
        location: "Mumbai",
        price: 48000,
        image: assignedImage("services", "listing-cards", "decoration", "2"),
        imageAlt: "Soft floral arrangements at an intimate event",
      },
      {
        id: "decoration-3",
        name: "Mogra House",
        location: "Jaipur",
        price: 82000,
        image: assignedImage("services", "listing-cards", "decoration", "3"),
        imageAlt: "An intimate tablescape arranged with flowers",
      },
    ],
  },
  {
    slug: "photography",
    name: "Event Photography",
    shortName: "Photography",
    description:
      "Meet photographers who capture the fleeting, joyful moments you will want to keep.",
    pricingModel: "per event",
    hasGuestCapacity: false,
    listings: [
      {
        id: "photography-1",
        name: "Still & Story Studio",
        location: "Bengaluru",
        price: 58000,
        image: assignedImage("services", "listing-cards", "photography", "1"),
        imageAlt: "A couple sharing a joyful moment at a wedding",
      },
      {
        id: "photography-2",
        name: "The Candid Chapter",
        location: "Delhi",
        price: 72000,
        image: assignedImage("services", "listing-cards", "photography", "2"),
        imageAlt: "A couple sharing a joyful moment at an outdoor wedding",
      },
      {
        id: "photography-3",
        name: "Lightwell Stories",
        location: "Hyderabad",
        price: 45000,
        image: assignedImage("services", "listing-cards", "photography", "3"),
        imageAlt: "A beautifully styled wedding table captured in soft light",
      },
    ],
  },
  {
    slug: "event-planners",
    name: "Event Planners",
    shortName: "Event Planners",
    description:
      "Find a calm, creative planning partner to bring all the moving pieces together.",
    pricingModel: "per event",
    hasGuestCapacity: true,
    listings: [
      {
        id: "planners-1",
        name: "Gather & Grace",
        location: "Bengaluru",
        price: 110000,
        guestCapacity: 400,
        image: assignedImage("services", "listing-cards", "event-planners", "1"),
        imageAlt: "An elegant wedding reception arranged by an event team",
      },
      {
        id: "planners-2",
        name: "The Good Day Company",
        location: "Mumbai",
        price: 85000,
        guestCapacity: 250,
        image: assignedImage("services", "listing-cards", "event-planners", "2"),
        imageAlt: "A garden wedding set up for an intimate celebration",
      },
      {
        id: "planners-3",
        name: "Olive & Occasion",
        location: "Delhi",
        price: 145000,
        guestCapacity: 600,
        image: assignedImage("services", "listing-cards", "event-planners", "3"),
        imageAlt: "A spacious venue styled for a formal celebration",
      },
    ],
  },
  {
    slug: "entertainment",
    name: "Event Entertainment",
    shortName: "Entertainment",
    description:
      "Set the tone for your celebration with live music and entertainment made for the moment.",
    pricingModel: "per performance",
    hasGuestCapacity: true,
    listings: [
      {
        id: "entertainment-1",
        name: "The Weekend Set",
        location: "Bengaluru",
        price: 35000,
        guestCapacity: 300,
        image: assignedImage("services", "listing-cards", "entertainment", "1"),
        imageAlt: "A live band performing at a joyful evening event",
      },
      {
        id: "entertainment-2",
        name: "Mosaic Music Collective",
        location: "Mumbai",
        price: 52000,
        guestCapacity: 500,
        image: assignedImage("services", "listing-cards", "entertainment", "2"),
        imageAlt: "A crowd enjoying live music at a celebration",
      },
      {
        id: "entertainment-3",
        name: "Raga & Rhythm",
        location: "Jaipur",
        price: 28000,
        guestCapacity: 180,
        image: assignedImage("services", "listing-cards", "entertainment", "3"),
        imageAlt: "A vocalist performing on stage at an event",
      },
    ],
  },
  {
    slug: "cakes",
    name: "Cakes & Desserts",
    shortName: "Cakes & Desserts",
    description:
      "Find the finishing touch, from beautifully made celebration cakes to a sweet table.",
    pricingModel: "per cake",
    hasGuestCapacity: false,
    listings: [
      {
        id: "cakes-1",
        name: "Butter & Bloom",
        location: "Bengaluru",
        price: 4500,
        image: assignedImage("services", "listing-cards", "cakes", "1"),
        imageAlt: "A decorated celebration cake with delicate floral details",
      },
      {
        id: "cakes-2",
        name: "Sugar Fig Studio",
        location: "Mumbai",
        price: 6200,
        image: assignedImage("services", "listing-cards", "cakes", "2"),
        imageAlt: "An elegant cake finished with fresh flowers",
      },
      {
        id: "cakes-3",
        name: "The Little Whisk",
        location: "Hyderabad",
        price: 3800,
        image: assignedImage("services", "listing-cards", "cakes", "3"),
        imageAlt: "A selection of handcrafted desserts for an event",
      },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
