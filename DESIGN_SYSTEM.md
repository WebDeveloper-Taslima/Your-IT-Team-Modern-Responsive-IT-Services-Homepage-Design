# Your IT Team — Homepage Design System & Handoff Notes

## 1. Strategic Approach
The homepage is structured to answer the three visitor questions in under 10 seconds:

1. **Can you help a business like mine?**
   - Hero eyebrow explicitly qualifies **10–50 employee teams**.
   - Quick-fit strip below the hero highlights offices, professional services, and manufacturing/distribution equally.
   - Dedicated human-approach section reinforces working with the same small, accountable team.
2. **What will you take care of?**
   - Three equal, scannable service cards: **Day-to-day IT support**, **Cybersecurity**, and **Microsoft 365**.
   - Dedicated **Manufacturing & distribution** highlight with an explicit inclusive callout for non-manufacturing SMBs.
3. **How do I get started?**
   - Calm **3-step onboarding flow** (15-minute call → clear monthly plan → smooth transition).
   - Clear CTA hierarchy: **`Book a 15-minute call`** (primary filled action) and **`See pricing`** (secondary outlined action).

---

## 2. Color Palette & Contrast Rationale

| Role | Token | Hex | RGB | Usage & Notes |
| --- | --- | --- | --- | --- |
| Brand Blue (logo) | `--brand-blue` | `#558BC3` | `85, 139, 195` | Logo mark, accents, highlights, hover rings, decorative fills |
| Accessible Action Blue | `--brand-blue-dark` | `#28609A` | `40, 96, 154` | Primary CTA buttons, links, eyebrow labels (**6.4:1** contrast on white) |
| Brand Blue Hover | `--brand-blue-hover` | `#1E4D7D` | `30, 77, 125` | Primary button hover state |
| Brand Blue Soft Tint | `--brand-blue-soft` | `#EDF4FB` | `237, 244, 251` | Icon wells, eyebrow pill background, hover tint |
| Brand Red (logo accent) | `--brand-red` | `#CA2128` | `202, 33, 40` | Logo dot, status accents, eyebrow highlight bar, cybersecurity card accent |
| Brand Red Soft Tint | `--brand-red-soft` | `#FCEEEF` | `252, 238, 239` | Subtle accent background for Cybersecurity icon well & "Most chosen" tag |
| Deep Ink (headings) | `--ink` | `#142638` | `20, 38, 56` | Headings, dark CTA banner base (**15.2:1** on white) |
| Body Slate | `--ink-secondary` | `#3C4E61` | `60, 78, 97` | Body copy (**8.4:1** on white) |
| Muted Slate | `--ink-muted` | `#5F7184` | `95, 113, 132` | Supporting metadata, footer text (**5.0:1** on white) |
| Tint Section Background | `--surface-tint` | `#F5F8FC` | `245, 248, 252` | Alternating section surface for visual rhythm |
| Hairline Border | `--border` | `#E2E9F1` | `226, 233, 241` | Cards, dividers, header border |

> **Why `#28609A` alongside `#558BC3`?**
> White text directly on `#558BC3` measures ~3.55:1 contrast, which falls below WCAG AA (4.5:1) for normal button text. Stepping primary button fills down to `#28609A` keeps the exact steel-blue family identity while guaranteeing crisp legibility for business owners reading on laptops and office monitors.

---

## 3. Typography (Google Fonts — Figma & WordPress friendly)
- **Headings / Display**: `Plus Jakarta Sans` (`600`, `700`, `800`) — approachable geometric-humanist shapes, crisp tracking (`-0.02em` to `-0.028em`), strong French diacritics (`é, è, ê, à, ç, œ`).
- **Body / UI**: `Inter` (`400`, `500`, `600`, `700`) — calm, neutral readability across paragraphs, buttons, and forms.
- **Desktop Scale (1440px canvas, 1200px container)**:
  - Hero `<h1>`: `56px` / `1.09`
  - Section `<h2>`: `40px` / `1.15`
  - Card `<h3>`: `19–21px` / `1.25`
  - Body intro: `18.5px` / `1.65`
  - Standard body: `16px` / `1.6`
  - Buttons: `15–15.5px` / `600`

---

## 4. Bilingual (EN / FR) Layout Tolerance
French copy typically expands **20–30%** compared to English. The layout includes:
- Generous single-line header whitespace (`Services · Tarification · À propos · Nous joindre · EN`).
- Flexible CTA button widths and `flex-wrap` action rows.
- Comfortable line heights and card padding that hold both languages cleanly with zero awkward wrapping.
- Live interactive toggle in both the header (`FR` / `EN`) and footer (`Français` / `English`), plus `?lang=fr` URL support for quick side-by-side PNG captures.

---

## 5. Image Assets & Licensing
All three homepage images in `assets/` are **real, non-AI, commercially licensed stock photographs** from **Pexels** (photographers: `fauxels` and `Tiger Lily`). Full source URLs, IDs, and license details are documented in [IMAGE_LICENSES.md](IMAGE_LICENSES.md) for direct client handoff.
