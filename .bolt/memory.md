# Project memory

## Product intent & audience

- BioQR: digital resume / contact-sharing profile platform (Vite + React), evolving toward a resume.io-style product where users pick, preview, and buy resume themes.
- Users build modular biodata profiles and share public links (QR implied by name).
- Audience: individuals wanting a shareable digital identity with privacy controls.
- Full product site: marketing homepage, How to Use, Connect with People, Share QR docs, Integrations, Jobs, Pricing, About Us, and a public Themes gallery — 5–6+ sections per page.
- Resume PDF download is a core feature, available from public profile pages and shared-link viewer.
- Public `/p/...` profile pages must render as a full resume (education, work experience, about, website/location, contacts, social links, selected template), not contact-only.

## Brand personality & voice

- Professional, modern, production-grade polish; not template-like.
- Cohesive product via shared site header (mobile menu) and footer.
- Concise UI copy; errors surfaced clearly to users.

## Visual design & UX direction

- Lime-and-black palette for site; Classic template: two-column dark sidebar, circular photo/initials, yellow accent line, uppercase headings, timeline entries.
- Theme lineup (11 total): 5 free (Classic, Modern, Minimal, Bold — black/lime blocks, Air — soft centered teal cards) and 6 paid with distinct designs: Executive ($0.80, gold-on-navy), Elegant ($0.80, magazine serif), Corporate ($0.70, navy business), Creative ($0.60, colorful artist sidebar), Tech ($0.60, dark coder console), Timeline ($0.50, rose career timeline).
- Public Themes gallery page (`/themes`, linked in header) shows all themes with live previews, free/premium badges, and prices — resume.io style.
- Dashboard sections (registry pattern): Basic Info (completion %, square avatar), Social Links (URL hints, reordering), Education, Work Experience (cap 20), Resume PDF tab; template picker shows prices, paid themes show "Unlock for $0.XX".
- Marketing pages: hero, feature grids, CTAs, step-by-step guides, plan comparison tables, team/values sections.
- Responsive, accessible patterns; production-quality visuals throughout.

## Decisions, constraints & rationale

- Supabase backend with RLS/ownership policies; env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) now set in `.env` — app connects to the project's database.
- Public-profile RPC callable without login (accepted warning); returns visible resume sections respecting owner visibility settings — hidden/empty sections omitted.
- Migrations applied via the database migration tool only; no local SQL directory written.
- Avatar upload size/type limits enforced server-side.
- Auth provider separated from exported hook (Fast Refresh fix); password-reset errors surfaced to user.
- Shared model type layer; modular registry pattern for dashboard sections.
- Themes seeded in database via template registry; old Executive/Creative were Modern copies — replaced with real distinct designs.
- PDF generated in-browser via a code-split library (loads on download only); Classic export matches live template, multi-page flow, footer shows actual page number.
- Paid-theme checkout not wired: pending user connecting Stripe (one-time purchase model, $0.50–$0.80 per theme); dashboard currently shows unlock pricing without a payment path.
- Verify Lucide icon names exist (nonexistent `CheckClock` caused a dashboard crash).
- TS checks, lint (4 harmless dev-mode warnings), and production build pass cleanly.

## Open questions & assumptions

- Stripe checkout flow awaits the user's Stripe secret key; until then paid themes can't be purchased.
- Whether paid themes are one-time purchases vs. subscription features not confirmed beyond "per theme" pricing.
- Remaining free themes (beyond Classic) may need resume.io-style polish/multi-page PDF support parity — not confirmed.
- QR code generation/sharing mechanism not confirmed beyond naming and a "Share QR" docs page.
- Exact avatar size/type limits not specified.
- Field-level (vs section-level) visibility scope partially confirmed: education/work visibility respected on public pages.
- Pricing page billing backend still unconfirmed for plans (only per-theme prices are real).