# Make the Application Fully Responsive

We will audit and fix the responsiveness across all pages and components. While the grid system is largely in place (`grid-cols-1 md:grid-cols-12`), there are hardcoded height constraints (like `100vh`) that will cause content to overflow and break when stacked vertically on mobile devices.

## User Review Required

No major design changes are required. The layout will gracefully stack on mobile devices. Please review the plan below.

## Open Questions

None. 

## Proposed Changes

### [Home Page]

#### [MODIFY] page.jsx
- **Hero Section:** Change `h-[100vh]` to `min-h-screen md:h-[100vh]`. When the 3 columns stack on mobile, they need to expand vertically instead of squishing into a single screen height. Adjust mobile padding so it looks natural.
- **In Their Words Section:** Change `h-[100vh]` to `h-auto min-h-screen md:h-[100vh]`. Stacking 3 testimonials on mobile requires much more than 100vh. On desktop, it will retain the locked 100vh proportional design. Allow images to have a fixed height or aspect ratio on mobile instead of `flex-1 min-h-0` (which relies on a fixed parent height).

### [Header & Footer]

#### [MODIFY] Header.jsx
- Add `flex-wrap justify-center` to the navigation links so they don't overflow the screen horizontally on very small phones.

#### [MODIFY] Footer.jsx
- Ensure the massive "Y" logo and the bottom footer bar break gracefully. Add `flex-wrap` and `justify-center` to the bottom bar for mobile screens, and center the text on mobile if needed.

### [Projects Page]

#### [MODIFY] projects/page.jsx
- Ensure the staggered architectural layout stacks cleanly on mobile by removing the artificial top padding (`md:pt-16`) on mobile for the second image, so they stack with uniform gaps.

### [About Page]

#### [MODIFY] about/page.jsx
- **Section 1:** Fix the image container on mobile so it spans full width (`-mx-4 w-[100vw]`) and has a proper aspect ratio, rather than arbitrary height.
- **Trusted By Section:** Ensure the full-width lines look good on mobile. The font sizes (`text-[22px]`) might be slightly too large for tiny screens, so we will adjust them to `text-lg md:text-[26px]`.

### [Contact Page]

#### [MODIFY] contact/page.jsx
- Ensure the map container perfectly breaks out on mobile. The current implementation uses `-mx-4 w-[100vw]` on mobile, which is correct, but we'll verify the aspect ratio and height (`min-h-[400px]`) so it looks great on a phone.

## Verification Plan

### Manual Verification
- Resize the browser window to mobile width (e.g., 375px or 430px) and verify that no horizontal scrollbars appear (except where full-bleed tricks are used, which should be hidden by the OS or `overflow-x-hidden`).
- Verify that sections using `100vh` on desktop stack cleanly and scroll naturally on mobile.
