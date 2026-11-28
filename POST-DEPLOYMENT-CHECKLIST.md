# Post-Deployment Checklist

**Site:** https://assesadouglas.github.io/  
**Branch:** `seo/kenya-service-pages`  
**Target:** `main`  
**Companion report:** `SEO-IMPLEMENTATION-REPORT.md`

> This checklist was prepared by an AI agent (OpenHands) on behalf of Douglas Assesa.

Use this after the PR is reviewed and ready to merge. The site is static; there is no database or server migration.

---

## 0. Before merge

- [ ] Review the PR diff and confirm there are no secrets, credentials or personal data.
- [ ] Confirm `main` is the current live branch and no unrelated commits are included.
- [ ] Confirm the Search Console verification file `google49739379e0105e77.html` is still present.
- [ ] Create the GTM triggers/tags listed in section 6 (or schedule that work immediately after merge).
- [ ] Confirm access to GA4 property `563226984` / measurement ID `G-R07KSHHPVJ`.
- [ ] Confirm access to the enquiry endpoint `https://computer.co.ke/portfolio-enquiry.php` for the delivery test.

---

## 1. Merge and deploy

- [ ] Merge the PR into `main`.
- [ ] Confirm GitHub Pages runs from `main` and the build succeeds.
- [ ] Wait for the Pages deployment and HTTPS certificate to be active.
- [ ] Confirm `.nojekyll` exists at the site root.
- [ ] Confirm `google49739379e0105e77.html` returns 200 and contains the verification line.
- [ ] Hard-refresh the homepage and check that the new homepage title and service cards are live.

---

## 2. URL, status and redirect checks

- [ ] `/` returns 200.
- [ ] `/erp-software-kenya/` returns 200.
- [ ] `/cooperative-management-software-kenya/` returns 200.
- [ ] `/farm-management-software-kenya/` returns 200.
- [ ] `/agricultural-weighing-software-kenya/` returns 200.
- [ ] `/fleet-management-software-kenya/` returns 200.
- [ ] `/property-management-software-kenya/` returns 200.
- [ ] `/client-portal-development-kenya/` returns 200.
- [ ] `/mpesa-api-integration-kenya/` returns 200.
- [ ] `/business-process-automation-kenya/` returns 200.
- [ ] `/sitemap.xml` returns 200 and lists exactly ten URLs.
- [ ] `/robots.txt` returns 200 and contains the sitemap directive.
- [ ] A non-slash service URL (for example `/erp-software-kenya`) returns 301 to the slash version.
- [ ] An unknown URL returns 404 and displays `404.html`.
- [ ] `/404.html` is `noindex,follow` and has no canonical.
- [ ] All ten indexable pages have one canonical each, matching the live URL.
- [ ] All ten indexable pages have `index,follow` robots meta.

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

- [ ] Open container `GTM-NJLGJNVT`.
- [ ] Confirm GA4 configuration uses measurement ID `G-R07KSHHPVJ`.
- [ ] Confirm enhanced measurement is enabled for page views, outbound clicks and form interactions.
- [ ] Create Data Layer Variables for the parameters in `SEO-IMPLEMENTATION-REPORT.md`.
- [ ] Create Custom Event triggers for:
  - `cta_click`
  - `service_click`
  - `generate_lead`
  - `enquiry_form_start`
  - `enquiry_form_submit`
  - `enquiry_form_validation_error`
  - `enquiry_form_error`
  - `enquiry_form_fallback_email`
  - `404_view`
- [ ] Create GA4 Event tags for each event, using the parameter mapping in the report.
- [ ] Mark `generate_lead` as a key event/conversion in GA4.
- [ ] Use GTM Preview on the live site.
- [ ] Click a navigation CTA and confirm `cta_click` with `service_page`.
- [ ] Click a homepage service card or a related card and confirm `service_click`.
- [ ] Trigger form validation and confirm `enquiry_form_validation_error`.
- [ ] Submit a controlled test enquiry and confirm `enquiry_form_submit` and `generate_lead`.
- [ ] Visit an unknown URL and confirm `404_view`.
- [ ] Confirm no event contains a name, email, phone or message.
- [ ] Publish the container.
- [ ] Check GA4 Realtime for the events.
- [ ] Confirm automatic `form_start`/`form_submit` are not duplicated by the custom `enquiry_*` events.

> `form_start` and `form_submit` are already emitted by GA4 enhanced measurement. The custom events are prefixed `enquiry_` to keep them distinct.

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
- [ ] FlitTrak link opens `https://fleet.computer.co.ke`.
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

- [ ] Deployment checked by: ______________________
- [ ] Date: ______________________
- [ ] GTM published by: ______________________
- [ ] Search Console sitemap submitted: ______________________
- [ ] Test enquiry confirmed: ______________________
- [ ] Notes: ____________________________________________________________
