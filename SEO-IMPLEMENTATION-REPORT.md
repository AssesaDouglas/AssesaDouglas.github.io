# Kenyan SEO Implementation Report

**Prepared for:** Douglas Assesa  
**Site:** https://assesadouglas.github.io/  
**Branch:** `main` (deployed)  
**Target:** GitHub Pages from `main`  
**Date:** 28 November 2026

> This report was prepared by an AI agent (OpenHands) on behalf of Douglas Assesa.

---

## 1. Executive summary

The site has been rebuilt around ten indexable pages: a commercial homepage and nine Kenyan service landing pages. Each page has a distinct search intent, unique metadata, breadcrumbs, structured data, a visible FAQ and a clear route to enquiry. The pages are linked from the homepage, the mobile service navigation, related-service cards and the sitemap.

Technical SEO was tightened: the social image was replaced with a correct 1200×630 card, canonical and sitemap URLs were aligned, language and Open Graph metadata were completed, the 404 page was turned into a recovery page, and `.nojekyll` plus a robots policy were added. The Google Search Console verification file was preserved.

Analytics now emits non-PII `dataLayer` events for CTA clicks, service-card clicks, enquiry-form stages, successful leads and 404 views. The GTM container `GTM-NJLGJNVT` is connected to GA4 measurement ID `G-R07KSHHPVJ` (property `563226984`). Container version 2 adds the custom Data Layer variables, triggers and GA4 event tags for those events; it was published on 28 November 2026, and `generate_lead` is registered as a GA4 key event.

A full QA pass covered eleven pages at 320, 375, 390, 768, 1024 and 1440 px: no horizontal overflow, no broken links or assets, no page JavaScript errors, working mobile menus, working form states and valid JSON-LD. No code changes were needed after QA.

**Status:** implementation complete and deployed to `main`. The live site serves the ten pages and the published `GTM-NJLGJNVT` container.

---

## 2. Scope and constraints

### In scope

- Keyword-led page architecture for Kenyan buyers of business systems.
- Homepage commercial copy, internal links and service discovery.
- Nine service landing pages.
- Metadata, canonical, Open Graph, Twitter cards and schema.
- Sitemap, robots, 404, trailing-slash and Search Console preservation.
- GTM/GA4 `dataLayer` events.
- Responsive, link, schema and performance QA.
- Deployment and post-deployment documentation.

### Deliberately out of scope

- Paid advertising, link building, guest posts or directory submissions.
- Google Business Profile setup and review generation.
- Invented case studies, client names, testimonials or performance claims.
- Backend changes to the enquiry endpoint.
- Changes to the live `main` branch outside a reviewed pull request, except the post-deployment GTM cleanup in `d410691`.
- Configuring the GTM container itself was initially out of scope; it was completed after launch (see section 8).

### Constraints and notes

- The site is static HTML on GitHub Pages. There is no CMS, server-side rendering or database.
- The enquiry form posts cross-origin to `https://computer.co.ke/portfolio-enquiry.php`. Live delivery was not tested during QA because that would send a real enquiry; it is a post-deployment check.
- The weighing and M-Pesa pages state real dependencies rather than promising capabilities the site cannot confirm: hardware/protocol access, Safaricom Daraja credentials, production approval and third-party costs. The fleet page states the phone-based trade-off: no tracking hardware, but a phone left behind, switched off or denied location stops visibility.
- The GTM container is configured and published (version 2): 14 Data Layer variables, 9 Custom Event triggers and 9 GA4 Event tags. The repository emits the matching `dataLayer` events.

---

## 3. Page architecture

| # | URL | Primary intent |
|---|---|---|
| 1 | `/` | Custom software development in Kenya; broad commercial entry point |
| 2 | `/erp-software-kenya/` | ERP software / business management system |
| 3 | `/cooperative-management-software-kenya/` | Cooperative management, farmer records and payouts |
| 4 | `/farm-management-software-kenya/` | Farm management software / agricultural ERP |
| 5 | `/agricultural-weighing-software-kenya/` | Weighbridge and produce-weighing software |
| 6 | `/fleet-management-software-kenya/` | Fleet management software, phone-based GPS tracking, no tracking hardware, offline recording, cloud and enterprise fleet |
| 7 | `/property-management-software-kenya/` | Property management, rent collection, arrears and maintenance |
| 8 | `/client-portal-development-kenya/` | Client portal development, document workflows and approvals |
| 9 | `/mpesa-api-integration-kenya/` | M-Pesa API integration, Daraja, STK Push, C2B and reconciliation |
| 10 | `/business-process-automation-kenya/` | Business process automation, M-Pesa/SMS/eTIMS integrations |
| — | `/404.html` | Noindex recovery page with service links and contact routes |

The sitemap contains the ten indexable URLs. The 404 is deliberately excluded and marked `noindex,follow`.

---

## 4. Keyword targeting

| Page | Primary keyword | Supporting terms |
|---|---|---|
| Homepage | custom software development Kenya | software developer Nairobi, systems developer Kenya, business management software Kenya |
| ERP | ERP software Kenya | ERP system Kenya, custom ERP, inventory, procurement, sales, reporting |
| Cooperatives | cooperative management software Kenya | farmer records, produce collection, payouts, society management |
| Farm | farm management software Kenya | agricultural ERP, crop and livestock records, cost per acre, farm inputs |
| Weighing | weighbridge software Kenya | produce weighing software, scale integration, grading, deductions |
| Fleet | fleet management software Kenya | fleet management system, phone-based GPS tracking, no-hardware fleet tracking, offline GPS recording, vehicle tracking system, GPS fleet tracking, commercial fleet software, fleet telematics platform, cloud-based fleet management, enterprise fleet management solutions |
| Property | property management software Kenya | rental management, rent collection, arrears, maintenance, landlord systems |
| Client portal | client portal development Kenya | document workflow, secure uploads, approvals, client accounts |
| M-Pesa | M-Pesa API integration Kenya | Daraja, STK Push, C2B, payment reconciliation, M-Pesa records |
| Automation | business process automation Kenya | workflow automation, SMS, eTIMS, system integration, approvals |

### Consolidation decisions

- GPS, vehicle tracking, telematics and cloud/enterprise fleet terms are consolidated into the fleet page rather than split into thin near-duplicate pages.
- AI-assisted workflows are covered inside the automation page and homepage card. No separate AI page was created because the existing proof and service description do not support a standalone offer.
- Cooperative and farm pages are separate because the buyer, workflow and records differ.
- Weighing is separate from farm/cooperative because weighbridge hardware, scale integration and deductions are a distinct search and sales conversation.

---

## 5. Content and conversion changes

### Homepage

- Title: `Custom Software Development Kenya | Douglas Assesa`.
- Description: 152 characters, focused on ERP, cooperatives, fleet, property, M-Pesa and reporting.
- Hero eyebrow: `Custom software development · Nairobi, Kenya`.
- Six service cards with real destinations:
  - cooperative management
  - FlitTrak fleet management page (trial CTA on the page)
  - ERP
  - property management
  - client portals
  - business automation
- A `Specialist systems` line links farm management, produce weighing, fleet management and M-Pesa integration.
- The mobile menu groups all nine service pages.
- Pricing, the enquiry form, WhatsApp/phone reveal and FlitTrak remain intact.
- The homepage `ProfessionalService` offer catalog lists all nine service URLs.

### Service pages

Each page follows one commercial structure:

1. Breadcrumb and hero with a specific promise.
2. Who it is for.
3. Workflow.
4. What the system records.
5. Kenyan operating context.
6. Delivery process.
7. Indicative pricing / pricing logic.
8. Seven visible FAQs, or eight on the fleet page, with matching `FAQPage` schema.
9. Related systems.
10. Contact band with email and WhatsApp.

The pages avoid generic filler and avoid claims that cannot be supported. The weighing and M-Pesa pages explicitly separate software scope from hardware, Safaricom access, production approval and third-party costs. The fleet page separates phone-based GPS recording from assumptions: no tracking hardware, but no visibility when the phone is off, left behind or denied location.

---

## 6. Technical SEO

### Metadata

- Unique titles and descriptions on all ten indexable pages.
- Titles 49–68 characters; descriptions 139–159 characters.
- Canonical URL = `og:url` = sitemap URL on every indexable page.
- `lang="en-KE"` and `og:locale="en_KE"`.
- Open Graph and Twitter cards complete, including `og:image:type`, `og:image:width/height` and `twitter:image:alt`.
- Social image is now a branded **1200×630** PNG instead of the previous 130×146 image.

### Structured data

- Homepage: `Person`, `ProfessionalService`, `WebSite`, `Service`, `FAQPage`; nine-item offer catalog.
- Service pages: `WebPage`, `BreadcrumbList` (2 items), `Service`, `FAQPage`.
- FAQ schema text matches the visible FAQ text exactly.
- Service URLs match the canonical URLs.
- `@id` values are unique within each graph.

### Crawling and indexing

- `sitemap.xml`: ten public URLs, including `lastmod`.
- `robots.txt`: allows the site and CSS/JS, declares the sitemap, and disallows the internal research `.md`/`.csv` files.
- `404.html`: `noindex,follow`, no canonical, recovery links and contact routes.
- `.nojekyll` added so GitHub Pages serves the static files directly.
- Search Console verification file `google49739379e0105e77.html` preserved and crawlable.
- Non-slash service URLs return `301` to the trailing-slash canonical.
- Unknown paths return `404`; GitHub Pages serves `404.html` for those requests.

### Performance

- Zero content `<img>` elements; the hero artwork is CSS.
- Homepage HTML: ~68 KB; service page HTML: ~28–32 KB; shared CSS: ~16 KB; JS: ~4 KB per file.
- Local test (GTM/GA4 blocked): 6–8 requests, 0 images, DOMContentLoaded 11–16 ms.
- Google Fonts uses `display=swap`; the page has a system-font fallback.

---

## 7. Internal linking

- Homepage links to all nine service pages and the contact form.
- Every service page links to the homepage, contact section and four related services.
- ERP and cooperative pages gained a mobile `More service pages` group and reciprocal related links.
- The homepage mobile menu has nine service links; service pages have seven in the grouped mobile block.
- No indexable page is orphaned; every public URL is in the sitemap and reachable from at least one internal link.
- FlitTrak remains the fleet subscription route; the fleet page explains when a custom build is more appropriate.

---

## 8. Analytics and GTM

### Container and property

- GTM container: `GTM-NJLGJNVT`.
- GA4 measurement ID: `G-R07KSHHPVJ`.
- GA4 property: `563226984`.
- The container has GA4 configuration and enhanced measurement (page views, outbound clicks, form interactions).

### Implemented `dataLayer` events

| Event | Parameters | Where it fires |
|---|---|---|
| `cta_click` | `cta_location`, `cta_text`, `cta_type`, `service_page`, `link_url` | Any element with `data-cta` |
| `service_click` | `service_page`, `service_link_text`, `service_link_url` | Homepage service cards and related-service cards |
| `enquiry_form_start` | `form_name`, `service_page` | First input/change in the enquiry form |
| `enquiry_form_submit` | `form_name`, `interest`, `service_page` | Valid form submission starts |
| `enquiry_form_validation_error` | `form_name`, `service_page` | Native validation failure |
| `enquiry_form_error` | `form_name`, `error_type`, `service_page` | Endpoint returns an error |
| `enquiry_form_fallback_email` | `form_name`, `reason`, `service_page` | Endpoint unavailable or network failure; email fallback opens |
| `generate_lead` | `form_name`, `lead_source`, `interest`, `service_page` | Endpoint confirms success |
| `404_view` | `page_path`, `referrer_host` | 404 page load |

- `assets/tracking.js` is loaded on all ten public pages and the 404.
- The homepage keeps its own inline menu/form JS and loads only `tracking.js`.
- Service pages load `seo.js` for menu/year behaviour and `tracking.js` for events.
- No name, email, phone or message text is sent to `dataLayer`. Tests with fake values confirmed no PII.
- Custom form events are prefixed `enquiry_` to avoid colliding with GA4 enhanced measurement's automatic `form_start`/`form_submit`.

> `gtag.js` drops a custom `page_path` parameter. The 404 path is still available as GA4's automatic `dp` (`document path`).

### GTM configuration (published)

Container version **2 — “Add GA4 event tags, custom event triggers, and Data Layer variables”** was published on 28 November 2026. It contains:

- 14 Data Layer variables: `DLV_cta_location`, `DLV_cta_text`, `DLV_cta_type`, `DLV_service_page`, `DLV_link_url`, `DLV_service_link_text`, `DLV_service_link_url`, `DLV_form_name`, `DLV_lead_source`, `DLV_interest`, `DLV_error_type`, `DLV_reason`, `DLV_page_path`, `DLV_referrer_host`.
- 9 Custom Event triggers, one per event name.
- 9 GA4 Event tags targeting `G-R07KSHHPVJ`, with the parameter mapping below.
- The GA4 configuration tag and enhanced measurement were left in place.

`generate_lead` is registered as a GA4 key event/conversion in property `563226984`. Leave `form_start`/`form_submit` to enhanced measurement; the custom `enquiry_form_*` events are separate.

Published tags:

| GA4 event | Trigger | Parameters |
|---|---|---|
| `cta_click` | Custom Event `cta_click` | `cta_location`, `cta_text`, `cta_type`, `service_page`, `link_url` |
| `service_click` | Custom Event `service_click` | `service_page`, `service_link_text`, `service_link_url` |
| `generate_lead` | Custom Event `generate_lead` | `form_name`, `lead_source`, `interest`, `service_page` |
| `enquiry_form_start` | Custom Event `enquiry_form_start` | `form_name`, `service_page` |
| `enquiry_form_submit` | Custom Event `enquiry_form_submit` | `form_name`, `interest`, `service_page` |
| `enquiry_form_validation_error` | Custom Event `enquiry_form_validation_error` | `form_name`, `service_page` |
| `enquiry_form_error` | Custom Event `enquiry_form_error` | `form_name`, `error_type`, `service_page` |
| `enquiry_form_fallback_email` | Custom Event `enquiry_form_fallback_email` | `form_name`, `reason`, `service_page` |
| `404_view` | Custom Event `404_view` | `referrer_host`; GA4's automatic `dp` carries the path (gtag.js drops a custom `page_path`) |

### Testing note

The published container was verified in four ways:

- `versions:live` reports 10 tags, 9 triggers and 14 variables; the public `gtm.js` serves all 9 `__gaawe` event tags.
- A headless Chromium run pushed controlled `cta_click` and `generate_lead` events. GA4 received `cta_click` with all five parameters and `generate_lead` with all four; `generate_lead` carried `_c=1`, confirming the key-event setting.
- A live-site run confirmed a `page_view` collect hit for `G-R07KSHHPVJ`.
- A live 404 run confirmed a `404_view` hit with `referrer_host=direct`; the requested path appeared as GA4's automatic `dp`. gtag.js drops a custom `page_path` parameter, so the tag's path mapping is redundant with `dp`.

The test events used `service_page=qa-test-page` and `lead_source=qa_test`, so they can be ignored in Realtime. No name, email, phone or message text was sent. GTM Preview and the GA4 Realtime UI require an interactive Google login, so those UI checks remain manual.

---

## 9. QA results

| Area | Result |
|---|---|
| Pages tested | 11 pages (homepage, 9 services, 404) |
| Widths | 320, 375, 390, 768, 1024, 1440 |
| Horizontal overflow | None at any width |
| H1 | Exactly one on every page |
| Mobile menu | Opens/closes, scrolls, focuses first link, Escape returns focus |
| Mobile group links | 9 homepage, 7 service pages |
| Homepage fixed CTA | Hidden while menu is open |
| Desktop navigation | Visible at 1024/1440; hamburger hidden |
| 404 | No nav by design; no overflow; `404_view` fires |
| Form at 375/1440 | No overflow; success state, button re-enabled, `generate_lead`, no PII |
| Links/anchors/assets | None broken |
| `target="_blank"` | All have `rel="noopener"` |
| HTTP | All pages, assets, robots, sitemap and verification file 200 |
| Non-slash service URLs | 301 to trailing-slash canonical |
| Unknown paths | 404 |
| JSON-LD | All parse; unique `@id`s; FAQ exact; Service URL = canonical; breadcrumbs 2 items |
| Content images | 0 |
| Requests | 6–8 per page (GTM blocked during test) |
| Page errors | None |

The live form endpoint was not exercised. Add a controlled test enquiry after deployment and then ignore/delete the test record.

---

## 10. Deployment

Deployment is complete.

- The feature branch was merged to `main` in `777fb4d`.
- GitHub Pages deployed successfully from `main`.
- `.nojekyll` and `google49739379e0105e77.html` return 200.
- All ten indexable URLs return 200; `/sitemap.xml` lists ten URLs; `/robots.txt` points to the sitemap; non-slash service URLs return 301; unknown URLs return 404 with `404.html`.
- GTM container `GTM-NJLGJNVT` version 2 was published on 28 November 2026.
- The site loads only `GTM-NJLGJNVT`; the unused `GTM-MN5QBKRT` fallback was removed in `d410691`.

Remaining manual checks are in `POST-DEPLOYMENT-CHECKLIST.md`: Search Console submission, a controlled enquiry delivery test, and GTM Preview/GA4 Realtime confirmation.

---

## 11. Limitations and next opportunities

### Limitations

- GTM Preview and GA4 Realtime were not checked from the build environment because they require an interactive Google login; the container was verified through the API and network-level tests.
- The live form endpoint was not tested to avoid sending a real enquiry.
- Search Console submission, indexing and Core Web Vitals monitoring happen after deployment.
- The cooperative page title is 68 characters; it is within the QA limit but may truncate in some SERPs.
- The 1200×630 social image is ~527 KB. It is not loaded by the page, but it is larger than necessary for social crawlers.
- There is no backlink, local citation, Google Business Profile or content-marketing campaign in this scope.
- Weighing and M-Pesa delivery depends on hardware, Safaricom access and third-party approvals. Fleet visibility depends on the driver's phone being present, charged and location-enabled.

### Recommended next opportunities

- Add real case studies and client proof when permission exists.
- Add photos of systems, sites or workflows where useful.
- Publish Kenyan-specific guides that answer informational queries and link to the service pages.
- Build local citations and a Google Business Profile.
- Review Search Console queries after 4–6 weeks and adjust titles/FAQs for CTR.
- Add a controlled form-delivery test to the release process.
- Use GA4 `generate_lead` and service-page engagement to decide which page deserves the next content or paid support.

---

## 12. Commit inventory

| Commit | Work |
|---|---|
| `d7dcbc1` | Kenyan keyword research and page map |
| `0dbe5a1` | ERP and cooperative landing pages, shared template |
| `a131fce` | Homepage commercial optimisation |
| `0e47097` | Farm, weighing, fleet, property, client portal, M-Pesa and automation pages |
| `dd845bc` | Technical SEO, OG image, 404, robots and `.nojekyll` |
| `76ded24` | GTM `dataLayer` events and Search Console preservation |
| `777fb4d` | Merged PR #1: SEO service pages, technical SEO and analytics |
| `7978c93` | Added a temporary GTM-MN5QBKRT fallback container |
| `d410691` | Removed the unused fallback; site uses only GTM-NJLGJNVT |
| `40f692a` | Recorded published GTM version 2 and live checks |
| this fleet-content commit | FlitTrak phone-based, no-hardware fleet page and homepage card |
| this report commit | Implementation report and post-deployment checklist |

**Branch:** `main`  
**Live site:** https://assesadouglas.github.io/  
**GTM:** `GTM-NJLGJNVT`, published version 2 on 28 November 2026.
