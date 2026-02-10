
# Fix: Mobile Menu Overlay

## Problem
When the hamburger menu is opened, the page content shows through/overlaps with the menu sections (as seen in the screenshot). This happens because:
1. The close (X) button is inside the nav bar at `z-50`, but the full-screen menu overlay is at `z-[100]`, creating layering conflicts
2. The hamburger/X button needs to be above the overlay to remain clickable

## Solution
Move the hamburger/X button **inside** the full-screen overlay when the menu is open, and ensure the overlay completely covers everything from the very top of the screen.

### Changes to `src/components/Navigation.tsx`:
1. Raise the nav's z-index to `z-[110]` so the top bar (with hamburger button) always sits above the full-screen menu overlay at `z-[100]`
2. Ensure the mobile top bar (hamburger + logo + language switcher) has a solid background when the menu is open, preventing any content from bleeding through behind it
3. Keep the full-screen menu starting from `top-0` with its solid `bg-background` so nothing from the page is visible

This is a small, targeted fix -- only the z-index of the nav element and adding a background to the mobile header bar when the menu is open.
