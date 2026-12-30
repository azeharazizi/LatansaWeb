# DESIGN.md — PG-TK & Daycare Latansa Islamic School

Visual direction companion for `antislop`. Every UI edit on this project must pair `antislop` quality rules with this brand direction.

- **Design Read**: Official Islamic preschool & daycare school website for parents in Kemang Pratama, Bekasi, in a warm botanical children's editorial visual language.
- **Dial**: `ENERGY 2 / RHYTHM 3 / MOTION 2` (Balanced energy, asymmetric varied section rhythm, scroll-reveal & hover transitions without endless loops).

## 1. Brand Aesthetic
- **Tone**: Warm, joyful, trustworthy modern Islamic preschool — playful botanical editorial, never corporate SaaS and never childish cartoon clip-art.
- **Authenticity**: Always use real Latansa children, campus, and activity photographs from `public/images/`. Never fabricate school claims, credentials, testimonials, or stock-photo replacements.

## 2. Color Palette
- **Forest Green** `#075B3D` — Primary brand color, headings, primary CTAs, dark showcase bands.
- **Deep Green** `#06452F` — Footer, dark headings, high-contrast surfaces.
- **Sage Green** `#B8D8A0` — Borders, soft botanical accents, secondary surfaces.
- **Soft Lime** `#DDF0B2` — Subtle badges, highlights, trust bar fills.
- **Warm Cream** `#FFFDF3` — Primary page background canvas.
- **Sunshine Yellow** `#F9C846` — Joyful highlights, primary brochure/fee accents.
- **Muted Coral** `#F2A18B` — Delicate warm accents in botanical decorations.
- **Dark Text** `#254436` — Primary body copy with high contrast.

## 3. Typography & Layout
- **Font**: Rounded modern sans-serif (`Plus Jakarta Sans`) with bold expressive headings (`font-extrabold`, tight tracking) and comfortable body line-height.
- **Background System**: Layered warm botanical surfaces via `SectionBackdrop` and ambient washes (`bg-cream-sunlit`, `bg-sage-wash`, `bg-activities-bright`, `bg-ppdb-energetic`) — avoid flat monochromatic empty walls, and never place logo silhouettes behind backgrounds.
- **Mobile-First**: Optimize for `375px`, `390px`, and `430px` viewports first (majority of parent visitors browse via phone from Instagram/WhatsApp). Keep floating actions compact (`FloatingWhatsApp`), hide horizontal scrollbar clutter (`.no-scrollbar`), and preserve generous tap targets (`>= 44px`).

## 4. Strict Project Content Rules
- Never display `Ketua Yayasan` / `Dr. KH. Arief Al Imroni` anywhere.
- Never display teacher-to-student ratios (`1:7`, `1:15`, `Rasio Guru`) anywhere.
- Never use sparkle-pill eyebrow badges (`✦ ...`) or numbered `01 • ...` rounded-full pills.
- Never expose raw phone numbers in the top Navbar CTA button (use `"Hubungi Kami"`).
- Keep individual jenjang fee breakdowns strictly isolated inside `/biaya/[jenjang]` (gated by clicking each jenjang's `"Rincian Biaya"` button on `/program`), while public brochure links open the official Google Drive PDF.
