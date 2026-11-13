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
  rating: number;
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

const image = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

export const categories: Category[] = [
  {
    slug: "venues",
    name: "Wedding Venues",
    shortName: "Venues",
    description:
      "Find a setting that feels like you, from garden celebrations to intimate city spaces.",
    pricingModel: "per event",
    hasGuestCapacity: true,
    listings: [
      {
        id: "venues-1",
        name: "The Banyan House",
        location: "Bengaluru",
        price: 95000,
        rating: 4.9,
        guestCapacity: 300,
        image: image("photo-1519167758481-83f550bb49b3"),
        imageAlt: "An elegant event venue decorated for a celebration",
      },
      {
        id: "venues-2",
        name: "Garden of Amara",
        location: "Bengaluru",
        price: 145000,
        rating: 4.8,
        guestCapacity: 500,
        image: image("photo-1519741497674-611481863552"),
        imageAlt: "A warmly lit outdoor wedding celebration",
      },
      {
        id: "venues-3",
        name: "The Ivory Courtyard",
        location: "Jaipur",
        price: 185000,
        rating: 5.0,
        guestCapacity: 250,
        image: image("photo-1515934751635-c81c6bc9a2d8"),
        imageAlt: "A romantic courtyard set up for a wedding",
      },
      {
        id: "venues-4",
        name: "Lakeview House",
        location: "Hyderabad",
        price: 125000,
        rating: 4.7,
        guestCapacity: 150,
        image: image("photo-1464366400600-7168b8af9bc3"),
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
        rating: 4.8,
        guestCapacity: 500,
        image: image("photo-1555244162-803834f70033"),
        imageAlt: "A beautifully presented meal for a celebration",
      },
      {
        id: "catering-2",
        name: "The Gathered Table",
        location: "Mumbai",
        price: 1250,
        rating: 4.9,
        guestCapacity: 350,
        image: image("photo-1520857014576-2c4f4c972b57"),
        imageAlt: "An elegant table laid for a special occasion",
      },
      {
        id: "catering-3",
        name: "Cardamom & Co.",
        location: "Hyderabad",
        price: 780,
        rating: 4.7,
        guestCapacity: 200,
        image: image("photo-1515003197210-e0cd7184f8b5"),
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
        rating: 5.0,
        image: image("photo-1511285560929-80b456fea0bc"),
        imageAlt: "A floral celebration table with candles and delicate decor",
      },
      {
        id: "decoration-2",
        name: "Petal & Pine Studio",
        location: "Mumbai",
        price: 48000,
        rating: 4.8,
        image: image("photo-1478146896981-b80fe463b330"),
        imageAlt: "Soft floral arrangements at an intimate event",
      },
      {
        id: "decoration-3",
        name: "Mogra House",
        location: "Jaipur",
        price: 82000,
        rating: 4.9,
        image: image("photo-1464366400600-7168b8af9bc3"),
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
        rating: 4.9,
        image: image("photo-1532712938310-34cb3982ef74"),
        imageAlt: "Guests celebrating together beneath warm evening lights",
      },
      {
        id: "photography-2",
        name: "The Candid Chapter",
        location: "Delhi",
        price: 72000,
        rating: 5.0,
        image: image("photo-1519741497674-611481863552"),
        imageAlt: "A couple sharing a joyful moment at an outdoor wedding",
      },
      {
        id: "photography-3",
        name: "Lightwell Stories",
        location: "Hyderabad",
        price: 45000,
        rating: 4.7,
        image: image("photo-1511285560929-80b456fea0bc"),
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
        rating: 4.9,
        guestCapacity: 400,
        image: image("photo-1519225421980-715cb0215aed"),
        imageAlt: "An elegant wedding reception arranged by an event team",
      },
      {
        id: "planners-2",
        name: "The Good Day Company",
        location: "Mumbai",
        price: 85000,
        rating: 4.8,
        guestCapacity: 250,
        image: image("photo-1519741497674-611481863552"),
        imageAlt: "A garden wedding set up for an intimate celebration",
      },
      {
        id: "planners-3",
        name: "Olive & Occasion",
        location: "Delhi",
        price: 145000,
        rating: 5.0,
        guestCapacity: 600,
        image: image("photo-1519167758481-83f550bb49b3"),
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
        rating: 4.8,
        guestCapacity: 300,
        image: image("photo-1501386761578-eac5c94b800a"),
        imageAlt: "A live band performing at a joyful evening event",
      },
      {
        id: "entertainment-2",
        name: "Mosaic Music Collective",
        location: "Mumbai",
        price: 52000,
        rating: 5.0,
        guestCapacity: 500,
        image: image("photo-1506157786151-b8491531f063"),
        imageAlt: "A crowd enjoying live music at a celebration",
      },
      {
        id: "entertainment-3",
        name: "Raga & Rhythm",
        location: "Jaipur",
        price: 28000,
        rating: 4.7,
        guestCapacity: 180,
        image: image("photo-1516280440614-37939bbacd81"),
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
        rating: 4.9,
        image: image("photo-1578985545062-69928b1d9587"),
        imageAlt: "A decorated celebration cake with delicate floral details",
      },
      {
        id: "cakes-2",
        name: "Sugar Fig Studio",
        location: "Mumbai",
        price: 6200,
        rating: 5.0,
        image: image("photo-1535254973040-607b474cb50d"),
        imageAlt: "An elegant cake finished with fresh flowers",
      },
      {
        id: "cakes-3",
        name: "The Little Whisk",
        location: "Hyderabad",
        price: 3800,
        rating: 4.7,
        image: image("photo-1558301211-0d8c8ddee6ec"),
        imageAlt: "A selection of handcrafted desserts for an event",
      },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
