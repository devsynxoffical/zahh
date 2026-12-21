# Hover bundle effect: build note for Duet

## What the effect does
The 4 products sit side by side, like the bundle image. When a visitor's mouse goes over one item:
1. That item lifts up a little and grows a little (about 7%), and moves in front of the others.
2. A teal glowing ring slides over to sit behind that item.
3. When the mouse leaves the bundle, the ring fades out and everything settles back.

See `hover-states/` for the target look:
- `state-0-rest.png`: no hover
- `state-1-offer.png`, `state-2-workbook.png`, `state-3-masterclass.png`, `state-4-testplan.png`: one item hovered each

`hover-demo.html` is a working demo. Open it in Chrome to see the motion. It is a reference only, not the finished section.

## Why 4 separate images
One flat image can't do this: each item has to move on its own. So the bundle is cut into 4 transparent images (in `images/`). Upload the `.webp` files to GHL Media. The `.png` copies are backups.

| Item | File | left | top | width |
|---|---|---|---|---|
| One-Line Offer tablet | bundle-offer-tablet.webp | 1.38% | 30.86% | 22.73% |
| Workbook box | bundle-workbook-box.webp | 22.35% | 22.28% | 22.42% |
| Masterclass box | bundle-masterclass-box.webp | 46.71% | 2.88% | 27.32% |
| 5-Person Test Plan tablet | bundle-test-plan-tablet.webp | 75.44% | 27.76% | 23.18% |

The percentages are positions inside a stage box with `aspect-ratio: 2899 / 1387`. Set each image `position:absolute` with these values and it rebuilds the bundle exactly, at any screen width. Stack order, back to front: offer, workbook, masterclass, test plan (z-index 1 to 4).

## How to build it
- Put this in the existing bundle section (`ghl-bundle-section.html`, scoped `#kjb`). The stage replaces the single `IMAGE`. Add 4 image settings to `window.KJB`, one per item.
- Ring: one round element, teal `#2AA7A7` 3px border, soft teal glow inside and outside. It sits above the other items but below the hovered one. Its width is about 1.35 times the hovered item's width. Move it with `left`/`top` transitions of about 0.45s.
- Hovered item: `transform: translateY(-4%) scale(1.07)`, a soft drop shadow, and the highest z-index. Transition about 0.35s.
- JavaScript: on `mouseenter` of each item, set the ring's left, top and width to that item's centre and size, then show the ring. On `mouseleave` of the stage, hide the ring.
- Phones have no hover. On a tap, do the same as hover. With no tap, show no ring and keep the bundle still.
- Respect `prefers-reduced-motion`: no lift and no sliding, just show the ring.
- Colours: Karl's palette only (teal `#2AA7A7` / `#1E8E8E`, midnight, cream `#F6F1E6` background). No red.

## Optional extra
Show a small label under the bundle that changes with the hovered item, using the 4 item cards' text that is already in the section.
