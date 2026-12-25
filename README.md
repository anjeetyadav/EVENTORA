# MOMENTA
### Make Your Moments Unforgettable.

MOMENTA is a Bengaluru-first celebration and experience discovery marketplace designed to help people discover ideas, explore service packages, and plan memorable occasions.

The platform brings celebrations, experiences, and event-related services together in one place through a structured discovery experience.

**Project Status:** Under Development · Demo Listings · Not Open for Live Bookings

**Live Preview:** https://eventora-iota-jade.vercel.app/

---

## Overview

Planning a celebration often involves searching across multiple platforms to find venues, photographers, decorators, entertainment, and experiences.

MOMENTA aims to simplify this discovery process by organizing celebration ideas and related services into a single marketplace experience.

The platform is being developed with a focus on:

- Structured marketplace discovery.
- Occasion-based and experience-based navigation.
- Detailed service and package exploration.
- Responsive user experience.
- A foundation for future vendor and customer workflows.

The initial focus is Bengaluru, with the architecture intended to support expansion into other cities.

---

## Product Areas

MOMENTA organizes discovery into three main areas:

### 1. Occasions

Explore services and ideas based on the event being celebrated.

Examples include:
- Weddings
- Engagements
- Birthdays
- Baby Showers
- College Fests
- Corporate Events
- Other Celebrations

### 2. Experiences

Discover activities and experiences based on what people want to do.

Examples include:
- Couple Dates
- Romantic Experiences
- Friends & Outings
- Trips & Adventures
- Honeymoon Experiences
- Music & Entertainment

### 3. Services

Explore specialist services that help bring an event or experience together.

Examples include:
- Photography & Videography
- Event Decoration
- Venues
- Catering
- Entertainment
- Planning-related services

---

## Key Features

### Marketplace Discovery
- Structured discovery across 11 marketplace hubs.
- Organized taxonomy covering 89 subcategories.
- Dedicated occasion and experience discovery pages.
- Category-based navigation.

### Listing Exploration
- Dedicated listing and package detail pages.
- Image galleries and service information.
- Illustrative package descriptions and starting prices.
- Location and feature information.

### Responsive Experience
- Mobile-friendly and desktop layouts.
- Optimized image delivery.
- Responsive image sizing and loading strategies.
- Consistent navigation across marketplace pages.

### Authentication
- Supabase-based authentication infrastructure.
- Email and password authentication.
- Account-related application routes.

### Vendor Onboarding Foundation
- Vendor application entry point.
- Initial foundation for future service-provider workflows.

### SEO Infrastructure
- Sitemap generation.
- Robots configuration.
- Google Search Console ownership verification.
- Public discovery-page indexing infrastructure.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend Services | Supabase |
| Database | PostgreSQL through Supabase |
| Authentication | Supabase Auth |
| Deployment | Vercel |
| Version Control | Git & GitHub |

---

## Architecture Overview

MOMENTA follows a modern web application architecture.

```text
                    MOMENTA
                       |
                       |
                Next.js Application
                       |
          -----------------------------
          |             |             |
       Pages &       Components    Marketplace
       Routes        & UI           Data
          |             |             |
          -----------------------------
                       |
                Supabase Services
                       |
              ------------------
              |                |
         Authentication    PostgreSQL
                       |
                    Vercel
                  Deployment
```

The application uses Next.js App Router for routing and page composition, TypeScript for application development, and Supabase for backend services.

---

## Project Structure

The main application is located inside `eventora-app/`.

```text
EVENTORA/
│
├── eventora-app/
│   ├── public/
│   │   └── images/
│   │
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── data/
│   │   └── ...
│   │
│   ├── supabase/
│   │   ├── migrations/
│   │   └── tests/
│   │
│   ├── package.json
│   ├── next.config.ts
│   └── ...
│
└── README.md
```

---

## Run Locally

### Prerequisites

- Node.js
- npm
- Git
- Supabase project credentials for features that require backend connectivity

### 1. Clone the Repository

```bash
git clone https://github.com/anjeetyadav/EVENTORA.git
```

### 2. Navigate to the Application

```bash
cd EVENTORA/eventora-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file inside `eventora-app/`.

Add the required Supabase environment variables using your own project credentials.

Never commit `.env.local` or expose private API keys.

### 5. Start the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Build & Validation

Run the following commands from the `eventora-app/` directory.

**Lint:**

```bash
npm run lint
```

**Production Build:**

```bash
npm run build
```

---

## Current Development Status

MOMENTA is currently under development.

| Area | Status |
|---|---|
| Brand and website experience | Implemented |
| Occasion discovery | Implemented |
| Experience discovery | Implemented |
| Category and listing pages | Implemented |
| Listing detail pages | Implemented |
| Responsive layouts | Implemented |
| Image optimization | Implemented |
| Authentication infrastructure | Implemented |
| Vendor application entry point | Available |
| Live vendor marketplace | Not yet operational |
| Live bookings and payments | Not implemented |

**Important:** Listings, package descriptions, and prices currently serve as illustrative demo content. They do not represent confirmed vendor partnerships, real availability, completed bookings, customer transactions, or revenue.

---

## Future Scope

The following capabilities are part of the product roadmap:

- Vendor registration and verified service-provider profiles.
- Customer enquiries and quotation workflows.
- Booking management.
- Integrated payment processing.
- Event Builder for combining services and estimating budgets.
- AI-assisted celebration planning.
- Expansion into additional cities.

These are planned capabilities and should not be considered live features.

---

## Performance & Optimization

Performance and usability are important parts of the development process.

Recent optimization work includes:

- Responsive image delivery.
- Optimized image renditions for selected marketplace sections.
- Lazy loading for non-hero images.
- Prioritized loading for important hero imagery.
- Improved mobile image transfer sizes.

Selected image assets were reduced by approximately 64%, while selected mobile WebP transfers were reduced by approximately 52%.

These figures apply to the specific optimized assets measured during development, not the entire website.

---

## Links

- **Live Website:** https://eventora-iota-jade.vercel.app/
- **GitHub Repository:** https://github.com/anjeetyadav/EVENTORA
- **Instagram:** https://www.instagram.com/our_eventora/

---

## About the Project

MOMENTA is an independent product-development project focused on building a structured celebration and experience discovery marketplace.

The project involves product planning, marketplace taxonomy design, frontend development, backend integration, responsive design, performance optimization, and deployment.

The goal is to develop a scalable foundation that can eventually connect customers with relevant event and experience service providers.

---

### Built with curiosity, developed with purpose.
**MOMENTA — Make Your Moments Unforgettable.**
