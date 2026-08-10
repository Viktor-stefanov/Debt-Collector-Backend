# Landing hero photo

Drop the landing background photo at `public/hero.jpg` — `PhotoBackdrop` (`src/domains/shared/components/ui/PhotoBackdrop.tsx`) reads that exact path.

Recommended: 2560×1440 or larger, JPEG, under ~400 KB after compression. It is used at `bg-cover bg-center` in both the hero and the closing CTA band, and gets warm-graded (desaturated, gold-tinted, darkened) in CSS — so pick something with simple shapes and strong light/dark structure rather than fine detail or competing colors.

Until the file exists the page renders over a solid noir base instead, so nothing breaks — the photo simply does not appear.
