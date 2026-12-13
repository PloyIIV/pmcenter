# Design QA — Download cards, benefits, and Seamless Workflow

**Comparison target**

- Source truth: `/private/var/folders/2z/m8wnwc514h13l0h72wd84wfc0000gn/T/TemporaryItems/NSIRD_screencaptureui_SZgBsF/Screenshot 2569-12-09 at 01.29.22.png` (1498 × 886) and `/Users/ployiiv/Desktop/Screenshot 2569-12-09 at 01.31.29.png` (1218 × 1390).
- Implementation: `http://127.0.0.1:5173/`, desktop viewport 1440 × 1080, loaded state. Implementation screenshots were captured through the in-app browser's tool-managed image stream; that API does not expose a filesystem screenshot path.
- Core interactions verified: the ecosystem CTA scrolls to `#cta`; the existing Skeleton Loading toggle displays the revised cards and restores the live page.

## Visual comparison

### Download section

- The reference's three-column, per-product download model is implemented as separate JEAB, JNITI, and PMCENTER cards.
- Each card has a recognizable brand header, a real product preview, and the relevant existing destination links. The PMCENTER browser link is surfaced as a browser-access control rather than a placeholder.
- The dark presentation, spacious card proportions, rounded corners, and button hierarchy follow the supplied direction while retaining the site's Thai copy and actual product identity.

### Why choose this ecosystem

- The section now has the reference's editorial two-column heading/copy layout, warm ivory canvas, and uneven feature-card grid.
- Actual JEAB/JNITI product screens provide the feature imagery; a generated PMCENTER dashboard illustration fills the final full-width card.
- Typography, card borders, image crops, tag colors, and spacing were reviewed at desktop width. No overlap, clipping, or loss of hierarchy was observed.

## Fidelity surfaces

- Typography: large editorial headline, compact eyebrow, supporting copy, and CTA hierarchy are readable and consistent.
- Spacing and layout: cards form a 7/5, 4/4/4, and full-width desktop rhythm; per-app download cards remain three columns on large screens.
- Color and contrast: ivory benefits canvas plus white cards; dark download canvas plus high-contrast controls; accent colors remain platform-specific.
- Images: all cards use real product previews or the generated dashboard asset with descriptive alt text.
- Responsive behavior: source layout uses stacked grids below desktop breakpoints; no horizontal overflow was observed during browser verification.
- Accessibility and state: section CTA remains a native link, external downloads remain native anchors, and the loading skeleton preserves `role="status"` and `aria-busy="true"`.

## Findings

- No P0, P1, or P2 visual fidelity issues found.
- P3 (intentional): the supplied download reference uses generic device categories; this implementation replaces them with the project's actual JEAB, JNITI, and PMCENTER offerings so existing links and branding remain accurate.

## Polish follow-up

- No further polish is required for the requested desktop composition. A later mobile-specific visual pass would be useful if mobile screenshot references become available.

## Comparison history

- Pass 1: compared both redesigned sections in a 1440 × 1080 local-browser render; verified CTA anchor and skeleton state; no actionable discrepancies remained.

## Seamless Workflow addition

**Comparison target**

- Source truth: `/private/var/folders/2z/m8wnwc514h13l0h72wd84wfc0000gn/T/TemporaryItems/NSIRD_screencaptureui_vsKeLL/Screenshot 2569-12-09 at 10.10.06.png` and the source site's [SEAMLESS WORKFLOW](https://jeabapp-webpage-f4bah5aze6awgzfp.southeastasia-01.azurewebsites.net/) content.
- Implementation: `http://127.0.0.1:5173/#workflow`, reviewed at 1440 × 1080 and 390 × 844. Implementation screenshots were captured through the in-app browser's tool-managed image stream; that API does not expose a filesystem screenshot path.

### Visual and behavior results

- Recreated the centered eyebrow, Thai heading, left-side scenario controls, and right-side workflow stage from the reference without copying unrelated source-page layout.
- Added all four source scenarios: Parcel, Security/e-Stamp, Billing & PR, and Service Ticket. Each shows the source-aligned platform steps for JNITI, PMCENTER, and JEAB.
- Scenario controls render as accessible tabs: click switching worked for all four scenarios; Home and Arrow Down keyboard navigation selected the expected tab and panel.
- The layout remained readable at desktop and narrow mobile widths. The responsive mobile stack showed no clipping or horizontal overflow.
- A matching loading skeleton is included and preserves `role="status"` and `aria-busy="true"`.

### Findings

- No P0, P1, or P2 visual or interaction issues found.
- P3 (intentional): directional arrows are presented between each vertical step to reinforce the workflow sequence, while the supplied reference leaves the sequence implicit.

- Pass 2: reviewed source content, desktop and mobile renders, all scenario switches, keyboard controls, and browser console (no warnings or errors).

## Hero-aligned scale refinement

- Pass 3: reduced the width, heading scale, card density, image heights, and vertical spacing in Workflow and Why choose this ecosystem to sit below the Hero's visual weight.
- The Download section now uses the same `sky-50 → white` gradient and dot-grid background treatment as the Hero, with light platform cards and contrast-checked controls.
- Reviewed the updated sections at 1440 × 1080 and 390 × 844. No clipping, horizontal overflow, console warnings, or console errors were observed.

## Compact sections and mobile-device refinement

- Pass 4: removed the Workflow and ecosystem eyebrow labels, then reduced the heading, card, and media scale again at 1440 × 1080 and 390 × 844.
- JEAB and JNITI now use device mockups grounded in their actual application screens inside dark preview panels; their App Store and Google Play controls share the same dark treatment.
- No clipping, horizontal overflow, console warnings, or console errors were observed.
- P3 (intentional): the outer download cards remain light to preserve the previous Hero-aligned surface direction; the new dark mobile treatment is scoped to their internal preview panels.

## Animated icon bento refinement

- Pass 5: replaced the six ecosystem card images with feature-specific animated icons and reduced the Bento width, media height, card padding, and gaps.
- The icon loops use only `transform` and `opacity`, use CSS keyframes rather than per-frame React work, and are disabled through both `useReducedMotion()` and `prefers-reduced-motion`.
- Reviewed at 1440 × 1080 and 390 × 844: six cards contain no raster image, no horizontal overflow, 18 lightweight icon animation layers are active, and the console is clean.

## Transparent phone preview refinement

- Pass 6: replaced the black-backed JEAB and JNITI phone images with transparent-alpha cutouts and removed the mobile preview panels' dark fill and border.
- The new project assets are `/public/images/benefits/jeab-mobile-phone-cutout.png` and `/public/images/benefits/jniti-mobile-phone-cutout.png`; the original black-backed assets remain untouched.
- Reviewed at 1440 × 1080 and 390 × 844: both transparent previews render correctly, no black panel remains behind either phone, no horizontal overflow occurs, and the console is clean.

Final result: passed

## Alternating surfaces and compact download cards

**Comparison target**

- Source visual truth: `/Users/ployiiv/Desktop/Screenshot 2569-12-09 at 14.16.17.png` (`1614 × 1472` px) for the existing download composition, plus `/Users/ployiiv/Desktop/Screenshot 2569-12-09 at 14.23.20.png` (`2324 × 1372` px) for the soft two-colour Hero surface.
- Implementation: `http://127.0.0.1:5173/`, reviewed with tool-managed browser captures at `1440 × 1000` and `423 × 725` CSS px. The browser screenshot API does not expose filesystem paths.
- State: normal loaded state; no hover, focus, or interaction state is required for this comparison.

**Visual result**

- Hero uses the requested `#FAC928` and `#3B82F6` endpoints as a low-contrast, left-to-right background surface with a near-white center, preserving contrast for the dark headline and blue primary action.
- Section canvases now alternate through the content journey: white Features, light-gray Workflow, white Ecosystem, light-gray FAQ, and white Download. This separates adjacent areas without adding heavy borders.
- The Download cards keep the existing app names, real previews, and conversion controls, but reduce media height to `240px` at desktop and `224px` at narrow mobile widths. At desktop, all three cards align at `466px` tall rather than carrying unused vertical space.
- On mobile, the JEAB and JNITI cards remain `450px` tall for their two download actions, while PMCENTER is `400px` tall for its single action; all three keep a consistent `224px` media block and no content is cropped.

**Verification**

- Production build passed: `npm run build`.
- Browser-computed Hero surface: `linear-gradient(110deg, rgba(250, 201, 40, 0.25) 0%, rgba(255, 255, 255, 0.94) 50%, rgba(59, 130, 246, 0.25) 100%)`.
- Browser-computed section surfaces confirm white Features/Download and light-gray Workflow/FAQ. Desktop and mobile visual checks showed no overlap, clipping, horizontal overflow, or loss of text contrast.
- Hero, Feature Carousel, Workflow, Ecosystem, and Download skeletons preserve the updated surface and structural hierarchy, including the Hero and Download dot pattern.

**Findings**

- No P0, P1, or P2 visual fidelity issues found.
- P3 (intentional): the first reference depicts taller Download cards; the final implementation is deliberately shorter, matching the explicit request while preserving every app preview and action.

Final result: passed

## Phone-led ecosystem reference adaptation

**Comparison target**

- Source visual truth: `/Users/ployiiv/Desktop/Screenshot 2569-12-09 at 12.38.37.png` (`1644 × 1150` px).
- Implementation: `http://127.0.0.1:5173/#ecosystem-benefits-heading`, inspected in the browser at `1440 × 1080` and `390 × 844` CSS px. The desktop section capture measured `1440 × 806` CSS px.
- State: initial loaded section with the normal-motion variant; no hover, focus, or interaction state required for the reference comparison.

**Visual result**

- The section keeps the reference's airy white canvas, compact centered heading block, and visual device-led hierarchy.
- Per the explicit request, the JEAB phone is placed on the left at desktop width and all six ecosystem features form one readable list on the right. This intentionally replaces the reference's three-items-per-side composition.
- Each list item uses a compact coloured animated icon, a platform label, and supporting copy. At mobile width the phone moves above the six items, with no horizontal overflow.
- The loading skeleton now mirrors the same heading, phone, and six-row feature structure.

**Verification**

- Production build passed: `npm run build`.
- Desktop and mobile browser checks passed: phone/list desktop ordering, six animated icons, responsive stacking, no horizontal overflow, and no console warnings or errors.

**Findings**

- No P0, P1, or P2 visual issues found.
- P3 / intentional adaptation: the source centers its phone and splits features 3/3; the final layout follows the requested phone-left, six-features-right direction instead.

Final result: passed

## PMCENTER smart-buildings Hero artwork

**Comparison target**

- Source visual truth: `/Users/ployiiv/Downloads/PMCENTER-Hero-03-Background.png` (`1774 × 887` px) and `/Users/ployiiv/Downloads/PMCENTER-Hero-03-Mockup.png` (`1024 × 508` px).
- Implementation: `http://127.0.0.1:5173/`; browser-rendered Hero captures were taken through the tool-managed screenshot stream at `1024 × 508` CSS px for the desktop comparison and `423 × 725` CSS px for mobile. The browser screenshot API does not expose a filesystem screenshot path.
- State: initial loaded Hero, plus the existing skeleton-loading simulation. The desktop capture uses the same `1024 × 508` dimensions as the supplied mockup, with no density scaling.

**Full-view comparison**

- The supplied city artwork now spans the Hero width behind the existing navigation, live headline, calls to action, and Safari-style ecosystem showcase.
- At the mockup-matched desktop viewport, the left low-rise buildings, central light opening, and right high-rise buildings retain the same visual roles as the source. The Hero's existing larger heading and cycling platform name remain intentional product behavior rather than static mockup text.
- On mobile, the artwork increases to `auto 28rem` so its sky and city context continue behind the copy and actions without a hard early edge. No horizontal overflow was observed.

**Focused checks**

- Fonts and typography: the existing Plus Jakarta Sans / Noto Sans Thai hierarchy, dark headline, and blue action remain legible over the source image's bright center.
- Spacing and layout rhythm: the fixed navigation, centered copy, actions, trust points, and Safari frame remain in their existing positions; no new gaps or overlap were introduced.
- Colors and tokens: the source artwork supplies the soft blue sky and bright center, replacing the previous yellow-blue gradient and dot texture without adding competing overlays.
- Image quality and asset fidelity: the supplied `1774 × 887` PNG is served directly from `/images/hero/pmcenter-smart-buildings-background.png` with `background-size: 100% auto` at desktop, preserving its native aspect ratio.
- Copy and content: all Hero copy, navigation, links, and real-time ecosystem content remain unchanged.

**Verification**

- `npm run build` passed and `git diff --check` returned no issues.
- Desktop and mobile browser checks found no console warnings/errors and no horizontal overflow.
- The loading state was captured separately and uses the same city artwork surface as the loaded Hero, preserving skeleton parity.

**Findings**

- No P0, P1, or P2 visual issues found.
- P3 (intentional): the reference mockup shows only the upper Hero crop; the live site continues into the existing Safari showcase below it.

final result: passed

## Hero artwork lower-edge fade

**Comparison target**

- Source visual truth: `/Users/ployiiv/Desktop/Screenshot 2569-12-10 at 20.35.56.png` (`2940 × 558` px), showing a visible horizontal cut between the Smart Buildings floor artwork and the pale-blue Hero surface above the Safari frame.
- Implementation: `http://127.0.0.1:5173/`; browser-rendered focused Hero seam capture at `1440 × 540` CSS px and mobile focused capture at `423 × 565` CSS px. Captures were emitted through the browser's tool-managed screenshot stream, which has no filesystem path.
- State: loaded Hero with its normal motion variant. The focused desktop capture is intentionally cropped around the trust points and top of the Safari frame to assess the reported seam.

**Comparison history**

- [P2] The initial implementation ended the raster artwork before its mask fade completed, so a horizontal edge was still visible above the Safari frame, especially at narrow widths.
- Fix: split the artwork into normal and blurred background layers. Their masks now terminate at the actual source-image height: `50vw` on desktop and `28rem` on mobile.
- Post-fix evidence: the desktop and mobile captures show the floor grid softening into the Hero surface with no visible hard edge; no horizontal overflow or console warnings/errors were present.

**Focused checks**

- Fonts and typography: Hero copy and trust points retain their existing contrast and weight because the blend occurs below them.
- Spacing and layout rhythm: no layout dimensions, Safari frame spacing, or CTA placement changed.
- Colors and visual tokens: the blurred layer dissolves into the existing `#eef7ff` section surface instead of introducing a new visible colour band.
- Image quality and asset fidelity: the supplied building artwork stays sharp above the fade; only its lower floor area is blurred before it becomes transparent.
- Copy and content: no content changed.

**Findings**

- No remaining P0, P1, or P2 issues found.
- P3 (intentional): the artwork becomes nearly imperceptible behind the Safari frame so product content remains the visual focus.

final result: passed
