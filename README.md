# MOMENTA

**Make Your Moments Unforgettable.**

MOMENTA is a Bengaluru-first celebration and experience discovery marketplace. It is being developed to help people explore ideas, discover relevant services and plan meaningful occasions—from birthdays and engagements to couple experiences, photography, trips and more.

> **Project status:** Public development/demo project. Listings and prices shown on the website are illustrative. MOMENTA is not currently presented as a live booking marketplace; real vendor fulfilment, confirmed bookings, payments and customer transactions are not claimed.

**Live preview:** https://eventora-iota-jade.vercel.app/

---

## Product overview

MOMENTA is designed around three connected areas:

- **Occasions:** Browse celebration categories such as weddings, engagements, birthdays, college fests and other events.
- **Experiences:** Explore ideas such as couple dates, friends' outings and other activities.
- **Services:** Discover structured photography, videography, travel and adventure-related categories.

The product is being built as a marketplace experience rather than a blog or event magazine. Category pages lead to relevant listings and package-style detail pages.

## Current product work

- Bengaluru-first discovery experience with a structured marketplace taxonomy.
- 11 discovery hubs and 89 subcategories.
- Category, collection and listing-detail experiences.
- Illustrative listing details, package examples, location information and demo notices.
- Email/password authentication and account-related flows.
- Vendor application entry point.
- Responsive layouts and optimized image delivery.
- Sitemap and robots configuration for search-engine discovery.

Features such as instant booking, payment processing and confirmed vendor fulfilment are not currently represented as operational capabilities.

## Technology

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **UI:** React and Tailwind CSS
- **Backend services:** Supabase
- **Deployment:** Vercel
- **Version control:** Git and GitHub

## Repository structure

The application lives in the `eventora-app/` directory.

```text
EVENTORA/
└── eventora-app/
    ├── src/
    │   ├── app/
    │   ├── components/
    │   └── data/
    ├── public/
    └── package.json
```

The GitHub repository and internal project directory retain the original **EVENTORA** name while the product's current public brand is **MOMENTA**.

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/anjeetyadav/EVENTORA.git
   cd EVENTORA/eventora-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure the required Supabase environment values in a local `.env.local` file. Use your own project credentials; never commit secrets.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000.

## Development checks

Run the available project checks from the `eventora-app/` directory:

```bash
npm run lint
npm run build
```

## Notes

- This repository documents an independently developed product project.
- Sample listings, package descriptions and prices are demonstrative, not proof of real vendor partnerships or completed transactions.
- Do not commit `.env.local`, service-role keys, access tokens or other credentials.
- Database migrations should be reviewed and applied deliberately; running the application does not mean every migration has been deployed to production.

## Links

- **Live preview:** https://eventora-iota-jade.vercel.app/
- **GitHub:** https://github.com/anjeetyadav/EVENTORA
