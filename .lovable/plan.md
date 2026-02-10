

# Fix: Mobile Menu Not Fully Covering Page Content

## Problem
The mobile full-screen menu overlay sits inside the `<nav>` element but the nav itself has no solid background. The mobile header bar with `bg-background` is inside a padded container (`px-4`), so it doesn't cover edge-to-edge. Page content bleeds through the gaps.

## Solution
Restructure the mobile menu so it truly covers everything:

### Changes to `src/components/Navigation.tsx`:

1. **Move the mobile overlay outside the padded container** -- place it as a direct child of `<nav>` (not inside the `px-4` wrapper), so it spans the full viewport with `fixed inset-0` and `bg-background`.

2. **Include the hamburger/X button, logo, and language switcher INSIDE the overlay** when the menu is open. This way the entire screen is one solid panel: header bar at top + nav links centered + social icons at bottom.

3. **Keep the overlay at `z-[100]`** and ensure the hamburger button is always accessible by placing it within the overlay structure itself.

### Technical Details

The restructured mobile menu will look like:

```text
+----------------------------------+
| [X]     LOGO     [Lang]         |  <- Part of overlay
|                                  |
|          Inicio                  |
|          Insights                |
|          Academia                |
|          Sobre mi                |
|          Servicios               |
|          Contacto                |
|                                  |
|     Discord  YouTube  Telegram   |
+----------------------------------+
```

- The overlay div uses `fixed inset-0 z-[100] bg-background` with NO transparency
- The hamburger row (now showing X) is rendered inside the overlay at the top with proper padding matching the closed-state position
- When closed, the hamburger button renders in its normal position outside the overlay
- Body scroll lock remains as-is

This ensures absolutely nothing from the page is visible when the menu is open.

