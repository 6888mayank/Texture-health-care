# Project memory

## Product intent & audience

- MTDP (Maa Tapti Dairy Products) — single-page corporate website for a dairy manufacturer/trader based in Mulati, Madhya Pradesh, India.
- Primary audience: B2B buyers — wholesalers, hotels/restaurants, retailers/distributors, food businesses, institutions. Site deliberately avoids a "local milk delivery" feel.
- Core conversion goals: partnership enquiries (contact form, WhatsApp, click-to-call/email) and "Become a Business Partner" CTAs.
- Product categories (intentionally spec-free/editable): Fresh Milk, Pure Ghee, Butter, Paneer, Curd/Dahi, Other Dairy Products. No invented certifications or availability claims.

## Brand personality & voice

- Premium, trustworthy, corporate-fresh; inspired by international dairy brands and modern FMCG corporate sites.
- Tagline: "From Our Farmers to Your Family."
- Voice emphasizes farmer relationships, quality, reliability, and long-term partnerships.

## Visual design & UX direction

- Palette: white, dairy blue, natural green; soft cream/light beige secondary.
- Typography: Poppins/Inter/Manrope class modern sans (as inferred project styling).
- Cinematic full-screen hero with parallax pasture imagery, animated milk-wave/liquid accents; brand-branded loading animation.
- Motion: scroll-triggered reveals, floating elements, 3D-tilt product cards, subtle background animation — kept professional, not excessive.
- Sticky transparent navbar → solid white on scroll, with persistent "Become a Partner" CTA.
- B2B Solutions section styled as the boldest (deep-blue showcase); partnership banner = full-width farm photo with blue overlay.
- Mobile-first responsive, accessible contrast, smooth scrolling, SEO-friendly structure.
- Uses real dairy photography; Ghee/Butter imagery was noted as replaceable when better shots are available.

## Decisions, constraints & rationale

- Vite + React stack; animation library installed for the motion requirements; Lucide icons per `.bolt/prompt` conventions (`@/` alias, no extra UI packages unless needed).
- Supabase used to persist enquiry form submissions so leads aren't lost on page close; `enquiries` table created. Confirmation shown to visitor after submit.
- End-to-end form delivery untested with a live submission — verify a test enquiry lands in the DB.
- Functional links implemented: tel:, mailto:, WhatsApp.

## Open questions & assumptions

- Confirm enquiry form → Supabase persistence works with a real submission.
- Actual product portfolio/specifications may differ from the placeholder categories; client to finalize.
- Final photography choices (especially Ghee/Butter) may need client-supplied images.