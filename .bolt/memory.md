# Project memory

## Product intent & audience

- Personal yoga & wellness site for Vignesh, 500-hour certified instructor trained in Rishikesh, India, teaching there now; specializes in yoga, meditation, holistic wellness.
- Positioning: authentic Himalayan wisdom meets contemporary global wellness; targets international wellness audience.
- Six pages: Home, About, Practices, Experiences, Book a Session, Journal, Contact (booking flow distinguishes enquiries from confirmed reservations).
- Premium features: timezone-aware class schedule, guided breathing tool (animated circle, adjustable durations), session recommendation quiz, retreat/workshop cards, FAQ accordion, sticky mobile booking CTA, responsive nav.
- SEO: per-page metadata, structured data, sitemap, social sharing previews; lazy loading, reduced-motion support, optimized images.
- Constraints: no backend yet — no auth, database, payments, or paid APIs. Bookings/contact submit via configurable WhatsApp or email pre-filled message. Hide unavailable contact details and unfinished features gracefully; no invented testimonials, affiliations, credentials, prices, or personal history. Temporary curated royalty-free imagery.

## Brand personality & voice

- Calm, refined, editorial, understated luxury (Aman Resorts / Apple / luxury wellness register).
- Avoid spiritual clichés, hype, and generic template feel.

## Visual design & UX direction

- Palette: warm ivory `#F7F5EF`, forest green `#183C32`, sage, charcoal; subtle paper-grain texture.
- Typography: Cormorant Garamond (display) + Manrope (body).
- Layout: cinematic full-height heroes, asymmetric image/text compositions, generous whitespace.
- Motion: elegant scroll reveals, refined transitions, subtle microinteractions — restrained, no unnecessary animation; respect `prefers-reduced-motion`.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + lucide-react; a router package added as the only extra dependency.
- Single centralized editable content file drives offerings, schedule, journal articles, FAQs, contact details, and booking channel (WhatsApp/email).
- Reusable section components for consistency; `@/` path alias for imports.
- Static deployment targeting Vercel/Netlify.
- Booking submission composes a pre-filled WhatsApp/email message labeled as enquiry, not reservation.
- Imagery placeholders should degrade gracefully if assets are missing.

## Open questions & assumptions

- Actual contact details, WhatsApp number/email, social links, and schedule times not yet provided — hidden until supplied.
- Imagery is temporary; final photography pending.
- Backend (e.g., database, confirmed reservations, payments) intentionally deferred; may be revisited later.