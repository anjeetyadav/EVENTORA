export type DiscoveryDomain = "occasion" | "experience" | "trip";

export type DiscoveryIdea = {
  title: string;
  detail: string;
  destination?: DiscoveryReference;
};

export type DiscoveryReference = {
  domain: DiscoveryDomain;
  slug: string;
  label: string;
};

export type DiscoveryPageData = {
  domain: DiscoveryDomain;
  slug: string;
  title: string;
  description: string;
  introduction: string;
  image: string;
  imageAlt: string;
  ideas: DiscoveryIdea[];
  serviceSuggestions?: string[];
  related: DiscoveryReference[];
};

export const occasionPages: DiscoveryPageData[] = [
  {
    domain: "occasion",
    slug: "weddings",
    title: "Weddings",
    description: "Shape a wedding celebration around the people and traditions that matter to you.",
    introduction:
      "Start with the feeling you want the day to have, then consider the venue, ceremony details, food and photography that bring it together.",
    image: "/images/occasions/weddings-1.jpg",
    imageAlt: "Bride and groom together during a wedding ceremony",
    serviceSuggestions: ["Venue and event planning", "Ceremony and reception styling", "Catering", "Photography and videography", "Live entertainment", "Celebration cake"],
    ideas: [
      { title: "Venue and ceremony", detail: "Think about the setting, guest flow and ceremony format that suit your celebration." },
      { title: "Decor and flowers", detail: "Choose a visual direction for the ceremony, dining area and key moments." },
      { title: "Food and hospitality", detail: "Plan the menu, service style and guest needs for the day." },
      { title: "Photography", detail: "Decide which parts of the celebration you want documented." },
    ],
    related: [
      { domain: "occasion", slug: "engagements", label: "Engagements" },
      { domain: "occasion", slug: "proposals", label: "Proposals" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
    ],
  },
  {
    domain: "occasion",
    slug: "engagements",
    title: "Engagements",
    description: "Explore ideas for celebrating an engagement, from a ring ceremony to a gathering with family.",
    introduction:
      "Whether you are planning an intimate announcement or a larger ring ceremony, build the celebration around your preferred setting and guest list.",
    image: "/images/occasions/engagements-1.jpg",
    imageAlt: "A couple celebrating their engagement and exchanging rings",
    serviceSuggestions: ["Ceremony venue", "Floral and event styling", "Catering", "Photography", "Celebration cake"],
    ideas: [
      { title: "Ring ceremony", detail: "Consider the ceremony flow, guest seating and a setting that feels personal." },
      {
        title: "Proposal planning",
        detail: "Plan a private or shared moment with the details that matter to you.",
        destination: { domain: "occasion", slug: "proposals", label: "Proposals" },
      },
      { title: "Celebration styling", detail: "Bring together a colour palette, flowers and a focal point for the gathering." },
      { title: "Photography", detail: "Capture the ring exchange, family moments and portraits." },
    ],
    related: [
      { domain: "occasion", slug: "weddings", label: "Weddings" },
      { domain: "occasion", slug: "proposals", label: "Proposals" },
      { domain: "experience", slug: "couple-spa", label: "Couple Experiences" },
    ],
  },
  {
    domain: "occasion",
    slug: "birthdays",
    title: "Birthdays",
    description: "Plan a birthday gathering with thoughtful details for the guest of honour.",
    introduction:
      "From a small family celebration to a themed party, start with the age group, guest list and the kind of atmosphere you want.",
    image: "/images/occasions/birthdays-1.jpg",
    imageAlt: "Friends celebrating a birthday around a cake with candles",
    serviceSuggestions: ["Party venue", "Theme and decoration", "Catering and cake", "Entertainment and activities", "Photography"],
    ideas: [
      { title: "Themes and styling", detail: "Choose a theme, colours and decorations that suit the guest of honour." },
      { title: "Cake and food", detail: "Plan the cake, menu and any dietary needs for your guests." },
      {
        title: "Surprise parties",
        detail: "Coordinate the reveal, timing and guest arrivals for a surprise celebration.",
        destination: { domain: "occasion", slug: "surprises", label: "Surprises" },
      },
      { title: "Photos and activities", detail: "Consider a photo moment and activities suited to the group." },
    ],
    related: [
      { domain: "occasion", slug: "surprises", label: "Surprises" },
      { domain: "occasion", slug: "anniversaries", label: "Anniversaries" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
    ],
  },
  {
    domain: "occasion",
    slug: "anniversaries",
    title: "Anniversaries",
    description: "Mark an anniversary with a celebration shaped around your story together.",
    introduction:
      "Choose the scale and mood first: a quiet dinner, a gathering with loved ones or a day built around a shared interest.",
    image: "/images/occasions/anniversaries-1.jpg",
    imageAlt: "A couple celebrating an anniversary over a romantic dinner",
    serviceSuggestions: ["Private dining setting", "Menu and catering", "Flowers and table styling", "Photography"],
    ideas: [
      { title: "A romantic dinner", detail: "Set the tone with a preferred cuisine, time of day and intimate setting." },
      { title: "A gathering with family", detail: "Plan the guest list, meal and a few personal touches for the occasion." },
      { title: "A memory-led celebration", detail: "Use photographs, music or meaningful details from your time together." },
      { title: "A short escape", detail: "Consider a getaway if you would rather celebrate over more than one day." },
    ],
    related: [
      { domain: "occasion", slug: "proposals", label: "Proposals" },
      { domain: "experience", slug: "candlelight-dinner", label: "Candlelight Dinner" },
      { domain: "trip", slug: "weekend-getaways", label: "Weekend Getaways" },
    ],
  },
  {
    domain: "occasion",
    slug: "surprises",
    title: "Surprises",
    description: "Find thoughtful ways to plan a surprise celebration or gift reveal.",
    introduction:
      "A successful surprise comes down to the person being celebrated, the reveal and a plan that keeps the moment comfortable and personal.",
    image: "/images/occasions/surprises-1.jpg",
    imageAlt: "A woman smiling as her partner reveals a wrapped gift",
    serviceSuggestions: ["Private setting or venue", "Discreet decoration", "Cake or a small menu", "Photography, if wanted"],
    ideas: [
      { title: "Surprise birthday arrangements", detail: "Coordinate the guest list, arrival timing and birthday reveal." },
      { title: "Romantic surprises", detail: "Plan a personal moment around a shared memory or favourite activity." },
      { title: "Room decoration surprises", detail: "Think about a simple room transformation, flowers or a celebratory display." },
      { title: "Gift reveals and surprise parties", detail: "Choose whether the main moment is a gift, a gathering or both." },
    ],
    related: [
      { domain: "occasion", slug: "birthdays", label: "Birthdays" },
      { domain: "occasion", slug: "proposals", label: "Proposals" },
      { domain: "experience", slug: "candlelight-dinner", label: "Candlelight Dinner" },
    ],
  },
  {
    domain: "occasion",
    slug: "proposals",
    title: "Proposals",
    description: "Plan a proposal around your partner, your story and the moment you want to create.",
    introduction:
      "Decide whether the proposal should be private or shared, then build the setting, timing and personal details around that choice.",
    image: "/images/occasions/proposals-1.jpg",
    imageAlt: "One person kneeling to propose to their partner beside the sea",
    serviceSuggestions: ["Private dining or a meaningful setting", "Flowers and subtle styling", "Discreet photography", "A celebratory meal"],
    ideas: [
      { title: "Choose the moment", detail: "Consider the location, timing and whether you want friends or family nearby." },
      { title: "Personal details", detail: "Bring in a favourite song, meaningful place or a detail from your relationship." },
      { title: "A celebratory follow-up", detail: "Decide how you would like to celebrate together after the proposal." },
      { title: "Photography", detail: "If wanted, plan discreet coverage and a comfortable reveal for the photographer." },
    ],
    related: [
      { domain: "occasion", slug: "engagements", label: "Engagements" },
      { domain: "experience", slug: "candlelight-dinner", label: "Candlelight Dinner" },
      { domain: "experience", slug: "couple-spa", label: "Couple Experiences" },
    ],
  },
  {
    domain: "occasion",
    slug: "baby-showers",
    title: "Baby Showers",
    description: "Create a welcoming baby shower for parents-to-be and the people around them.",
    introduction:
      "Keep the gathering comfortable for the parents-to-be, with a guest list, schedule and setting that leave room to enjoy the day.",
    image: "/images/occasions/baby-showers-1.jpg",
    imageAlt: "Parents-to-be at a baby shower with pastel baby-themed decorations",
    serviceSuggestions: ["Comfortable gathering space", "Baby-themed styling", "Catering and refreshments", "Cake or dessert table", "Photography"],
    ideas: [
      { title: "Baby-themed styling", detail: "Choose a gentle colour palette and decorations that suit the family." },
      { title: "Food and refreshments", detail: "Plan an easy-to-enjoy menu and consider any dietary requirements." },
      { title: "Games and keepsakes", detail: "Add optional activities and a simple way to collect messages for the baby." },
      { title: "A comfortable schedule", detail: "Build in breaks and keep the event length suitable for the parents-to-be." },
    ],
    related: [
      { domain: "occasion", slug: "birthdays", label: "Birthdays" },
      { domain: "occasion", slug: "housewarming", label: "Housewarming" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
    ],
  },
  {
    domain: "occasion",
    slug: "housewarming",
    title: "Housewarming",
    description: "Celebrate a new home with a relaxed gathering that feels like the people who live there.",
    introduction:
      "Think about the space, guest flow and the kind of gathering that works best while you are settling in.",
    image: "/images/occasions/housewarming-1.jpg",
    imageAlt: "People celebrating together in a newly furnished home",
    serviceSuggestions: ["Food and catering", "Flowers and table details", "Dessert or celebration cake", "Nearby dining for an off-site gathering"],
    ideas: [
      { title: "A comfortable guest flow", detail: "Plan where guests can gather, eat and move through the home." },
      { title: "Food for sharing", detail: "Choose a menu that suits the space and the style of gathering." },
      { title: "Personal touches", detail: "Use flowers, table details or a small welcome moment to make the home feel festive." },
      { title: "A casual outing", detail: "If the home is still being prepared, consider meeting nearby instead." },
    ],
    related: [
      { domain: "occasion", slug: "birthdays", label: "Birthdays" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
      { domain: "trip", slug: "weekend-getaways", label: "Weekend Getaways" },
    ],
  },
  {
    domain: "occasion",
    slug: "graduation",
    title: "Graduation",
    description: "Celebrate a graduation and the work behind it with friends, family or classmates.",
    introduction:
      "Choose a format that fits the graduate, from a small meal to a larger gathering after the ceremony.",
    image: "/images/occasions/graduation-1.jpg",
    imageAlt: "Graduates in caps and gowns celebrating their graduation",
    serviceSuggestions: ["Gathering venue", "Catering", "Music or group activities", "Photography", "Graduation cake"],
    ideas: [
      { title: "After-ceremony gathering", detail: "Set a time and place that works around the graduation schedule." },
      { title: "A personal theme", detail: "Use colours, photos or details that reflect the graduate's next chapter." },
      { title: "Food and cake", detail: "Plan a menu and cake suited to the guest list and time of day." },
      { title: "Classmate celebration", detail: "Coordinate a shared gathering if friends or classmates are celebrating together." },
    ],
    related: [
      { domain: "occasion", slug: "birthdays", label: "Birthdays" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
      { domain: "experience", slug: "live-music", label: "Live Music & Entertainment" },
    ],
  },
  {
    domain: "occasion",
    slug: "corporate-events",
    title: "Corporate Events",
    description: "Plan a professional gathering with clear goals for the team, guests and event format.",
    introduction:
      "Start with the purpose of the event, then align the venue, schedule and hospitality with the audience and expected attendance.",
    image: "/images/occasions/corporate-events-1.jpg",
    imageAlt: "Attendees at a professional corporate conference",
    serviceSuggestions: ["Conference or meeting venue", "Catering and refreshments", "Event planning and logistics", "Audio-visual support", "Event photography"],
    ideas: [
      { title: "Conferences and workshops", detail: "Map sessions, breaks, presentation needs and attendee movement." },
      { title: "Networking and launches", detail: "Make time for conversation, demonstrations and a clear event flow." },
      { title: "Team outings and offsites", detail: "Choose activities and a setting that suit the group and work objectives." },
      { title: "Corporate celebrations", detail: "Plan a professional but welcoming format for teams and guests." },
    ],
    related: [
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
      { domain: "experience", slug: "live-music", label: "Live Music & Entertainment" },
      { domain: "trip", slug: "weekend-getaways", label: "Weekend Getaways" },
    ],
  },
  {
    domain: "occasion",
    slug: "festivals",
    title: "Festivals",
    description: "Bring people together for a festival celebration rooted in its culture and traditions.",
    introduction:
      "Make space for the meaning of the festival, the people attending and the practical details that help everyone take part.",
    image: "/images/occasions/festivals-1.jpg",
    imageAlt: "People celebrating a cultural festival beneath colourful decorations and lights",
    serviceSuggestions: ["Community gathering venue", "Cultural decoration and lighting", "Food and refreshments", "Music and performances", "Event coordination"],
    ideas: [
      { title: "Cultural details", detail: "Reflect the festival's traditions respectfully in the programme and setting." },
      { title: "Decorations and lighting", detail: "Choose materials and lighting suited to the venue and time of day." },
      { title: "Food and community", detail: "Consider shared dishes, access needs and ways for people to participate." },
      { title: "Music and activities", detail: "Plan performances or activities appropriate to the occasion and audience." },
    ],
    related: [
      { domain: "occasion", slug: "birthdays", label: "Birthdays" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
      { domain: "experience", slug: "live-music", label: "Live Music & Entertainment" },
    ],
  },
  {
    domain: "occasion",
    slug: "college-fests",
    title: "College Fests",
    description: "Plan a college fest with campus-friendly stages, activities and student celebrations.",
    introduction:
      "Start with the audience, campus facilities and event scale, then shape the stage programme, food, activities and safety arrangements.",
    image: "/images/occasions/college-fests-1.jpg",
    imageAlt: "Students enjoying a college fest stage event",
    serviceSuggestions: ["Campus or outdoor venue", "Live performances", "Food stalls", "Student activities", "Event photography"],
    ideas: [
      { title: "Stage and performances", detail: "Plan live acts, cultural showcases and a schedule that suits the campus audience." },
      { title: "Student activities", detail: "Choose games, competitions or creative zones that encourage participation." },
      { title: "Food and gathering spaces", detail: "Create comfortable areas for refreshments, student meetups and crowd movement." },
      { title: "Safety and permissions", detail: "Check campus approvals, crowd limits, sound rules and on-ground support." },
    ],
    related: [
      { domain: "occasion", slug: "graduation", label: "Graduation" },
      { domain: "experience", slug: "live-music", label: "Live Music & Entertainment" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
    ],
  },
];

export const experiencePages: DiscoveryPageData[] = [
  {
    domain: "experience",
    slug: "candlelight-dinner",
    title: "Candlelight Dinner",
    description: "Explore ideas for a quiet dinner in a warm, candlelit setting.",
    introduction:
      "Consider the occasion, preferred cuisine and atmosphere first. The current preview does not show venue bookings or real-time table availability.",
    image: "/images/experiences/candlelight-dinner-1.jpg",
    imageAlt: "A romantic dining table illuminated by candles",
    serviceSuggestions: ["Intimate dining venue", "Menu and dietary planning", "Candlelit table styling"],
    ideas: [
      { title: "Set the mood", detail: "Think about candlelight, table styling and the level of privacy you prefer." },
      { title: "Choose the menu", detail: "Consider cuisine, dietary needs and the pace of the meal." },
      { title: "Add a personal touch", detail: "A favourite dessert, song or small note can make the evening feel personal." },
    ],
    related: [
      { domain: "occasion", slug: "anniversaries", label: "Anniversaries" },
      { domain: "occasion", slug: "proposals", label: "Proposals" },
      { domain: "experience", slug: "rooftop-dining", label: "Rooftop Dining" },
    ],
  },
  {
    domain: "experience",
    slug: "rooftop-dining",
    title: "Rooftop Dining",
    description: "Find inspiration for an open-air meal with a view of the city.",
    introduction:
      "A rooftop meal depends on the view, weather and time of day as much as the menu. Use these ideas to decide what kind of outing suits you.",
    image: "/images/experiences/rooftop-dining-1.jpg",
    imageAlt: "A rooftop restaurant terrace overlooking the city skyline",
    serviceSuggestions: ["Rooftop dining venue", "Food and drinks", "Outdoor or covered seating"],
    ideas: [
      { title: "Choose a time", detail: "Consider daylight, sunset and evening views for the atmosphere you want." },
      { title: "Plan for the weather", detail: "Check whether the space has covered seating and an indoor alternative." },
      { title: "Consider the group", detail: "Think about seating, accessibility and the occasion before choosing a setting." },
    ],
    related: [
      { domain: "experience", slug: "candlelight-dinner", label: "Candlelight Dinner" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
      { domain: "trip", slug: "weekend-getaways", label: "Weekend Getaways" },
    ],
  },
  {
    domain: "experience",
    slug: "couple-spa",
    title: "Couple Experiences",
    description: "Explore shared activities for couples, from a relaxing spa visit to a thoughtful date.",
    introduction:
      "The taxonomy includes Couple Spa as a couple-focused experience. This page presents broader couple activity ideas without implying specific providers or availability.",
    image: "/images/experiences/couple-spa-1.jpg",
    imageAlt: "A couple enjoying an outdoor activity together",
    serviceSuggestions: ["Wellness or spa activity", "Creative class for two", "Private dining or a date setting"],
    ideas: [
      { title: "Relax and reset", detail: "Consider a spa or wellness activity that suits both of you." },
      { title: "Try something together", detail: "Choose a class, outdoor activity or creative session you can share." },
      { title: "Plan a date", detail: "Pair a meal with a walk, performance or another activity you both enjoy." },
    ],
    related: [
      { domain: "experience", slug: "candlelight-dinner", label: "Candlelight Dinner" },
      { domain: "occasion", slug: "proposals", label: "Proposals" },
      { domain: "trip", slug: "weekend-getaways", label: "Weekend Getaways" },
    ],
  },
  {
    domain: "experience",
    slug: "friends-and-outings",
    title: "Friends & Outings",
    description: "Make a plan for a good day out with your favourite people.",
    introduction:
      "Friends & Outings is an experience category in MOMENTA's discovery taxonomy. Pick an activity that works for the group's size, energy and schedule.",
    image: "/images/experiences/friends-and-outings-1.jpg",
    imageAlt: "Friends enjoying an outdoor activity together",
    serviceSuggestions: ["Brunch or café gathering", "Group activity host", "Workshop or class for friends"],
    ideas: [
      { title: "Brunch and cafés", detail: "Plan an easy catch-up around food and a place where the group can linger." },
      { title: "Games and challenges", detail: "Consider bowling, go-karting or an escape room for a more active outing." },
      { title: "Outdoor adventures", detail: "Choose a group walk or adventure activity suited to everyone's comfort level." },
      { title: "Group workshops", detail: "Try a shared creative session, class or hands-on activity." },
    ],
    related: [
      { domain: "experience", slug: "adventure-activities", label: "Adventure Activities" },
      { domain: "occasion", slug: "birthdays", label: "Birthdays" },
      { domain: "experience", slug: "live-music", label: "Live Music & Entertainment" },
    ],
  },
  {
    domain: "experience",
    slug: "adventure-activities",
    title: "Adventure Activities",
    description: "Explore outdoor and active experiences for individuals, couples or groups.",
    introduction:
      "Choose an activity based on the group's experience, fitness and comfort level, and check safety and participation requirements with a provider before booking.",
    image: "/images/experiences/adventure-activities-1.jpg",
    imageAlt: "People hiking together on a mountain trail",
    serviceSuggestions: ["Guided outdoor activity", "Qualified activity operator", "Safety equipment and briefing"],
    ideas: [
      { title: "Outdoor trails", detail: "Consider a guided hike or nature walk that matches the group's ability." },
      { title: "Water and land activities", detail: "Explore activity types that suit the location, season and participants." },
      { title: "Plan for the group", detail: "Check equipment, age limits, accessibility and safety guidance before taking part." },
    ],
    related: [
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
      { domain: "trip", slug: "weekend-getaways", label: "Weekend Getaways" },
      { domain: "occasion", slug: "graduation", label: "Graduation" },
    ],
  },
  {
    domain: "experience",
    slug: "live-music",
    title: "Live Music & Entertainment",
    description: "Explore ideas for live music and entertainment at a gathering or night out.",
    introduction:
      "Think about the audience, venue and event format before choosing a performance style. No actual event listings or ticket availability are shown here.",
    image: "/images/experiences/live-music-1.jpg",
    imageAlt: "A live musician performing for an audience",
    serviceSuggestions: ["Live performer or band", "Sound and audio-visual setup", "Performance venue"],
    ideas: [
      { title: "Live music", detail: "Consider acoustic sets, bands or other performance styles suited to the space." },
      { title: "Audience participation", detail: "Karaoke and interactive entertainment can work well for some groups." },
      { title: "Comedy and performances", detail: "Choose a format that fits the audience, schedule and venue." },
      { title: "Sound and access", detail: "Check sound requirements, performance timings and venue accessibility." },
    ],
    related: [
      { domain: "occasion", slug: "festivals", label: "Festivals" },
      { domain: "occasion", slug: "corporate-events", label: "Corporate Events" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
    ],
  },
  {
    domain: "experience",
    slug: "couple-dates",
    title: "Couple Dates",
    description: "Discover relaxed date ideas for meals, shared activities and time together.",
    introduction:
      "Choose a date format around the mood, time and interests you share, from a café outing to a small evening experience.",
    image: "/images/experiences/couple-dates-1.jpg",
    imageAlt: "A couple enjoying a date together",
    serviceSuggestions: ["Café or dining experience", "Creative date activity", "Couple photography", "Small celebration setup"],
    ideas: [
      { title: "Cafés and meals", detail: "Pair a favourite cuisine with a setting that gives you time to talk." },
      { title: "Creative time together", detail: "Try a shared class, art activity or relaxed workshop." },
      { title: "A simple celebration", detail: "Add a personal detail for an anniversary, proposal or special evening." },
    ],
    related: [
      { domain: "experience", slug: "candlelight-dinner", label: "Candlelight Dinner" },
      { domain: "occasion", slug: "anniversaries", label: "Anniversaries" },
      { domain: "occasion", slug: "proposals", label: "Proposals" },
    ],
  },
];

export const tripPages: DiscoveryPageData[] = [
  {
    domain: "trip",
    slug: "weekend-getaways",
    title: "Weekend Getaways",
    description: "Start shaping a short escape around your destination, travel window and pace.",
    introduction:
      "Weekend Getaways belongs to MOMENTA's dedicated Trips & Adventures domain. Compare destinations and trip details only when real offers and enquiry flows are connected.",
    image: "/images/trips/weekend-getaways-1.jpg",
    imageAlt: "A scenic mountain retreat surrounded by trees",
    ideas: [
      { title: "Choose a destination", detail: "Start with the kind of setting you want, such as a hill retreat, coast or nearby nature." },
      { title: "Set your travel window", detail: "Consider departure times, trip length and flexibility around the weekend." },
      { title: "Plan for your group", detail: "Think about traveller count, accessibility, interests and preferred pace." },
      { title: "Check trip details", detail: "Before booking, confirm inclusions, transport, cancellation terms and what is not included." },
    ],
    related: [
      { domain: "experience", slug: "adventure-activities", label: "Adventure Activities" },
      { domain: "experience", slug: "couple-spa", label: "Couple Experiences" },
      { domain: "experience", slug: "friends-and-outings", label: "Friends & Outings" },
    ],
  },
];

export const homepageOccasionCards: {
  domain: DiscoveryDomain;
  slug: string;
  id: string;
}[] = [
  { domain: "occasion", slug: "weddings", id: "occasion-weddings" },
  { domain: "occasion", slug: "engagements", id: "occasion-engagements" },
  { domain: "occasion", slug: "birthdays", id: "occasion-birthdays" },
  { domain: "occasion", slug: "anniversaries", id: "occasion-anniversaries" },
  { domain: "occasion", slug: "surprises", id: "occasion-surprises" },
  { domain: "occasion", slug: "proposals", id: "occasion-proposals" },
  { domain: "occasion", slug: "baby-showers", id: "occasion-baby-showers" },
  { domain: "occasion", slug: "housewarming", id: "occasion-housewarming" },
  { domain: "occasion", slug: "graduation", id: "occasion-graduation" },
  { domain: "occasion", slug: "corporate-events", id: "occasion-corporate-events" },
  { domain: "occasion", slug: "festivals", id: "occasion-festivals" },
  { domain: "occasion", slug: "college-fests", id: "occasion-college-fests" },
];

export const homepageExperienceCards: {
  domain: DiscoveryDomain;
  slug: string;
  id: string;
}[] = [
  { domain: "experience", slug: "candlelight-dinner", id: "experience-candlelight-dinner" },
  { domain: "experience", slug: "rooftop-dining", id: "experience-rooftop-dining" },
  { domain: "experience", slug: "couple-spa", id: "experience-couple-experiences" },
  { domain: "experience", slug: "friends-and-outings", id: "experience-friends-and-outings" },
  { domain: "experience", slug: "adventure-activities", id: "experience-adventure-activities" },
  { domain: "experience", slug: "live-music", id: "experience-live-music" },
  { domain: "experience", slug: "couple-dates", id: "experience-couple-dates" },
];

export const homepageTripCards: {
  domain: DiscoveryDomain;
  slug: string;
  id: string;
}[] = [
  { domain: "trip", slug: "weekend-getaways", id: "trip-weekend-getaways" },
];

export function getDiscoveryPage(
  domain: DiscoveryDomain,
  slug: string,
): DiscoveryPageData | undefined {
  const pages =
    domain === "occasion"
      ? occasionPages
      : domain === "experience"
        ? experiencePages
        : tripPages;

  return pages.find((page) => page.slug === slug);
}

export function getDiscoveryPath(
  domain: DiscoveryDomain,
  slug: string,
): string {
  if (domain === "trip") {
    return `/trips/${slug}`;
  }

  return `/${domain === "occasion" ? "occasions" : "experiences"}/${slug}`;
}

export function getDiscoveryIndexPath(domain: DiscoveryDomain): string {
  if (domain === "trip") {
    return "/trips";
  }

  return domain === "occasion" ? "/occasions" : "/experiences";
}
