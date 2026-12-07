# Portfolio synchronization report

Completed 7 December 2026. Changes are local to this repository. Nothing was committed, pushed, or deployed. The working tree was clean before implementation; no other project repository was changed.

## Implemented content

- BUILD uses `featured` to show exactly Dagomart, SolfaNote & OCR, Gentle Park, and Course Recommendation System, in that order. View All Projects leads to all eight approved projects.
- Preserved the four existing project slugs. Added Dagomart, SolfaNote & OCR, Shikder Farm, and Dynamic Order of Payment — FMF.
- Applied the supplied descriptions, features, technology stacks, collaboration notes, and development limitations. SolfaNote and OCR research appear as two components of one project. CRS explicitly describes a rule-based recommendation service whose connection to the application has not been established.
- Detail pages retain the existing dynamic route and editorial styling, hide absent sections, and show only supplied public demos. Project source-code controls are removed. General GitHub profile links remain.
- KidSpark remains Coming soon, with no invented stack, demo, screenshot, or features. Shikder Farm and FMF use the neutral label Project because no deployment/completion status was supplied.
- Added the FMF internship, location, May 2026–June 2026 period, and all five responsibilities to BUILD. Experience and the FMF project detail link to each other.
- Centralized all ten approved development categories and the four expanded security categories. Existing SkillsPanel layout, responsive rules, category interaction, and animations are reused; skill icon presentation is separate from skill data. No skill ratings were added.
- BREAK retains its hero/toolkit/certifications/security-work order. Added WebGoat as a concise learning overview and kept the dedicated security write-ups index. No findings or exploitation results were invented.
- Retained all three security outlines as unpublished records. Slug, category, tag, listing, and static-parameter lookups expose only published work. Direct requests for each hidden outline return 404.
- BREAK receives a page-specific cybersecurity/networking credential list. The global certification records and landing certification content remain unchanged. The NPTEL networking title was checked against the local PDF and its preview; BREAK labels it a course completion certificate. The existing Fortinet NS1 label is retained with Certificate not supplied; its exact title/type cannot be confirmed without the certificate. AWS and IoT entries remain on the landing page and are excluded from BREAK.
- Centralized the approved public contact information and professional title. Corrected LinkedIn and GitHub profile targets, retained Instagram/email/copy-address actions, and added Vadodara, India. No phone number or contact form was added.

## Technical changes and preservation

- Fixed both existing ESLint errors from unescaped apostrophes.
- Replaced the FloatingNavbar link/button nesting with a single animated link, retaining its classes, hover/tap transitions, and active glow. Added current-page/current-section semantics.
- Removed the nested main landmark from the full project collection.
- Added page-specific canonical and Open Graph metadata using `https://andy-manantsoa.vercel.app` and corrected the professional title to Software Developer × Cybersecurity Enthusiast.
- Disabled the existing résumé control while its PDF is absent. The server checks the centralized path at build/render time. To enable it, supply the actual updated PDF at `public/resume/andy-manantsoa-resume.pdf` and rebuild. No replacement résumé was generated. The original button style is reused, with a coming-soon message while disabled.
- Added full-resolution, lossless WebP copies of the four genuine project screenshots. Decoded RGBA pixel buffers match the originals exactly. The four image sources referenced by the application total 5,327,740 bytes instead of 10,452,242 bytes (49.0% smaller); this is a source-file size comparison, not a measured browser transfer reduction. Original PNGs remain intact. Shikder's screenshot was visually inspected and shows the correct farm website.
- No dependencies or design system were changed. Landing components, BUILD/BREAK selector, shared portfolio CSS, SkillsPanel, certification CSS, WebGL code, custom cursor, Reveal helper, global CSS, and BREAK hero remain byte-for-byte unchanged. The only CSS addition gives the disabled résumé control a default cursor. Missing-image card titles use a smaller size on narrow screens to fit the existing card geometry.

## Validation performed

- `npm run lint`: passed, zero errors/warnings.
- `npx tsc --noEmit`: passed.
- `npm run build`: passed, including Next.js TypeScript validation and all 18 generated pages. The initial sandboxed build stalled and was interrupted; the same command passed with local worker/network access. No application change was needed for the retry.
- `git diff --check`: passed.
- 173 HTTP/HTML assertions passed against the existing development server across 20 requested routes. These cover exact project counts/order, all eight detail pages, the FMF experience, category controls, WebGoat, hidden and unknown route 404s, optional-section handling, source-link exclusion, single main landmarks, navigation semantics, page-specific metadata, contact URLs, certificate filtering, and the disabled missing-CV download.
- Before/after rendered landing main text matches exactly after replacing only the approved professional title. The global credential data is also unchanged.
- Production prerender manifest contains eight project detail routes and only the WebGoat write-up. Production contact HTML contains the disabled résumé control and no missing-PDF link.
- Direct data-helper checks confirm all four security records are retained while unpublished outlines are excluded from public slug/category/tag/list lookups.
- All original project PNGs match their Git versions. Four lossless WebP/PNG decoded-pixel comparisons passed. Seventeen preserved component/style files matched their original bytes.

## Verification limits and required assets

Browser access failed because the browser access host is unavailable. Desktop/mobile visual regression, hydration/interaction behavior, responsive appearance, animation/cursor behavior, certificate switching, clipboard behavior, and actual PDF download interaction were not verified in a browser. HTTP and source checks do not establish those outcomes. The supplied live website was also unavailable through the web reader; validation used the local repository/server. Existing project demo destinations were retained as supplied, not independently validated.

Please supply the updated CV PDF, genuine screenshots for Dagomart and SolfaNote & OCR, and the Fortinet certificate for exact title/type verification. FMF can continue using its text fallback; any future screenshot must be redacted and explicitly approved for public display. KidSpark intentionally retains its fallback while coming soon. No substitute images or confidential FMF material were introduced.

No implementation scope deviations were made. Exact Fortinet credential verification and browser visual/interaction checks remain incomplete for the reasons above. A consolidated project audit was not present in this repository; the approved request supplied the content authority.

## Files changed or added

- `public/projects/church.webp`
- `public/projects/crs.webp`
- `public/projects/inventory.webp`
- `public/projects/shikder.webp`
- `src/app/break/page.tsx`
- `src/app/break/writeups/[slug]/page.tsx`
- `src/app/break/writeups/page.tsx`
- `src/app/build/page.tsx`
- `src/app/build/project/[slug]/page.tsx`
- `src/app/build/projects/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/components/break/SecurityWork.tsx`
- `src/components/break/SkillsShowcase.tsx`
- `src/components/build/ExperienceTimeline.tsx`
- `src/components/build/ProjectCard.tsx`
- `src/components/build/ProjectShowcase.tsx`
- `src/components/build/SkillsShowcase.tsx`
- `src/components/certifications/CertificationShowcase.tsx`
- `src/components/contact/Contact.module.css`
- `src/components/contact/ContactHero.tsx`
- `src/components/layout/FloatingNavbar.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/portfolio/skillSections.tsx`
- `src/data/certifications.ts`
- `src/data/contact.ts`
- `src/data/experience.ts`
- `src/data/projects.ts`
- `src/data/skills.ts`
- `src/data/writeups.ts`
- `src/lib/constants.ts`
- `src/lib/metadata.ts`
- `docs/portfolio-sync-report.md` (this report)
