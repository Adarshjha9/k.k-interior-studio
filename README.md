# K.K Interior Studio

Build a modern, luxury, animated, mobile-first business website for "K.K interior", a full-service turnkey interior design company in Ghaziabad / Greater Noida West, Uttar Pradesh, India. Use React, Tailwind CSS, Lucide icons, and Framer Motion for smooth, lightweight UI animations (animating only transform and opacity, respecting prefers-reduced-motion).



### 1. Brand Aesthetic & Visual Theme

- Style: Clean, minimalist, editorial architectural luxury (inspired by modern Indian residential interiors).

- Colors: Warm off-white / linen background (#FAF8F5), soft sand surface cards (#F2EDE6), deep charcoal primary text (#1C1917), walnut wood accent (#6B4C35), and subtle brushed gold highlights (#C69C6D).

- Typography: Elegant serif display font (e.g., Playfair Display or Cormorant Garamond) for headings paired with clean sans-serif (e.g., Plus Jakarta Sans or Inter) for body text.

- High-quality photorealistic interior photography sourced safely from Unsplash (living rooms, modular kitchens, wooden false ceilings, bedrooms, lighting, bathrooms, doors, dining areas).



### 2. Centralized Client Contact Configuration (CRITICAL)

Create a single file `src/config/siteConfig.ts` holding all editable business details so every CTA across the site updates from one place:

- businessName: "K.K interior"

- category: "Interior Designer & Turnkey Execution"

- rating: "5.0"

- reviewCount: 2

- address: "Greater Noida W Rd, Rani Laxmibai Nagar, Yusufpur, Nai Basti Dundahera, Chipyana Khurd Urf Tigri, Ghaziabad, Uttar Pradesh 201009"

- phoneNumber: "" (configured for tel: click-to-call dialer; show editable placeholder indicator in UI tooltip/console if empty, or wire to a ready-to-replace Indian format constant)

- whatsappNumber: "" (configured for https://wa.me/ with pre-filled inquiry text)

- emailAddress: "" (configured for mailto: and contact form submission)

- instagramUrl: "" (link to official Instagram profile)

- businessHours: "Contact for timings" (easily editable once client provides hours)

- googleMapsDirectionsUrl: URL-encoded Google Maps directions link for the exact address above.

- googleReviewUrl: Editable URL for "Write a Review on Google".

Wire every Call button (`tel:`), WhatsApp button (`https://wa.me/...`), Email button (`mailto:`), Instagram icon/link, and Directions link strictly to this config file.



### 3. Page Structure & Interactive / Movable Sections



1. **Sticky Glassmorphic Navbar**

   - Brand wordmark "K.K interior" on the left.

   - Smooth-scroll links: Home, About, Services, Projects, Reviews, Contact.

   - Right side: Quick WhatsApp icon button + "Call Now" pill button (opens phone dialer directly via `tel:`). Clean animated mobile drawer menu.



2. **Animated Moving Hero Section (Video-Ready + Parallax)**

   - Full-viewport hero with subtle scroll-linked parallax (`useScroll` + `useTransform`).

   - Support an HTML5 looping hero background video slot (`<video autoPlay muted loop playsInline>`) inside `siteConfig.ts` with a seamless fallback: a smooth animated Ken Burns cross-fade slideshow of 4 luxury interior scenes (living room, modular kitchen, wooden false ceiling lounge, master bedroom) so it looks cinematic immediately without needing a video file on day one.

   - Dark gradient scrim for crisp readability.

   - Headline: "Complete Interiors. Material to Finishing."

   - Subheadline: "Turnkey residential & commercial interiors across Greater Noida West and Ghaziabad — premium materials and skilled craftsmen handled end to end by K.K interior."

   - Trust badge strip right below CTAs: "5.0 ★ Google Rated · 2 Reviews · With Material & Skilled Team"

   - Primary CTA: "Book Free Site Visit" (scrolls to Contact / WhatsApp) + Secondary CTA: "Explore Services".

   - Subtle animated scroll-down indicator.



3. **About & Turnkey Promise (With Material + Skilled Workers)**

   - Split editorial layout with fade-up & reveal animations.

   - Explain clearly that clients don't have to manage separate carpenters, electricians, painters, or vendors — K.K interior handles everything end to end: materials, hardware, skilled workers, supervision, and final finishing.

   - Clean animated highlight counters/cards: "End-to-End Execution", "Quality-Checked Materials", "12+ Core Services", "5.0★ Google Rating".



4. **Interactive Turnkey Process Timeline (4 Steps)**

   - Animated horizontal (desktop) / vertical (mobile) progression line triggered on scroll:

     1. Site Measurement & Consultation

     2. Design Concept & Material Selection

     3. Execution by Skilled Team (On-Site Work)

     4. Precision Finishing & Handover



5. **All 12 Services Offered (Animated Interactive Grid + Specialty Highlight)**

   - Display ALL 12 official services with tasteful line icons, crisp one-line descriptions, hover image-zoom / subtle card lift, and a subtle "Inquire on WhatsApp" micro-action on click/hover (pre-fills the selected service name into WhatsApp message!):

     1. Appliance selection

     2. Bathroom design

     3. Bedroom design

     4. Cabinetry and hardware design

     5. Dining room design

     6. Door design

     7. Home decor selection

     8. Interior decorating

     9. Interior painting

     10. Kitchen design

     11. Lighting design

     12. Living room design

   - Include filter tabs at the top: All (12), Rooms & Spaces, Finishes & Details, Decor & Selection.

   - Also add one featured wide callout banner highlighting **Wooden False Ceiling & Custom Turnkey Interiors** with a quick quote CTA.



6. **Interactive Before & After Drag Slider**

   - A smooth draggable comparison slider ("Drag to Reveal Transformation") letting visitors slide back and forth between an unfinished/raw room visual and a completed luxury interior space. Works smoothly on both mouse drag and mobile touch.



7. **Animated Portfolio Gallery & Instagram Strip**

   - Filterable masonry/grid gallery (All, Living Room, Kitchen, Bedroom, Ceiling & Lighting, Bathroom & Doors).

   - Clicking any photo opens a sleek Framer Motion lightbox modal with keyboard/button navigation.

   - Directly below, include a clean "Follow Our Latest Work on Instagram" banner card with a bold Instagram button linked to `siteConfig.instagramUrl`.



8. **Authentic Google Reviews Section**

   - Header displaying exact verified Google status: **5.0 ★ Rating (2 Google Reviews)** — do NOT invent additional fake reviews or change the review count.

   - Display the client's actual displayed Google review quotes in animated editorial cards:

     - "Excellent interior design service."

     - "Professional work, good quality materials and attention to every small detail."

     - "Very professional team, premium finishing and beautiful designs."

   - Subtle disclaimer tag noting "Source: Google Business Profile".

   - Action button: "Leave a Review on Google" linking to `siteConfig.googleReviewUrl`.



9. **Community, Direct Contact & Inquiry Form Section**

   - Two-column layout:

     - **Left column — Direct Quick Contact Cards:**

       - Large clickable Phone card ("Call Directly" — opens device phone dialer via `tel:`)

       - Large clickable WhatsApp card ("Chat on WhatsApp" — opens WhatsApp directly with pre-filled greeting)

       - Email card ("Email Us" — opens `mailto:`)

       - Business hours note (from `siteConfig.businessHours`)

     - **Right column — Send a Message / Request a Callback Form:**

       - Fields: Full Name, Phone Number, Select Service (dropdown containing all 12 services + Full Home Turnkey + Wooden False Ceiling), Property Type (1BHK / 2BHK / 3BHK / Villa / Office / Single Room), and Message.

       - Inline validation + two clear action buttons:

         - **"Send Message via Email"** (opens a formatted `mailto:` draft or posts to an editable form endpoint with clean confirmation toast state).

         - **"Send Details on WhatsApp"** (opens WhatsApp directly with the full formatted inquiry message).



10. **Footer with Full Address & Google Map**

    - Left: Brand summary ("K.K interior — Complete turnkey interior design with materials & skilled craftsmen"), quick links, and social/contact icons (Phone, WhatsApp, Email, Instagram).

    - Center: Full official address:

      `Greater Noida W Rd, Rani Laxmibai Nagar, Yusufpur, Nai Basti Dundahera, Chipyana Khurd Urf Tigri, Ghaziabad, Uttar Pradesh 201009`

    - Right: Responsive embedded Google Maps iframe centered on this exact Ghaziabad / Greater Noida W Rd address + prominent **"Get Directions"** button linking directly to Google Maps navigation.

    - Bottom copyright strip: `© 2026 K.K interior. All rights reserved.`



11. **Sticky Floating Actions**

    - On mobile: clean fixed bottom action bar with 3 quick buttons: **Call**, **WhatsApp**, and **Get Quote**.

    - On desktop: subtle floating WhatsApp button in the bottom-right corner with gentle pulse ring (respecting reduced motion).



### 4. SEO & Technical Readiness

- Add proper HTML `<title>`, meta description targeting "K.K interior — Turnkey Interior Designer in Greater Noida West & Ghaziabad", Open Graph tags, and valid `LocalBusiness` / `HomeAndConstructionBusiness` JSON-LD structured data containing the exact business name, address, 5.0 aggregate rating (reviewCount: 2), and list of all 12 services.

- Smooth scrolling, accessible focus states, alt text on all images, and clean modular React components.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/cf60b7c4-ed09-41f1-8ed4-8084cc852421).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
