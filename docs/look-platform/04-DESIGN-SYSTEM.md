# 4. Design system and visual guidance

## Source of truth
Matched to the source behind the specified QYXstore preview, not to an invented theme. Use the four supplied monochrome reference boards as visual direction and the existing editorial storefront as integration context.

## Scoped tokens
```css
#looks {
  --qlp-bg: #101214;
  --qlp-panel: #171b1f;
  --qlp-text: #ececeb;
  --qlp-muted: #aab2b8;
  --qlp-line: #626a72;
  --qlp-accent: #e5dcc6;
  --qlp-radius: 18px;
  --qlp-font: 'Exo 2', system-ui, sans-serif;
  --qlp-display: 'Orbitron', system-ui, sans-serif;
}
```

Graphite is the structural surface; platinum carries headings, borders and primary actions. Champagne is a small focus/selection cue, not ornamental gold. Avoid saturated blue/purple, bright neon and wood if preserving the Monochrome Canyon identity. Light strips are CSS lines, not expensive animated lights.

## Typography and spacing
Use italic bold display text for section titles; body labels remain neutral and readable. Eyebrows use 10px uppercase with wide tracking. Do not put long product descriptions into carousel labels. Base padding is 30px desktop / 16px mobile, workspace gap 24px, panel corners 18px and minimum ordinary control height 44px. Hotspots are currently 32px; expand hit targets if your accessibility standard requires 44px for every control.

## Art preparation
Use transparent full-outfit cutouts with consistent framing. Prefer WebP or PNG, trimmed transparent padding and no baked-in titles, arrows or prices. Eight looks fit the default ellipse; larger sets may overlap. Test 1, 3, 8 and your maximum count; for 12+ looks add pagination/virtualization rather than compressing indefinitely. Current component renders all look nodes.

Native product thumbnails and exact logos stay separate from background art. No new generated imagery is required. Do not infer a garment's material, pricing or available sizes from the photograph. Supplied full-look images and proposed SKU combinations are not guaranteed to match exactly; keep the merchandising disclaimer until a human confirms them.

## Mode guidance
Orbit: exploration-first landing, one focused CTA. Atelier: compare pieces while rotating; best at desktop widths. Blend: editorial overview with compact merchandise summary, then split details when opened. On mobile the split panels stack rather than squeezing into unusable columns; the user scrolls to details.

## Motion and accessibility
Ring transforms use CSS transitions. prefers-reduced-motion disables transitions. Keyboard arrows rotate only inside the stage; Enter on the stage opens details; Escape closes expanded details. Ordinary buttons keep normal Enter/Space behavior. Mode controls expose aria-pressed, stage has an explicit label, and status announcements are polite. Test with assistive technology; this is not an accessibility certification.

## Theming another brand
Change tokens first, then brand/title/copy, then image assets. Do not edit core geometry to change colors. Preserve text contrast, visible focus states and loading/failure behavior. If switching to a light theme, re-evaluate hardcoded graphite gradients in platform.css as well as tokens; tokens alone do not fully skin every decorative surface.

