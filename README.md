# CyFin website

React 19 + Tailwind CSS 4 + Vite + React Router, built 1:1 from the approved artifact mockup
(https://claude.ai/artifact/SiLb2LGq95oviw8hPPjwmx, version 1796327172-af74).

    npm install
    npm run dev      # local dev
    npm run build    # production build into dist/

Pages: / , /cybersecurity, /security-testing, /compliance, /it-audit, /erp, /finance-mis,
/uae-e-invoicing, /about, /contact

Code map
- src/index.css: design tokens (@theme) and every section style, same values as the mockup
- src/components/site.tsx: header, mobile drawer, footer, Talk to us modal, form, shared section pieces
- src/components/graphics.tsx: radar, timeline, countdown, logo wall, five-corner diagram, venn
- src/pages/*: one component per page

Before launch
- Logos in public/logos: iso, nist, cis, owasp, cvss, pcaob, aicpa match the mockup's files.
  certin.png (Wikimedia Commons) and peppol.png (peppol.org) were sourced separately, so check them against the mockup.
  Logo-use permission still to be confirmed before launch.
- Form: Tally form KplyxV "CyFin - Talk to us" (Tally workspace "Cyces", https://tally.so/r/KplyxV), embedded in the
  Talk to us modal and on /contact (src/components/site.tsx, ContactForm). One page, no logic: Name, Work email, Company,
  "What do you need help with?" dropdown (same 8 options as the mockup). Hidden field `source` = the page it was sent from.
  After submit, Tally shows its own thank-you message in place (no separate thank-you page).
  Submissions land in Tally and notify the Tally account owner by email.
- Hosting with real URLs needs an SPA fallback (all paths serve index.html), e.g. Netlify _redirects.

## Live

- Vercel project `cyfin` (team ragul-s-projects2, account ragul-2783): https://cyfin.vercel.app
- Redeploy after changes: `npx vercel --prod` from this folder.
