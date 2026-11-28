# Post-Deployment Checklist

**Site:** https://assesadouglas.github.io/  
**Branch:** `main` (deployed)  
**Target:** GitHub Pages from `main`  
**Companion report:** `SEO-IMPLEMENTATION-REPORT.md`

> This checklist was prepared by an AI agent (OpenHands) on behalf of Douglas Assesa.

> **Status, 28 November 2026:** the site is deployed and GTM version 2 is published. Items marked `[x]` were verified by HTTP, API or network tests. Unchecked items still need a human in Search Console, the GTM/GA4 UI, or the enquiry inbox.

Use this to record the post-deployment checks. The site is static; there is no database or server migration.

---

## 0. Before merge

- [ ] Review the PR diff and confirm there are no secrets, credentials or personal data.
- [x] Confirm `main` is the current live branch and no unrelated commits are included.
- [x] Confirm the Search Console verification file `google49739379e0105e77.html` is still present.
- [x] Create the GTM triggers/tags listed in section 6 (published as GTM version 2 on 28 November 2026).
- [x] Confirm access to GA4 property `563226984` / measurement ID `G-R07KSHHPVJ`.
- [ ] Confirm access to the enquiry endpoint `https://computer.co.ke/portfolio-enquiry.php` for the delivery test.

---

## 1. Merge and deploy

- [x] Merge the PR into `main`.
- [x] Confirm GitHub Pages runs from `main` and the build succeeds.
- [x] Wait for the Pages deployment and HTTPS certificate to be active.
- [x] Confirm `.nojekyll` exists at the site root.
- [x] Confirm `google49739379e0105e77.html` returns 200 and contains the verification line.
- [x] Hard-refresh the homepage and check that the new homepage title and service cards are live.

---

## 2. URL, status and redirect checks

- [x] `/` returns 200.
- [x] `/erp-software-kenya/` returns 200.
- [x] `/cooperative-management-software-kenya/` returns 200.
- [x] `/farm-management-software-kenya/` returns 200.
- [x] `/agricultural-weighing-software-kenya/` returns 200.
- [x] `/fleet-management-software-kenya/` returns 200.
- [x] `/property-management-software-kenya/` returns 200.
- [x] `/client-portal-development-kenya/` returns 200.
- [x] `/mpesa-api-integration-kenya/` returns 200.
- [x] `/business-process-automation-kenya/` returns 200.
- [x] `/sitemap.xml` returns 200 and lists exactly ten URLs.
- [x] `/robots.txt` returns 200 and contains the sitemap directive.
- [x] A non-slash service URL (for example `/erp-software-kenya`) returns 301 to the slash version.
- [x] An unknown URL returns 404 and displays `404.html`.
- [x] `/404.html` is `noindex,follow` and has no canonical.
- [x] All ten indexable pages have one canonical each, matching the live URL.
- [x] All ten indexable pages have `index,follow` robots meta.

---

## 3. Search Console

- [ ] Open the verified property for `assesadouglas.github.io`.
- [ ] Submit `https://assesadouglas.github.io/sitemap.xml`.
- [ ] Request indexing for the homepage and the nine service pages.
- [ ] Check the Page indexing report after 48–72 hours.
- [ ] Check for manual actions, security issues and mobile usability issues.
- [ ] Confirm the verification file remains valid.
- [ ] Check Core Web Vitals after 28 days.

---

## 4. GTM and GA4

- [x] Open container `GTM-NJLGJNVT`.
- [x] Confirm GA4 configuration uses measurement ID `G-R07KSHHPVJ`.
- [x] Confirm enhanced measurement is enabled for page views, outbound clicks and form interactions.
- [x] Create Data Layer Variables for the parameters in `SEO-IMPLEMENTATION-REPORT.md`.
- [x] Create Custom Event triggers for:
  - `cta_click`
  - `service_click`
  - `generate_lead`
  - `enquiry_form_start`
  - `enquiry_form_submit`
  - `enquiry_form_validation_error`
  - `enquiry_form_error`
  - `enquiry_form_fallback_email`
  - `404_view`
- [x] Create GA4 Event tags for each event, using the parameter mapping in the report.
- [x] Mark `generate_lead` as a key event/conversion in GA4.
- [ ] Use GTM Preview on the live site.
- [ ] Click a navigation CTA and confirm `cta_click` with `service_page`.
- [ ] Click a homepage service card or a related card and confirm `service_click`.
- [ ] Trigger form validation and confirm `enquiry_form_validation_error`.
- [ ] Submit a controlled test enquiry and confirm `enquiry_form_submit` and `generate_lead`.
- [x] Visit an unknown URL and confirm `404_view`.
- [x] Confirm no event contains a name, email, phone or message.
- [x] Publish the container.
- [ ] Check GA4 Realtime for the events.
- [x] Confirm automatic `form_start`/`form_submit` are not duplicated by the custom `enquiry_*` events.

> `form_start` and `form_submit` are already emitted by GA4 enhanced measurement. The custom events are prefixed `enquiry_` to keep them distinct.

**Verified on 28 November 2026:** `versions:live` reports 10 tags / 9 triggers / 14 variables; the public `gtm.js` serves all 9 `__gaawe` tags. A controlled `cta_click` and `generate_lead` hit reached GA4 with the mapped parameters, and a live `404_view` hit reached GA4 with `referrer_host=direct` and the path in GA4's automatic `dp`. The live-site `page_view` hit was also confirmed.

**Still manual:** GTM Preview, GA4 Realtime, a real CTA/service-card click, form validation, and a controlled enquiry submission. gtag.js drops a custom `page_path` parameter, so use GA4's automatic `dp` for 404 path reporting.

---

## 5. Functional checks

### Navigation

- [ ] At 320/375/390 px, the hamburger opens and closes.
- [ ] The grouped service links are visible and the menu scrolls.
- [ ] The first link receives focus; Escape closes the menu and returns focus to the toggle.
- [ ] The homepage fixed CTA is hidden while the menu is open.
- [ ] At 1024/1440 px, the desktop navigation is visible and the hamburger is hidden.

### Enquiry form

- [ ] Submit an empty form and confirm the browser validation appears.
- [ ] Submit a controlled test enquiry marked `TEST — ignore`.
- [ ] Confirm the success message appears and the button is re-enabled.
- [ ] Confirm the enquiry arrives at the destination inbox/endpoint.
- [ ] Confirm `generate_lead` appears in GA4 Realtime.
- [ ] Remove or ignore the test record.
- [ ] Check the honeypot does not block legitimate submissions.
- [ ] Confirm error states show the email/WhatsApp fallback.

### Contact routes

- [ ] WhatsApp link opens with the prefilled message.
- [ ] Phone reveal shows the number and WhatsApp link.
- [ ] Email link opens the mail client.
- [ ] FlitTrak trial link opens `https://fleet.computer.co.ke/signup.php`.
- [ ] 404 recovery links open the correct service pages.

### Browser console

- [ ] No JavaScript errors on the homepage, a service page and the 404.
- [ ] No failed local asset requests.

---

## 6. Content and SEO spot checks

- [ ] Rich Results Test passes for the homepage and each service page.
- [ ] FAQ schema matches the visible FAQ text.
- [ ] Breadcrumb schema has two items and the correct URLs.
- [ ] Canonical, `og:url` and sitemap URL match on every page.
- [ ] Facebook, LinkedIn and Twitter/X previews use the 1200×630 image.
- [ ] `og:image:alt` and `twitter:image:alt` are present.
- [ ] All ten pages have unique titles and descriptions.
- [ ] Internal links resolve; no accidental 404s.
- [ ] `robots.txt` does not block CSS, JS, images or the verification file.
- [ ] `robots.txt` does block the internal research `.md`/`.csv` files.
- [ ] `404.html` is not in the sitemap.
- [ ] PageSpeed/Lighthouse mobile and desktop checks are recorded.
- [ ] LCP, CLS and INP are within acceptable ranges on mobile.
- [ ] No content images are missing alt text (there are no content images).

---

## 7. First 30 days

- [ ] Check Search Console impressions, clicks, CTR and average position by page and query.
- [ ] Check GA4 page views and engagement for each service page.
- [ ] Check `cta_click`, `service_click`, `generate_lead` and form error events.
- [ ] Review `404_view` and fix broken inbound links.
- [ ] Confirm form delivery and spam handling.
- [ ] Check index coverage and canonical warnings.
- [ ] Compare query demand with page titles/FAQs and adjust for CTR.
- [ ] Add case studies, photos or client proof only where permission exists.
- [ ] Consider Google Business Profile, citations and Kenyan-specific guides.
- [ ] Recheck Core Web Vitals after 28 days.

---

## 8. Rollback

- [ ] If the deployment breaks the site, revert the merge commit on `main`.
- [ ] Wait for GitHub Pages to redeploy the previous version.
- [ ] Confirm the homepage, service pages and form are back.
- [ ] Keep the feature branch for fixes.
- [ ] Do not delete the Search Console verification file or the GTM container.
- [ ] There is no database or server rollback required.

---

## 9. Sign-off

- [x] Deployment checked by: OpenHands automated HTTP/API/network checks
- [x] Date: 28 November 2026
- [x] GTM published by: Douglas Assesa (GTM UI)
- [ ] Search Console sitemap submitted: not yet
- [ ] Test enquiry confirmed: not yet
- [x] Notes: GTM version 2 published; `404_view` path is available as GA4 automatic `dp`; a custom `page_path` is dropped by gtag.js.
