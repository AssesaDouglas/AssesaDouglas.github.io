# Kenyan SEO Implementation Report

**Prepared for:** Douglas Assesa  
**Site:** https://assesadouglas.github.io/  
**Branch:** `seo/kenya-service-pages`  
**Target:** `main` via pull request  
**Date:** 28 November 2026

> This report was prepared by an AI agent (OpenHands) on behalf of Douglas Assesa.

---

## 1. Executive summary

The site has been rebuilt around ten indexable pages: a commercial homepage and nine Kenyan service landing pages. Each page has a distinct search intent, unique metadata, breadcrumbs, structured data, a visible FAQ and a clear route to enquiry. The pages are linked from the homepage, the mobile service navigation, related-service cards and the sitemap.

Technical SEO was tightened: the social image was replaced with a correct 1200×630 card, canonical and sitemap URLs were aligned, language and Open Graph metadata were completed, the 404 page was turned into a recovery page, and `.nojekyll` plus a robots policy were added. The Google Search Console verification file was preserved.

Analytics now emits non-PII `dataLayer` events for CTA clicks, service-card clicks, enquiry-form stages, successful leads and 404 views. The GTM container `GTM-NJLGJNVT` is connected to GA4 measurement ID `G-R07KSHHPVJ` (property `563226984`). The container already has GA4 configuration and enhanced measurement, but the **custom triggers and GA4 event tags for the new events still need to be created in the GTM UI**.

A full QA pass covered eleven pages at 320, 375, 390, 768, 1024 and 1440 px: no horizontal overflow, no broken links or assets, no page JavaScript errors, working mobile menus, working form states and valid JSON-LD. No code changes were needed after QA.

**Status:** implementation complete on the feature branch; PR targets `main`; the branch has not been merged and `main`/the live site are unchanged.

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
- Changes to the live `main` branch outside a reviewed pull request.
- Configuring the GTM container itself (requires account access).

### Constraints and notes

- The site is static HTML on GitHub Pages. There is no CMS, server-side rendering or database.
- The enquiry form posts cross-origin to `https://computer.co.ke/portfolio-enquiry.php`. Live delivery was not tested during QA because that would send a real enquiry; it is a post-deployment check.
- The weighing, fleet and M-Pesa pages state real dependencies rather than promising capabilities the site cannot confirm: hardware/protocol access, Safaricom Daraja credentials, production approval and third-party costs.
- The custom GTM event tags are not configured in the container. The repository can emit `dataLayer` events, but it cannot create GTM triggers or GA4 tags without GTM account access.

---

## 3. Page architecture

| # | URL | Primary intent |
|---|---|---|
| 1 | `/` | Custom software development in Kenya; broad commercial entry point |
| 2 | `/erp-software-kenya/` | ERP software / business management system |
| 3 | `/cooperative-management-software-kenya/` | Cooperative management, farmer records and payouts |
| 4 | `/farm-management-software-kenya/` | Farm management software / agricultural ERP |
| 5 | `/agricultural-weighing-software-kenya/` | Weighbridge and produce-weighing software |
| 6 | `/fleet-management-software-kenya/` | Fleet management software, fleet system, GPS tracking, telematics, cloud and enterprise fleet |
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
| Fleet | fleet management software Kenya | fleet management system, vehicle tracking system, GPS fleet tracking, commercial fleet software, fleet telematics platform, cloud-based fleet management, enterprise fleet management solutions |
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
  - FlitTrak fleet subscription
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
8. Seven visible FAQs with matching `FAQPage` schema.
9. Related systems.
10. Contact band with email and WhatsApp.

The pages avoid generic filler and avoid claims that cannot be supported. The weighing, fleet and M-Pesa pages explicitly separate software scope from hardware, Safaricom access, production approval and third-party costs.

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
- FlitTrak remains the external fleet subscription route; the fleet page explains when a custom build is more appropriate.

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

### GTM setup still required

The container has no custom triggers/tags for `cta_click`, `service_click`, `generate_lead`, `enquiry_form_*` or `404_view` yet. In GTM:

1. Create Data Layer Variables for the parameters above.
2. Create Custom Event triggers for each event name.
3. Create GA4 Event tags using measurement ID `G-R07KSHHPVJ`; map each event name and parameter.
4. Mark `generate_lead` as a key event/conversion in GA4.
5. Leave `form_start`/`form_submit` to enhanced measurement. Use `enquiry_form_start`/`enquiry_form_submit` only if you need the richer parameters.

Suggested tags:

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
| `404_view` | Custom Event `404_view` | `page_path`, `referrer_host` |

### Testing note

GTM and GA4 network requests were blocked during browser tests so no test pageviews or events reached the live property. The form `fetch` was stubbed so no real lead was sent. All events above were verified in `dataLayer`.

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

The branch is `seo/kenya-service-pages`; the PR targets `main`. Do not push directly to `main`.

Recommended order:

1. Review and merge the PR.
2. Wait for the GitHub Pages build from `main`.
3. Check that `.nojekyll` and `google49739379e0105e77.html` are present.
4. Verify all ten URLs, sitemap, robots, 404 and redirects.
5. Create/publish GTM triggers and tags.
6. Submit the sitemap and request indexing in Search Console.
7. Submit a controlled test enquiry and verify delivery.
8. Monitor GA4, Search Console and 404s for 30 days.

See `POST-DEPLOYMENT-CHECKLIST.md` for the detailed checklist.

---

## 11. Limitations and next opportunities

### Limitations

- GTM custom triggers/tags and the GA4 key event are not configured yet.
- The live form endpoint was not tested to avoid sending a real enquiry.
- Search Console submission, indexing and Core Web Vitals monitoring happen after deployment.
- The cooperative page title is 68 characters; it is within the QA limit but may truncate in some SERPs.
- The 1200×630 social image is ~527 KB. It is not loaded by the page, but it is larger than necessary for social crawlers.
- There is no backlink, local citation, Google Business Profile or content-marketing campaign in this scope.
- Weighing, fleet and M-Pesa delivery depends on hardware, Safaricom access and third-party approvals.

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
| this report commit | Implementation report and post-deployment checklist |

**Branch:** `seo/kenya-service-pages`  
**Target:** `main`  
**Live site:** unchanged until the PR is merged.
