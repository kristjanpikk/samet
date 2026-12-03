# SAMET website redesign

This project brings together the proposed site architecture and design work for the redesign of [samet.ee](https://samet.ee/).

## Redesign goals and audiences

The initial brief, *SA.MET.ee veebilehe analüüs*, asks the site to present SAMET as a property developer with deep construction experience. SAMET turned 35 in 2026. Its family-business story, long-term partnerships and the people behind its work give that positioning substance.

Use these visitor questions when reviewing a page in Pencil or trying a route in the prototype.

| Visitor | Question the site should answer | Pages to try |
| --- | --- | --- |
| Homebuyer | Which homes are available, and where can I find sales information? | Avaleht → Kinnisvaraarendus |
| Business client | Does SAMET deliver the service I need, and where can I see comparable work? | Ehitus → service page → Projektid |
| Potential partner | Who has SAMET worked with, and whom should I contact? | Ettevõttest, Projektid, Kontakt |
| Prospective employee | What is it like to work here, and are there any openings? | Meeskond → Töö SAMETis |

## Proposed sitemap

- **Avaleht**
- **Ehitus**
  - Peatöövõtt
  - Tehnosüsteemid
  - Tanklad
  - Äripinnad
- **Kinnisvaraarendus**
- **Projektid**
- **Ettevõttest**
  - Uudised
  - Töö SAMETis
- **Meeskond**
- **Kontakt**

Avaleht links directly to Uudised. Both Ettevõttest and Meeskond link to Töö SAMETis for information about working at SAMET and any open roles. All pages share a footer (Jalus) with links and main contact details.

The four service pages under Ehitus are confirmed for this redesign. Use the initial brief for background when reviewing older service names. Keep the Estonian page labels consistent between the sitemap and Pencil so reviewers can follow the same route in both.

## Working in code and Pencil

- **Website prototype.** Run `npm ci` and `npm run dev` from the repository root, then open the URL Vite prints. The homepage lives in [index.html](index.html). Tailwind v4 defines the fonts, colors and type scale in [styles.css](styles.css). Use `site-container` for centered content with 24px gutters and a 1,728px maximum outer width (1,680px of content). Use `full-bleed` for edge-to-edge sections and nest `site-container` inside them when text needs to align. Run `npm run build` to generate the static site in `dist/`.
- **Architecture and content.** Use the [clickable sitemap](https://kristjanpikk.github.io/samet/) to review the hierarchy and each page’s proposed content. For a local preview, run the Vite dev server and open `/sitemap/`. Edit the page tree and outlines in [sitemap/prototype.js](sitemap/prototype.js). Changes to the sitemap folder pushed to main are published through GitHub Pages.
- **Visual design.** Open the local project-root file `SAMET.pen` in Pencil. The landing page design is in the `Home` frame. Pencil and the code prototype can evolve in parallel. When a navigation decision changes in either, carry it into the other and update the tree above. The Pencil file is kept locally.

The prototype uses the Home frame’s imagery, with locally hosted copies in [assets/home](assets/home). News photos are illustrative. Footer links open homepage sections or clickable sitemap outlines while the dedicated pages are in development. The privacy policy outline marks where the approved text will go. The news titles, metrics and footer contact details come from the [current SAMET site](https://samet.ee/).

## Brand

Keep link labels free of arrow icons and arrow characters in the prototype and Pencil designs.

The logo SVG was exported from the header of the `Home` frame in `SAMET.pen`. [SAMET logo](assets/samet-logo.svg)

### Typography

- **Titles** use Blinker Regular (400) and SemiBold (600). [Blinker on Google Fonts](https://fonts.google.com/specimen/Blinker?preview.script=Latn)
- **Body copy and navigation** use Manrope. [Manrope on Google Fonts](https://fonts.google.com/specimen/Manrope)

### Colors

| Color | Hex |
| --- | --- |
| Dark gray | `#323E48` |
| Red | `#A3173E` |
| Beige | `#F2EDE6` |

## Open content decisions

- **Kinnisvaraarendus and Projektid** — Should individual developments and projects open a dedicated page or gallery, or link to their own websites?
- **Ehitus** — Which detailed content blocks belong on the overview and each service page?
- **Uudised** — Would category filters help readers find relevant news?
- **Kontakt** — Contact details are the proposed default. Is a contact form also needed?
