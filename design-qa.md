# Design QA

**Source visual truth**

- `/Users/katlynho/Documents/repo/wishlist/images/prototype-mockup.png`
- `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-64fff491-d1f4-46f7-9d9f-bf6082434aa9.png` (annotated card revision)
- `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-9498e616-6b15-4750-87a1-dd1f7ee724f8.png` (square card image, quick-edit, note size, and metadata revision)
- `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-35bdb5de-4a77-48e4-a13e-656e09661eeb.png` (item-details layout revision)
- `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-ee36381b-20c2-412e-b229-19435a2aa819.png` (registry heading revision)
- `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-944e4957-a8c1-42e3-b26c-c6f75069f85d.png` (My Wishlists home-page mockup)
- `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-c57a8f05-ec0b-468a-a426-4b13e711dbae.png` (registry spacing and active-count revision)
- `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-d4b5c1a6-e094-4c44-b628-7ea89082e3d6.png` (final registry spacing, item-count, and breadcrumb-hover revision)
- Source pixels: 1366 × 3922 at 1× density.
- Annotated card pixels: 1360 × 904 at 1× density.
- Latest annotation pixels: 1592 × 1098, 2028 × 1072, and 760 × 816 at 1× density.
- Home and registry annotation pixels: 2122 × 1208 and 1788 × 798 at 1× density.
- Final registry annotation pixels: 1760 × 812 at 1× density.

**Implementation evidence**

- Desktop owner view: `/private/tmp/wishlist-design-qa/implementation-desktop.jpg`
- Mobile owner view: `/private/tmp/wishlist-design-qa/implementation-mobile.jpg`
- Mobile shared view: `/private/tmp/wishlist-design-qa/implementation-shared-mobile.jpg`
- Desktop pixels: 1280 × 1682 full-page capture from a 1280 × 720 CSS viewport at device scale factor 1.
- Mobile owner pixels: 390 × 1567 full-page capture from a 390 × 844 CSS viewport at device scale factor 1.
- Mobile shared pixels: 390 × 1713 full-page capture from a 390 × 844 CSS viewport at device scale factor 1.
- Revised desktop card: `/private/tmp/wishlist-card-qa/final-desktop-card.jpg`
- Revised mobile card: `/private/tmp/wishlist-card-qa/final-mobile-card.jpg`
- Latest desktop owner view: `/private/tmp/wishlist-owner-style-qa.png`
- Latest desktop item-details view: `/private/tmp/wishlist-details-style-qa.png`
- Latest mobile owner view: `/private/tmp/wishlist-owner-mobile-style-qa.png`
- Latest mobile item-details view: `/private/tmp/wishlist-details-mobile-style-qa.png`
- Four-column desktop density view: `/private/tmp/wishlist-four-column-card-qa.png`
- My Wishlists desktop view: `/private/tmp/wishlist-home-page-qa-confirm.png`
- My Wishlists mobile view: `/private/tmp/wishlist-home-page-mobile-qa.png`
- Revised registry desktop view: `/private/tmp/wishlist-registry-cosmetic-qa.png`
- Final refined registry desktop view: `/private/tmp/wishlist-registry-refined-qa.png`
- Final refined My Wishlists desktop view: `/private/tmp/wishlist-home-refined-qa.png`
- Latest desktop pixels: 1440 × 1340 full-page owner capture and 1440 × 1000 item-details capture from a 1440 × 1000 CSS viewport at device scale factor 1.
- Latest mobile pixels: 390 × 1277 full-page owner capture and 390 × 844 item-details capture from a 390 × 844 CSS viewport at device scale factor 1.
- Four-column density pixels: 1440 × 1179 full-page capture from a 1440 × 1000 CSS viewport at device scale factor 1.
- My Wishlists pixels: 1440 × 1000 desktop and 390 × 844 mobile viewport captures at device scale factor 1. Revised registry pixels: 1440 × 1185 full-page capture from a 1440 × 1000 CSS viewport at device scale factor 1.
- Final refined registry and My Wishlists captures are 1440 × 1125 and 1440 × 1093 respectively, from a 1440 × 1000 CSS viewport at device scale factor 1.
- State: owner registry with one available sample item and gift activity hidden; shared evidence includes available, reserved, and purchased interaction checks.

**Comparison evidence**

- Full-view comparison: `/private/tmp/wishlist-design-qa/design-qa-full-comparison.jpg`
- Focused owner/card comparison: `/private/tmp/wishlist-design-qa/design-qa-focused-comparison.jpg`
- Annotated revision comparison: `/private/tmp/wishlist-card-qa/reference-vs-final.jpg`
- The full source is a vertical storyboard containing multiple interaction states, while the implementation capture is one live owner state. For the full comparison, the source was normalized to 600 px wide and the implementation to 900 px wide in one canvas. For the focused comparison, the source's final registry state was cropped from y=2850 through y=3922 and normalized to 650 px wide; the implementation's registry region was cropped from y=130 through the page bottom and normalized to 950 px wide.
- Focused regions were needed because the source combines the create, empty, add-link, detail-form, and saved-item states in one unusually tall image.
- The three latest annotated references and their matching owner/detail implementation captures were opened together in one comparison input. This confirmed the requested card, form, and registry-heading changes against the same visible states rather than against code alone.
- The latest explicit density requirement was checked against the annotated card reference and `/private/tmp/wishlist-four-column-card-qa.png` in the same comparison input. The desktop grid measured four equal 281.5 px columns with 18 px gaps inside the 1180 px page frame.
- The My Wishlists mockup and desktop implementation were opened together in one comparison input, followed by the annotated registry crop and revised registry capture. The implementation preserves the mock's oversized wordmark, italic section label, right-aligned New List action, horizontal divider, single Fashion tile, and broad negative space while using the supplied dress image instead of introducing a new asset.
- The final annotated registry reference, refined registry capture, and redesigned My Wishlists capture were opened together in one comparison input. This confirmed the tighter registry header rhythm, adjacent item count, text-only breadcrumb hover treatment, and the shared editorial design language across both pages.

## Findings

- No actionable P0, P1, or P2 issues remain.
- The annotated card revisions pass: the image is square; the title stays on one line at desktop; variant pills open the detail form and focus the selected field; notes are smaller; the Clothing pill is absent; edit remains a 46 × 46 px icon-only control; and availability is not edited on the card.
- Typography: the implementation uses locally bundled Fraunces for the warm display treatment and DM Sans for compact UI copy. Weight, line height, wrapping, and hierarchy remain legible at desktop and mobile sizes.
- Spacing and layout: the final owner card follows the mockup's compact, left-aligned vertical card rhythm with a square image. The form uses content-sized grid tracks: title and notes are wide while size and quantity are compact. The explanatory sentence begins at the form column and fits on one desktop line. Mobile actions remain fully visible in a sticky footer.
- Density and responsiveness: four complete cards fit one desktop row at 1440 px without overflow. The grid intentionally steps down to three columns at 1000 px, two at 768 px, and one at 390 px so card content and touch targets remain usable.
- Colors and tokens: warm off-white, soft brown, muted gray, rust actions, and restrained sage state colors map cleanly to the mockup. Text and controls retain sufficient foreground contrast.
- Image quality: the only product image is the supplied `images/samples/dress.jpeg`; it remains sharp and uses a consistent square crop on item cards and the edit preview. No generated, placeholder, CSS-drawn, or additional prototype image assets were introduced.
- Copy and content: the redundant Wishlist heading and duplicate Fashion summary are removed. Owner-entered variant details, notes, price snapshot, retailer, URL, quantity, category, need type, priority, and availability state remain editable. The parsed availability note remains visible on the card but is no longer presented as an owner-editable form field.
- Navigation and scope: My wishlists is now a semantic 44 px button leading to the new saved-wishlists home. The Fashion tile returns to the existing registry. New List remains a prototype affordance that explains the one-registry scope instead of creating out-of-scope registry data.
- Home-page direction: the rough flow mockup has been elevated into a registry-matching editorial page with the same wordmark header, typography, dividers, warm palette, restrained rust action, and a polished Fashion card using the supplied product image.
- Icons: all interface icons come from one Phosphor icon family with consistent optical size and weight.
- Accessibility: primary controls are semantic, labeled, keyboard-focusable, and use visible `:focus-visible` styling. Mobile controls meet the 44 px minimum touch target; the 320 px check had no horizontal overflow.

## Comparison history

1. Earlier finding: **P2 — desktop item card was much wider than the source card**, changing the composition and leaving the product image overly dominant.
   - Fix: changed the owner registry to a compact responsive card grid, moved the owner card to a vertical 4:5 format, and tightened typography and actions.
   - Post-fix evidence: `/private/tmp/wishlist-design-qa/design-qa-focused-comparison.jpg` shows the final card aligned with the mockup's left-column scale and surrounding negative space.
2. Earlier finding: **P2 — the gift-activity switch had a 28 px hit area**, below the project's 44 px minimum touch target.
   - Fix: expanded the switch's interactive box to 54 × 44 CSS px while preserving a visually compact track.
   - Post-fix evidence: the 320 px browser check measured the switch at 54 × 44 and the page scroll width at exactly 320 px.
3. Annotated finding: **P2 — the item title wrapped to two lines.**
   - Fix: reduced and responsively scaled owner-card title typography, with a single-line constraint.
   - Post-fix evidence: browser measurements showed equal `clientWidth` and `scrollWidth`, one-line height, and no page overflow at 1280, 390, and 320 px.
4. Annotated finding: **P2 — excessive space separated metadata from actions.**
   - Fix: removed the artificial card-body minimum height and reduced the action margin to 20–22 px.
   - Post-fix evidence: `/private/tmp/wishlist-card-qa/reference-vs-final.jpg`.
5. Annotated finding: **P2 — edit was presented as a text action.**
   - Fix: replaced it with a Phosphor pencil icon button retaining the accessible name `Edit item details` and a 46 px touch target.
6. Annotated finding: **P2 — availability was edited directly on the preview card.**
   - Fix: removed the card dropdown and added the same availability options to the item-details form.
   - Post-fix evidence: browser interaction verified available → unavailable → available through Edit item details and Save changes.
7. Latest annotated finding: **P2 — the product image made the card too tall.**
   - Fix: changed owner and shared item imagery to a square crop and matched the edit preview to the same proportion.
   - Post-fix evidence: `/private/tmp/wishlist-owner-style-qa.png` and `/private/tmp/wishlist-owner-mobile-style-qa.png`.
8. Latest annotated finding: **P2 — the item-details form had uniformly long controls and unnecessary preview copy.**
   - Fix: removed preview copy and the availability-note input, introduced content-sized form tracks, moved the explanatory copy to the form column, and added a separated delete action.
   - Post-fix evidence: `/private/tmp/wishlist-details-style-qa.png` and `/private/tmp/wishlist-details-mobile-style-qa.png`.
9. Latest annotated finding: **P2 — variant pills did not support direct editing.**
   - Fix: converted Color, Size, and Qty pills to semantic buttons that open the detail form with the corresponding input focused.
   - Post-fix evidence: browser checks confirmed the Color pill opens the modal with `color` as the active field at desktop and mobile sizes.
10. Latest annotated finding: **P2 — the registry heading repeated Wishlist and Fashion.**
    - Fix: removed the large Wishlist heading and shortened the secondary line to the item count only.
    - Post-fix evidence: `/private/tmp/wishlist-owner-style-qa.png`.
11. Density finding: **P2 — the 330–390 px owner-card sizing prevented four cards from fitting one desktop row.**
    - Fix: changed the owner grid to four equal desktop tracks, reduced the gap to 18 px, and proportionally tightened card radius, padding, badges, typography, pills, metadata, and actions. Added responsive three-, two-, and one-column breakpoints.
    - Post-fix evidence: `/private/tmp/wishlist-four-column-card-qa.png`; browser measurements confirmed `281.5px 281.5px 281.5px 281.5px` within the 1180 px grid and no horizontal overflow.
12. Home-page finding: **P1 — the prototype had no saved-wishlists home or navigation path from the registry breadcrumb.**
    - Fix: added a responsive My Wishlists screen modeled on the supplied mockup, using the supplied product image as the Fashion cover; wired My wishlists → home and Fashion → registry.
    - Post-fix evidence: `/private/tmp/wishlist-home-page-qa-confirm.png` and `/private/tmp/wishlist-home-page-mobile-qa.png`; browser interaction verified both directions.
13. Registry cosmetic finding: **P2 — breadcrumb/actions sat too high in the band and the active count duplicated item-count information.**
   - Fix: bottom-aligned the registry hero content with a 24 px lower inset and removed the `1 active` label from the section heading.
   - Post-fix evidence: `/private/tmp/wishlist-registry-cosmetic-qa.png`; browser inspection confirmed the active label is absent.
14. Final registry finding: **P2 — the registry header still had excess vertical space, the item count sat under the breadcrumb, and the breadcrumb hover used an unwanted oval treatment.**
   - Fix: reduced the registry hero height, moved `1 item` alongside `Your items`, and made breadcrumb hover a transparent, text-color-only transition.
   - Post-fix evidence: `/private/tmp/wishlist-registry-refined-qa.png`; browser inspection measured a 116 px hero band, confirmed the count is inside the title line, and confirmed the hover background remains transparent.
15. Final home-page finding: **P2 — the first My Wishlists screen followed the rough flow mockup too literally and did not feel like part of the Fashion registry.**
   - Fix: rebuilt the screen around the registry wordmark header and editorial type system, added a restrained collection hero, and turned Fashion into a polished private-registry card.
   - Post-fix evidence: `/private/tmp/wishlist-home-refined-qa.png`; desktop and 390 px mobile browser checks showed no horizontal overflow, and the Fashion card returned to the registry.

## Interaction and browser checks

- Tested URL add-item source step and mocked draft preparation.
- Verified all required detail fields are present and editable.
- Tested private share dialog and shared-preview transition.
- Tested available → reserved → purchased and reservation release controls.
- Verified hidden owner gift activity still leaves accurate viewer availability.
- Verified unavailable and archived owner presentation through the item-state control.
- Verified Color quick edit opens the item-details form with the Color input focused at desktop and mobile sizes.
- Verified Delete item removes the saved item, closes the form, displays confirmation, and reveals the empty state.
- Verified four desktop grid tracks at 1440 px, three at 1000 px, two at 768 px, and one at 390 px with page width equal to scroll width at each breakpoint.
- Verified My wishlists opens the home screen, the Fashion tile returns to the owner registry, and the breadcrumb remains keyboard-accessible.
- Verified the final registry and My Wishlists layouts at 1440 px and 390 px, including text-only breadcrumb hover, adjacent item count, and two-way navigation, with page width equal to scroll width.
- Verified the complete registry-management loop: create a named public list with an optional description, open it, edit its name/description/privacy, return to the multi-list home, confirm deletion, and return to the remaining list. Cover uploads use the same local file-preview flow as item images.
- Verified the home layout at 1440 × 1000 and 390 × 844 with no horizontal overflow and no browser console errors.
- Checked mobile and desktop layouts, no hidden variant details, and no horizontal overflow at 320 px.
- Browser console warnings/errors checked: none.

## Follow-up polish

- P3: the live implementation intentionally uses a more editorial display face than the rough mockup's generic bold heading, while preserving its scale, color, and hierarchy.

**Implementation checklist**

- [x] Responsive owner registry
- [x] URL and manual add paths
- [x] Complete editable item details
- [x] Available, reserved, purchased, unavailable, and archived states
- [x] Shared registry and local claim flow
- [x] Gift-activity visibility control
- [x] Desktop, mobile, accessibility, and console checks

final result: passed

## Registry title header follow-up — 2026-08-12

- Source visual truth: `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-4bda780c-78cd-414a-a155-376516f4b934.png` and `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-fc7883f7-97ee-4e95-9cd9-c72869727144.png`.
- Fix: replaced the `My wishlists › {name}` breadcrumb with an accessible Back to My wishlists arrow and a Fraunces display title sized below the home-page heading.
- Verification: live desktop capture confirms the title is `68px` Fraunces, the old breadcrumb is absent, and the arrow transitions to My wishlists; the Fashion card returns to the registry. No console errors.

final result: passed

## Image-card alignment follow-up — 2026-08-12

- Source visual truth: `/var/folders/n5/jt09vmq5697626m8l4dr61g00000gp/T/codex-clipboard-d2a8dd60-e47c-459c-8e3d-d9233a711da1.png`.
- Implementation evidence: live local My Wishlists screen, tested with one image-backed card and one empty-image card at desktop width.
- Fix: the card collection now start-aligns its grid items; each wishlist card is an explicitly top-aligned column and its image block is a non-flexing first child.
- Verification: both covers measured `497.5px` from the viewport top (each exactly `1px` below its card border) in the two-card state. No console errors.

final result: passed
