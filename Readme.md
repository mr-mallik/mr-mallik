# mrmallik.com

Personal site of Gulger Mallik: PhD researcher in explainable AI at the University of Huddersfield and co-founder of Cosmokode.

Built with Next.js 16 (App Router), React 19 and Tailwind CSS 4. The 2027 design is "Editorial Ink": white, Raleway, cobalt accent.

## Where content lives

| Content | Source |
| --- | --- |
| Writing (`/writing`) | CMS One posts of type `blog` |
| Work (`/work`) | CMS One posts of type `project`, plus outcome notes in `lib/content.ts` (`PROJECT_NOTES`) |
| Now strip, recognition, research themes, About timeline | `lib/content.ts` |
| Publications | `data/publications.json` |
| Recommendations | `data/testimonials.json` |
| CV PDF (`/api/resume`) | `data/*.json` |

Pages re-read CMS One every 10 minutes, so publishing a post in CMS One needs no redeploy.
A new CMS One project appears on `/work` straight away; add an entry to `PROJECT_NOTES` to give it an outcome line, filters and a homepage card title.

## Setup

```bash
cp .env.example .env.local   # add CMS_ONE_API_URL and CMS_ONE_API_KEY
npm install
npm run dev
```

## Routes

`/`, `/work`, `/work/[slug]`, `/research`, `/writing`, `/writing/[slug]`, `/about`, `/links` (link-in-bio with contact QR code), `/links/contact.vcf`, `/api/resume`.
Old 2026 URLs (`/projects`, `/blogs`, `/publications`, `/experience`, `/resume`, `/contact`) redirect permanently to their new homes.
