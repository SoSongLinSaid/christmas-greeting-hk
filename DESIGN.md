---
name: Christmas Greeting Editorial Design
version: 1.0
description: Photography-first holiday microsite with editorial typography, warm paper surfaces, deep burgundy canvases and muted champagne accents.
---

# Design direction

Use the visual restraint of a photography-led editorial storefront: large images are the focal point, typography is confident but uncluttered, and UI chrome stays quiet. Adapt that structure to a playful Christmas greeting rather than copying another brand's identity.

## Design tokens

- Ink: #211a1b
- Muted ink: #65595a
- Warm paper: #f7f4ef
- White: #fffdfa
- Deep burgundy: #260d19
- Wine: #6d172b
- Red: #a72c43
- Champagne: #c99b55
- Pale champagne: #e6c995
- Hairline: rgba(44, 28, 31, 0.13)

## Typography

- Primary family: Noto Sans SC, system sans-serif.
- Hero: 52–94px desktop, 47–68px mobile; weight 800; tight tracking; line-height 1.04.
- Section heading: 30–52px; weight 800; tight tracking; line-height 1.2.
- Body: 13–17px; line-height 1.8–1.9.
- Eyebrow: 9–10px; uppercase; tracking 0.18–0.22em.
- Avoid decorative display fonts for long text.

## Layout and surfaces

- Hero: full-bleed deep burgundy; split text and portrait on desktop; stacked and centered on mobile.
- Scene 01: warm paper canvas; one clean white dialogue card; portrait and speech content share a balanced grid.
- Scene 02: paper canvas; four understated choice cards on desktop and a two-column grid on mobile.
- Finale: full-bleed deep burgundy canvas with one centered reveal card.
- Content width: approximately 1160px; generous vertical section spacing.
- Use 18px card radius, 12–14px control radius, and pill buttons.
- Avoid decorative borders, gradients, drop shadows and heavy ornament. Use subtle elevation only to separate important portrait or reveal content.

## Interaction

- Primary action: champagne pill button with dark burgundy text.
- Secondary action: burgundy pill button with white text.
- Selected choice: wine border and a quiet inset outline.
- Focus: visible 3px champagne outline.
- Preserve all existing IDs and JavaScript hooks.
- Respect prefers-reduced-motion.
- Do not autoplay audio; start music only after an explicit user gesture.

## Responsive rules

- At widths below 760px, stack the hero and center its content.
- Keep the Scene 01 portrait and dialogue in a compact two-column composition.
- Keep choice cards in two columns.
- Prevent horizontal overflow; allow footer metadata to wrap on very narrow screens.
- Preserve original image proportions with object-fit: contain.
