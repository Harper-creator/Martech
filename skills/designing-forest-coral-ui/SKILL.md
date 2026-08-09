---
name: designing-forest-coral-ui
description: Use when styling an interface, dashboard, document cover, or lightweight web surface with a refined forest-green, ivory, and coral-red editorial visual system that must remain readable and easy to retheme.
---

# Designing Forest Coral UI

Use a warm editorial system: quiet paper space, dark ink typography, forest green for structure, and coral red for emphasis. The feeling comes from proportion and restraint before decoration.

## 1. Define Semantic Tokens First

Create role-based tokens before changing components:

```css
:root {
  --ink: #20231f;
  --paper: #fffdfa;
  --green: #2f7d62;
  --red: #d95b61;
  --gradient: linear-gradient(112deg, #dff3e8 0%, #fffdfa 50%, #f8d8d5 100%);
}
```

Use `ink` for text, `paper` for calm space, `green` for navigation and stable structure, `red` for emphasis, and `gradient` for large surfaces. Replace token values to retheme; do not scatter raw colors through layouts.

## 2. Establish Hierarchy Before Ornament

1. Make the primary action or reading task immediately visible.
2. Use a restrained editorial or serif display face only for major headings; use a clear UI face for labels, lists, and controls.
3. Give numbers, short labels, and body text distinct size and weight roles.
4. Preserve enough whitespace for cards to breathe, then reduce gaps only when scan speed suffers.
5. Check contrast at normal and small text sizes before adding gradients or decorative linework.

Typography and spacing must stay consistent across the top summary, lower cards, tables, and expanded content.

## 3. Apply the System to Every State

Use soft green-to-paper-to-red gradients on major sections or selected cards, not on every element. Prefer fine borders, large corner radii, and subtle shadows over dense outlines.

Collapsed cards, expanded rows, selected states, empty states, and system panels must share the same paper, green, red, ink, and gradient logic. Do not leave expanded content as an unstyled gray default. Use more than color for state: retain labels, hierarchy, icons, or text where needed.

## 4. Use a Compact Component Recipe

| Element | Recipe |
|---|---|
| Page background | paper with a very soft green/red ambient wash |
| Header | ink display title, small letter-spaced green kicker |
| Search or hero panel | one broad gradient, generous padding, clear ink copy |
| Card | paper or a faint role gradient, 1px tinted border, visible hover change |
| Selected card | slightly stronger border and saturation, no layout jump |
| Expanded list | roomy rows, readable ink text, token-based tint, direct action affordance |
| Danger or change signal | coral accent plus explicit copy, never coral alone |

## 5. Adapt for Covers and Other Surfaces

For a document cover, use the same tokens with larger type, fewer controls, and a single focal gradient. For dense dashboards, lower gradient intensity and keep data tables mostly paper so content remains scannable.

Do not copy third-party logos, proprietary fonts, illustrations, trademarks, or a complete composition. Recreate only the abstract roles: palette balance, whitespace, typographic contrast, and layered gradient geometry.

## 6. Visual Verification

Check the final view at the target window size:

- Headline, status, primary action, and rows are readable without zooming.
- The lower half has the same type scale and color language as the upper half.
- Expanded content is as intentional as its trigger card.
- Light and dark environments maintain contrast; add a dark token set rather than inverting arbitrary colors.
- A token change can replace the main green or red without changing component markup.
