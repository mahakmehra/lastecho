# Design System Document: Cinematic Biodiversity Interface

## 1. Overview & Creative North Star

### The Creative North Star: "The Living Archive"
This design system is envisioned as "The Living Archive"—a high-fidelity, cinematic experience that balances the urgency of environmental crisis with a quiet, reverent beauty. It is not a standard utility app; it is a digital documentary. 

To achieve this, we move away from traditional "app" layouts. We embrace **intentional asymmetry**, allowing content to breathe across wide canvases. We utilize **overlapping elements** and **tonal depth** to simulate a physical environment. By prioritizing immersive visuals over rigid grid lines, we create an experience that feels organic, premium, and deeply emotional.

---

## 2. Colors & Surface Philosophy

The color palette is rooted in the "Charcoal Black" of a silent forest at night, punctuated by biological greens and cautionary ambers.

### The "No-Line" Rule
**Strict Mandate:** Prohibit the use of 1px solid borders for sectioning or containment. Boundaries must be defined through background color shifts or tonal transitions. 
- Use `surface-container-low` sections against a `background` base to define areas.
- Rely on vertical white space and logical grouping rather than structural lines.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers, similar to stacked sheets of smoked glass. 
- **Base Layer:** `surface` (#131313) for the deep background.
- **Secondary Surfaces:** Use `on_secondary_fixed` (#0B1F1A) with 40-60% opacity and a `backdrop-blur` (min 20px) to create the signature glassmorphism.
- **Nesting Depth:** Place a `surface_container_highest` element inside a `surface_container_low` section to create a natural "lift" without visual noise.

### Signature Textures
Avoid flat fills for high-impact areas.
- **CTAs & Heroes:** Use subtle radial gradients transitioning from `primary` (#a1d0c4) to `primary_container` (#00201b). 
- **The "Pulse":** For extinction hotspots, use `error_container` with a soft outer glow (`box-shadow`) to simulate a living, breathing warning.

---

## 3. Typography

The typography strategy leverages high-contrast scales to establish an editorial feel.

*   **Display & Headlines (Space Grotesk):** This geometric, slightly futuristic sans-serif provides the "high-fidelity dashboard" aesthetic. Use `display-lg` for impactful statistics or species names to command immediate attention.
*   **Title & Body (Manrope):** A highly legible, modern sans-serif that balances the futuristic tone of the display font with human warmth.
*   **The Narrative Hierarchy:**
    *   **Large-scale Display:** Used for "The Last Echo" moments—single, powerful words.
    *   **Labels & Metadata:** Use `label-sm` in `on_surface_variant` for data points (e.g., "Last Seen 1984"), ensuring the UI feels data-rich but not cluttered.

---

## 4. Elevation & Depth

We eschew traditional shadows in favor of **Tonal Layering**.

### The Layering Principle
Hierarchy is achieved by "stacking" the surface tiers.
- **Cards on Map:** A `surface_container_lowest` card sitting on a blurred map background creates a soft, integrated lift.
- **Ghost Borders:** If a boundary is strictly required for accessibility, use `outline_variant` at **15% opacity**. This creates a "Ghost Border" that suggests a boundary without severing the visual flow.

### Ambient Shadows
For floating modal elements (like the "Take Action" prompt), use extra-diffused shadows:
- **Blur:** 40px - 60px.
- **Opacity:** 6% - 8%.
- **Color:** Use a tinted version of `on_surface` (a very faint charcoal) to mimic natural light absorption rather than a "drop shadow" effect.

---

## 5. Components

### Navigation & Map Toggles
- **The Dot Timeline:** A horizontal line using `outline_variant` (20% opacity) with interactive nodes. Current century nodes use `primary` with a 4px soft glow; past/extinction nodes use `error`.
- **Mode Toggle:** A pill-shaped container using `surface_container_high`. The active state should be a `primary_container` glass element that "slides" behind the text labels.

### Action Elements
- **Buttons (Primary):** `surface_tint` fill with `on_primary` text. No borders. Hover states should increase the `backdrop-blur` of the surrounding area rather than just changing the button color.
- **Buttons (Ghost):** `outline` text with no background. On hover, apply a subtle `primary_fixed_dim` underglow.

### Data & Information
- **Hotspots:** Pulsing circular markers. For biodiversity, use `primary`. For extinction risks, use `error`. The pulse should be a CSS animation transitioning opacity from 0.8 to 0.1 and scale from 1.0 to 2.5.
- **Animal Cards:** Forbid dividers. Use `surface_container_low` for the card body and `surface_container_high` for the "Adopt" action area.
- **Animated Bars:** Use `primary` to `primary_container` horizontal gradients. Avoid harsh 90-degree corners; use the `md` (0.75rem) roundedness scale for bar ends.

### Interactive "Sound" Icons
- Small, circular glass containers (`secondary_container` at 30% opacity). Use a "soft glow" hover effect rather than a color fill change to maintain the cinematic mood.

---

## 6. Do’s and Don’ts

### Do
- **DO** use asymmetry. Allow images and map elements to bleed off the edges of the container.
- **DO** prioritize "Breathing Room." If a section feels crowded, increase the vertical margin using the `xl` (1.5rem) or higher spacing.
- **DO** use "Muted Yellow" (#C2B280) sparingly—only for active warnings or climate hazard alerts.

### Don’t
- **DON'T** use 100% opaque, high-contrast borders. It breaks the "cinematic" immersion.
- **DON'T** use standard "Select" dropdowns. Design custom glassmorphism overlays that appear to float over the map.
- **DON'T** use pure white (#FFFFFF). Use `on_surface` (#e5e2e1) for text to reduce eye strain in the dark theme and maintain the "quiet" mood.
- **DON'T** use harsh, rapid animations. All transitions (hovers, page loads) should have a duration of 400ms-600ms with a `cubic-bezier(0.22, 1, 0.36, 1)` easing.