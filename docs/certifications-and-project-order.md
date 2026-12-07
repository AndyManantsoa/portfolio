# Certifications and project ordering update

This follow-up supersedes the certification selection and project listing order described in the initial synchronization report. Changes remain local; nothing was pushed or deployed.

## Changes

- Added `/certifications` with page-specific title, description, canonical URL, and Open Graph metadata. It reuses the existing certification viewer, CSS, animations, and responsive rules.
- The centralized dataset contains six records: the four existing entries plus the two newly supplied Mind Luster course certificates. All six now have valid original PDFs and full-page previews, including the newly supplied Fortinet certificate.
- BREAK selects explicit identifiers in this order: AWS Cloud Practitioner Essentials, Computer Networks And Internet Protocol (NPTEL), Cybersecurity and Cloud Fundamentals 1.0 (Fortinet; identifier `fortinet-ns1`). The capitalization of the NPTEL title matches its original document. No category-based selection is used.
- Landing retains its original four certificate entries and layout. Its existing action now reads View all certifications and opens `/certifications`. The BREAK viewer has the same action using the existing link styling.
- Viewer selection is stored by identifier and resolved against the current page's list, preventing a selection from another collection from displaying a certificate outside the active list. Empty lists are handled safely. Existing selection and preview animations are retained.
- Both BUILD listings use one stable sorting function. It groups projects with valid static-image metadata first, preserves source order within each group, and does not mutate the source data. Next.js validates the imported image files during compilation; blank sources, non-finite dimensions, and non-positive dimensions are treated as unavailable. Card fallbacks use the same validity rule.
- Complete project order: Gentle Park, Course Recommendation System, Shikder Farm, Amodar Church, Dagomart, SolfaNote & OCR, Dynamic Order of Payment — FMF, KidSpark.
- Featured project order: Gentle Park, Course Recommendation System, Dagomart, SolfaNote & OCR. All eight records, the four featured flags, project descriptions, detail pages, card markup/classes, and existing fallback styling are preserved.

## Preview investigation and fixes

- The existing AWS and NPTEL PNG files were present and valid. No capitalization or extension mismatch was found in those configured paths. The AWS preview was only 792×612, limiting its sharpness on larger displays.
- `MERN.pdf` and `WebDev.pdf` were valid, single-page PDFs but were absent from the certification dataset and had no previews. They contain image-based certificate pages without extractable text. The rendered documents were inspected to verify the course titles and issuer. Their titles are MERN Stack series and Link persistency in web development for developers, issued by Mind Luster.
- Generated fresh full-page previews from all six valid PDFs at approximately 2000 pixels wide, preserving each page's proportions. Every generated page was visually inspected, including its edges, title, and footer. Lossless WebP copies preserve the decoded rendered pixels. Original PDFs and PNG previews were left unchanged.
- Static preview imports now derive dimensions from the image files and make missing or invalid imported assets a build error, instead of maintaining separate path and dimension strings.
- The existing viewer retains `object-fit: contain`, its original stage layout, and full-document PDF links. No crop or new image styling was introduced. The image optimizer successfully served each new preview at 640px and 1200px wide.

## Missing or invalid assets

- **Fortinet — resolved:** `Fortinet-NS1.pdf` has been supplied. Its official title is Cybersecurity and Cloud Fundamentals 1.0, and the document identifies it as course completion. The shared entry now has the original PDF link and a 2000×1454 lossless WebP preview. The missing-document notice was removed. Its stable identifier and third position on BREAK are unchanged; no date or credential ID was added.
- **`AWS_Cloud_Foundations.pdf AWS-Certificate.pdf`:** This newly supplied file is zero bytes and cannot be opened as a PDF. It was preserved and is not linked by the application. If a separate Cloud Foundations certificate was intended, supply a valid original file. The existing non-empty `AWS-Certificate.pdf` is valid and continues to provide the Cloud Practitioner Essentials document action.

## Validation

- `npm run lint`: passed.
- `npx tsc --noEmit --incremental false`: passed.
- `npm run build`: passed; 19 pages generated, including `/certifications`.
- `git diff --check`: passed.
- 74 local HTTP/content/asset checks passed. They cover exact certificate counts and order, working document URLs, certification actions, page metadata, project order/counts, single main landmarks, preserved landing text, and original asset/style integrity.
- All five PDF URLs returned valid PDF documents. All five emitted preview URLs and their ten image-optimizer variants returned valid WebP images. All 15 responses were decoded successfully; the optimized variants have the requested 640px/1200px widths.
- Collection checks verified stable ordering, automatic promotion after adding a valid screenshot, rejection of invalid image metadata, source-array immutability, the four featured records, and the eight total records.
- Production output contains the new certifications route and all five preview references.
- Hash comparisons confirmed unchanged original certificate assets, certificate/shared stylesheets, landing hero and selector, background, cursor, navigation, global CSS, and project detail implementation. Project record content and featured flags are unchanged; the only card change is the shared image-validity condition.

Desktop/mobile browser rendering and click-driven certificate switching were not verified. The browser connection is unavailable, and automatic approval review rejected native access to the existing Chrome app because the initial view could expose unrelated signed-in tabs. Chrome layout validation requires the user's explicit approval. Asset checks at two image widths establish image-serving behavior, not responsive browser layout.

## Fortinet follow-up validation

The supplied original PDF was preserved byte-for-byte. Its full rendered page was visually inspected. The shared title and PDF link were checked on the landing page, BREAK, and `/certifications`; BREAK still contains exactly three entries in the approved order and the dedicated viewer contains six. The original PDF URL and original/640px/1200px preview responses were verified. Lint, TypeScript, and production build checks passed again. No viewer, stylesheet, layout, or animation changes were required.

## Files changed or added in this follow-up

- `src/app/certifications/page.tsx`
- `src/app/break/page.tsx`
- `src/components/about/AboutSections.tsx`
- `src/components/certifications/CertificationShowcase.tsx`
- `src/data/certifications.ts`
- `src/data/projects.ts`
- `src/components/build/ProjectGrid.tsx`
- `src/components/build/ProjectShowcase.tsx`
- `src/components/build/ProjectCard.tsx`
- `public/certifications/fortinet-preview.webp`
- `public/certifications/Fortinet-NS1.pdf` (user-supplied original, preserved)
- `public/certifications/aws-preview.webp`
- `public/certifications/nptel-networks-preview.webp`
- `public/certifications/nptel-iot-preview.webp`
- `public/certifications/mern-preview.webp`
- `public/certifications/webdev-preview.webp`
- `docs/certifications-and-project-order.md`

The pre-existing working-tree changes and newly supplied original certificate files were preserved.
