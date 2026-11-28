# Kenyan SEO Keyword Research - Douglas Assesa

**Prepared:** 28 November 2026  
**Site:** https://assesadouglas.github.io/  
**Market:** Kenya, English-language searches  
**Companion data:** `seo-keywords-kenya.csv`

---

## 1. Executive summary

The strongest defensible opportunity is not generic "software development". It is the intersection of Kenyan operational workflows and Douglas's demonstrated domain experience:

- **Cooperatives and agriculture:** farmer registration, produce collection, weighing, payments and statements. Competition is fragmented and content is thin.
- **Fleet:** steady commercial demand, and Douglas has a live product (FlitTrak at KES 300 per truck) to convert directly.
- **Property and rent:** high-intent local searches, with rent collection and M-Pesa reconciliation under-served.
- **M-Pesa, eTIMS and automation:** buyers already have systems and need integration work, which suits a systems developer better than a generic agency.

Head terms such as `erp software kenya`, `fleet management software kenya` and `property management software kenya` carry the clearest commercial demand but are competitive. The fastest early wins are specific problem phrases: `cooperative management software kenya`, `farmers cooperative management system`, `weighbridge software kenya`, `rent collection software kenya`, `mpesa reconciliation software` and `etims integration kenya`.

**Recommended structure:** the homepage plus **9 service pages**, not 13. Four proposed pages are consolidated because they target the same buyer intent (see Section 10). A separate `/custom-software-development-kenya/` page is deliberately not created: the homepage already targets that term, and a second page would compete with it.

**Do not target:** job, salary, course, internship, free-software, generic global POS/retail, school, hotel, clinic, payroll or accounting terms. They are crowded, off-core or commercially empty (Section 9).

---

## 2. Method, sources and what could not be measured

### Sources used

- **Google autocomplete, Kenya-localised** (`gl=ke`, `hl=en`), queried on 28 November 2026 across three passes: 98 category seeds, 61 problem/price seeds and 45 cooperative/SME seeds. About 204 seed queries produced several hundred unique suggestions.
- **Live site audit** of the repository at commit `54ab15c`: one static page, existing metadata, JSON-LD, pricing, form, WhatsApp and FlitTrak link.
- **Brand signals inside autocomplete** (Odoo, Sage, ACS, SAP, Oracle, Yardi, Zoho, Bluchip) used only as evidence that those brands are searched, not as a ranking audit.
- **Analytics context for later phases:** the site loads GTM container `GTM-NJLGJNVT`; Douglas has confirmed the GA4 property ID `563226984`. No second analytics script will be added. New pages will reuse the existing container and use `dataLayer` events.

### Sources attempted but unavailable

| Source | Result |
|---|---|
| Google Keyword Planner | No Ads account/authentication in this environment |
| Google Search Console performance data | No account access |
| Google Trends | API returned HTTP 429 |
| Google SERP | CAPTCHA block |
| Bing SERP | Returned "no results" to automated requests |
| DuckDuckGo | Bot challenge (HTTP 202) |
| Brave Search | HTTP 429 |
| Ecosia | HTTP 403 |
| Startpage | Page returned but no parseable result links |
| Mojeek | HTTP 403 |
| Tavily web search | Plan usage limit reached (HTTP 432) |

### Consequence

**No search volumes, keyword difficulty scores or ranking positions are reported.** Every demand, difficulty and competitor statement below is qualitative and labelled as such. The autocomplete order is a query-existence signal, not a volume metric. Search-volume columns in the CSV are marked `Not available`.

---

## 3. What the Kenyan autocomplete data shows

### Confirmed Kenya-localised patterns

- **Fleet:** `fleet management software kenya`, `fleet management system kenya`, `vehicle tracking system kenya`, `gps vehicle tracking kenya`, `fleet tracking system nairobi`.
- **Property:** `property management software kenya`, `property management system kenya`, `rental management software kenya`, `rental management system kenya`.
- **ERP:** `erp software kenya`, `erp system kenya`, `business management software kenya`, `inventory management software kenya`, `erp system cost in kenya`.
- **Agriculture:** `farm management software kenya`, `farm management system kenya`, `agrovet management system`.
- **SACCO/cooperatives:** `sacco software kenya`, `best sacco software in kenya`, `sacco management system in kenya`, `cooperative society software price`.
- **Integrations:** `etims integration kenya`, `etims api integration`, `mpesa daraja api integration`, `mpesa stk push integration`.
- **Price intent:** `website development cost kenya`, `erp system cost in kenya`, `gps tracker price in kenya`, `car tracker price in kenya`, `school management system price in kenya`, `pos software price kenya`.

### Problem-based phrasing

Buyers often search by the object they manage, not by the category name:

`software for cooperative society`, `software for farmers`, `software for fleet management`, `software for property management`, `software for rent collection`, `software for stock management`, `software for transport company`, `software for hardware shop`, `software for supermarket`.

This supports using problem-first H2s and FAQ questions, not only category labels.

### Kenyan terminology to use naturally

- **Cooperative society**, not only "cooperative"; **SACCO** where the savings-and-credit model is genuinely supported.
- **Produce collection**, **weighing**, **grading**, **farmer statements**, **buyer orders**, **LPO**.
- **Rent collection**, **arrears**, **statements**, **caretaker**, **units**.
- **M-Pesa**, **Daraja**, **STK Push**, **C2B**, **reconciliation**, **eTIMS**.
- **FlitTrak**, **cost per trip**, **delivery evidence**, **fuel**, **maintenance**.

### Demand caveat

A phrase appearing in autocomplete proves that people search it; it does not prove volume. Conversely, a phrase with no autocomplete result can still be valuable if it is a precise problem phrase with low competition. The scoring model therefore weights commercial intent and differentiation, not autocomplete presence alone.

---

## 4. Scoring model

Each factor is scored 1-5. The weighted score is converted to a 100-point scale.

| Factor | Weight | 1 | 3 | 5 |
|---|---:|---|---|---|

| Commercial intent | 30% | Job/course/free | Research/comparison | Ready to hire or buy |

| Relevance to Douglas's services | 25% | Not offered | Adjacent | Core offer |

| Kenyan search demand | 20% | No signal | Category-level signal | Kenya-localised variants plus price intent |

| Realistic ranking opportunity | 15% | Dominated by global SaaS | Moderate | Low-competition long-tail |

| Strategic differentiation | 10% | Commodity | Some edge | Unique Kenyan/domain advantage |


**Formula:** `(0.30 x CI + 0.25 x Relevance + 0.20 x Demand + 0.15 x Ranking opportunity + 0.10 x Differentiation) x 20`.

`Ranking opportunity` is the inverse of difficulty: 5 means easiest to rank. The CSV also records the difficulty label for readability.

---

## 5. Top 10 primary keywords

One primary keyword per page. These define the page topic and H1, even where a secondary term scores slightly higher because it is easier to rank.

| Keyword | Page | CI | Rel | Demand | Rank opp | Diff | Score | Why this matters |
|---|---|---|---|---|---|---|---|---|
| cooperative management software kenya | /cooperative-management-software-kenya/ | 5 | 5 | 4 | 4 | 5 | 93 | Core domain advantage. Low competition and high differentiation; the page should lead with farmer/member workflows. |
| fleet management software kenya | /fleet-management-software-kenya/ | 5 | 5 | 5 | 3 | 4 | 92 | Strong demand and a live product (FlitTrak at KES 300 per truck). Primary fleet page target. |
| property management software kenya | /property-management-software-kenya/ | 5 | 5 | 5 | 3 | 3 | 90 | Strong head term with clear commercial intent. Consolidate rental and rent collection into this page. |
| weighbridge software kenya | /agricultural-weighing-software-kenya/ | 5 | 5 | 2 | 5 | 5 | 88 | Very low competition, high differentiation. Hardware interfaces must be assessed before promising connectivity. |
| erp software kenya | /erp-software-kenya/ | 5 | 5 | 5 | 2 | 3 | 87 | Head term for the ERP page; strong commercial intent. Compete on custom-fit and Kenyan workflow depth. |
| client portal development kenya | /client-portal-development-kenya/ | 5 | 5 | 3 | 4 | 4 | 87 | Distinct service with low local competition; strong differentiation. |
| custom software development kenya | / | 5 | 5 | 4 | 2 | 4 | 85 | Broadest commercial term; defines the homepage. Competitive head term, so support it with niche proof and links to service pages. |
| mpesa api integration kenya | /mpesa-api-integration-kenya/ | 5 | 5 | 3 | 3 | 4 | 84 | High-value integration service with local regulatory relevance. Lead with Daraja, STK Push, C2B and reconciliation. |
| business process automation kenya | /business-process-automation-kenya/ | 5 | 5 | 3 | 3 | 3 | 82 | Broad automation intent; page should cover approvals, notifications, data entry and integrations. |
| farm management software kenya | /farm-management-software-kenya/ | 4 | 5 | 3 | 3 | 4 | 78 | Distinct from cooperatives: individual/commercial farms. Clear agri intent; moderate competition. |

---

## 6. Top 20 secondary keywords

| Keyword | Page | CI | Rel | Demand | Rank opp | Diff | Score | Why this matters |
|---|---|---|---|---|---|---|---|---|
| farmers cooperative management system | /cooperative-management-software-kenya/ | 5 | 5 | 4 | 5 | 5 | 96 | Exact problem phrasing; strong long-tail potential and low competition. |
| cooperative society software kenya | /cooperative-management-software-kenya/ | 5 | 5 | 3 | 5 | 5 | 92 | Kenyan terminology; use in H1/H2 and FAQ. |
| business management software kenya | /erp-software-kenya/ | 5 | 5 | 5 | 3 | 3 | 90 | Broader buyer phrase; consolidate into the ERP page instead of a separate page. |
| software developers nairobi | / | 5 | 5 | 5 | 2 | 3 | 87 | Nairobi location intent; reinforce the Nairobi/Kenya positioning without creating a separate location page. |
| software development company kenya | / | 5 | 5 | 5 | 2 | 3 | 87 | High commercial intent and strong local autocomplete signal; use as homepage secondary and in the company/approach section. |
| erp system kenya | /erp-software-kenya/ | 5 | 5 | 5 | 2 | 3 | 87 | Near-synonym of the primary; use in H2s and FAQ to capture system phrasing. |
| vehicle tracking software kenya | /fleet-management-software-kenya/ | 5 | 5 | 5 | 2 | 3 | 87 | Software phrasing; strong secondary. |
| vehicle tracking system kenya | /fleet-management-software-kenya/ | 5 | 5 | 4 | 3 | 3 | 86 | Buyer phrasing; use in H2 and FAQ. Do not imply tracking without hardware/data integration. |
| rental management software kenya | /property-management-software-kenya/ | 5 | 5 | 4 | 3 | 3 | 86 | Rental synonym; use in H2 and metadata. Do not create a separate rental page. |
| rent collection software kenya | /property-management-software-kenya/ | 5 | 5 | 3 | 4 | 3 | 85 | Problem-specific; strong section and FAQ. |
| agricultural weighing software kenya | /agricultural-weighing-software-kenya/ | 5 | 5 | 1 | 5 | 5 | 84 | Exact category phrasing; use in title/H2 and FAQ. |
| mpesa daraja api integration | /mpesa-api-integration-kenya/ | 5 | 5 | 3 | 3 | 4 | 84 | Technical buyer phrasing; strong secondary. |
| mpesa stk push integration | /mpesa-api-integration-kenya/ | 5 | 5 | 3 | 3 | 4 | 84 | Specific API workflow; strong section and FAQ. |
| agricultural erp software kenya | /farm-management-software-kenya/ | 5 | 5 | 2 | 4 | 4 | 83 | High-value agri ERP phrasing; use in H2 and metadata. |
| inventory management software kenya | /erp-software-kenya/ | 5 | 4 | 5 | 2 | 3 | 82 | Strong SME demand; use as an ERP section and supporting H2, not a separate page yet. |
| etims integration kenya | /business-process-automation-kenya/ | 5 | 4 | 3 | 4 | 4 | 82 | Regulatory-driven demand; strong secondary and a dedicated section. Confirm technical experience before detailed claims. |
| gps vehicle tracking kenya | /fleet-management-software-kenya/ | 5 | 4 | 4 | 2 | 3 | 78 | GPS phrasing; use carefully and state hardware dependencies. |
| agricultural software kenya | /farm-management-software-kenya/ | 4 | 5 | 2 | 4 | 4 | 77 | Broad category term; supporting secondary. |
| tenant management system kenya | /property-management-software-kenya/ | 4 | 5 | 2 | 4 | 3 | 75 | Tenant module; supporting secondary. |
| document management system kenya | /client-portal-development-kenya/ | 4 | 4 | 4 | 2 | 2 | 70 | Broader and more competitive; use as a supporting section, not the page primary. |

---

## 7. Top 30 long-tail keywords

Ranked by weighted score. These are the early ranking and conversion targets; each maps to a section, H2 or FAQ on the page shown.

| Keyword | Page | CI | Rel | Demand | Rank opp | Diff | Score | Why this matters |
|---|---|---|---|---|---|---|---|---|
| fleet management system kenya | /fleet-management-software-kenya/ | 5 | 5 | 5 | 3 | 4 | 92 | System synonym; use in H2. |
| property management system kenya | /property-management-software-kenya/ | 5 | 5 | 5 | 3 | 3 | 90 | System phrasing; use in H2. |
| cooperative society software price | /cooperative-management-software-kenya/ | 5 | 5 | 2 | 5 | 5 | 88 | Price intent with almost no local content; answer with scope-based pricing. |
| farmer payments management system | /cooperative-management-software-kenya/ | 5 | 5 | 2 | 5 | 5 | 88 | Payment/statement workflow; high differentiation. |
| produce collection software | /cooperative-management-software-kenya/ | 5 | 5 | 2 | 5 | 5 | 88 | Deep domain term with very low competition; use in the produce workflow section. |
| software for rent collection | /property-management-software-kenya/ | 5 | 5 | 3 | 5 | 3 | 88 | Problem-first phrasing; use in H2 and FAQ. |
| fleet tracking system nairobi | /fleet-management-software-kenya/ | 5 | 5 | 3 | 4 | 4 | 87 | Nairobi-local intent; use in body copy, not a separate page. |
| mpesa payment integration for website | /mpesa-api-integration-kenya/ | 5 | 5 | 3 | 4 | 4 | 87 | Website payment intent; supporting section. |
| software developer nairobi | / | 5 | 5 | 4 | 3 | 3 | 86 | Natural singular variant; use in body copy and FAQ, not as a separate page. |
| rental management system kenya | /property-management-software-kenya/ | 5 | 5 | 4 | 3 | 3 | 86 | Rental system phrasing; supporting H2. |
| mpesa reconciliation software | /mpesa-api-integration-kenya/ | 5 | 5 | 2 | 5 | 4 | 86 | High-value problem; use a dedicated section and FAQ. |
| agricultural cooperative software kenya | /cooperative-management-software-kenya/ | 5 | 5 | 2 | 4 | 5 | 85 | Category synonym; supporting phrase. |
| custom software developers kenya | / | 5 | 5 | 3 | 3 | 4 | 84 | Close synonym of the homepage primary; use in body copy to avoid repeating the exact phrase. |
| produce weighing software | /agricultural-weighing-software-kenya/ | 5 | 5 | 1 | 5 | 5 | 84 | Workflow-specific; strong long-tail. |
| customer portal development kenya | /client-portal-development-kenya/ | 5 | 5 | 2 | 4 | 4 | 83 | Synonym; supporting H2. |
| daraja api developers kenya | /mpesa-api-integration-kenya/ | 5 | 5 | 2 | 4 | 4 | 83 | Developer-hiring intent; supporting phrase. |
| mpesa integration developers kenya | /mpesa-api-integration-kenya/ | 5 | 5 | 2 | 4 | 4 | 83 | Hiring intent; supporting phrase. |
| business automation kenya | /business-process-automation-kenya/ | 5 | 5 | 3 | 3 | 3 | 82 | Synonym of the primary; supporting H2. |
| etims api integration | /business-process-automation-kenya/ | 5 | 4 | 3 | 4 | 4 | 82 | Technical compliance phrase; supporting H2. |
| stock management software kenya | /erp-software-kenya/ | 5 | 4 | 4 | 3 | 3 | 81 | Inventory synonym; use in the inventory section. |
| cooperative society management system | /cooperative-management-software-kenya/ | 4 | 5 | 3 | 4 | 4 | 81 | Long-tail variant; supporting section. |
| farmer registration system | /cooperative-management-software-kenya/ | 4 | 5 | 3 | 4 | 4 | 81 | First workflow in the cooperative system; strong feature-page section. |
| payment integration developers kenya | /mpesa-api-integration-kenya/ | 5 | 5 | 2 | 4 | 3 | 81 | Broader payments phrasing; supporting only. |
| api integration services kenya | /business-process-automation-kenya/ | 5 | 5 | 2 | 4 | 3 | 81 | Integration service phrasing; supporting section. |
| business management system kenya | /erp-software-kenya/ | 4 | 5 | 4 | 3 | 3 | 80 | System phrasing; supporting H2. |
| erp system cost in kenya | /erp-software-kenya/ | 5 | 4 | 3 | 4 | 3 | 80 | Price intent; answer with the existing KES rate-card bands and a clear scope note. |
| apartment management software kenya | /property-management-software-kenya/ | 5 | 4 | 3 | 4 | 3 | 80 | Apartment-specific intent; use as an example/section. |
| property management software price kenya | /property-management-software-kenya/ | 5 | 4 | 3 | 4 | 3 | 80 | Price intent; answer with scope-based pricing. |
| mpesa integration cost | /mpesa-api-integration-kenya/ | 5 | 4 | 3 | 4 | 3 | 80 | Price intent; answer with scope-based pricing and Safaricom fees caveat. |
| farm management system kenya | /farm-management-software-kenya/ | 4 | 5 | 3 | 3 | 4 | 78 | System phrasing; use in H2 and FAQ. |

---

## 8. Top five specialist opportunities

| Opportunity | Why it matters | Evidence | Recommended action |
|---|---|---|---|
| SACCO management software | Large Kenyan category with direct autocomplete demand and high commercial value. | 'sacco software kenya', 'best sacco software in kenya', 'sacco management system in kenya' appear in autocomplete. | Confirm Douglas's SACCO/savings-and-loans experience. If confirmed, add a section now and a dedicated page later; if not, do not claim it. |
| Chama and table-banking management | Kenyan-specific group savings model with little dedicated software content. | 'chama management software' and 'chama management system' appear in autocomplete; 'table banking software kenya' is a related query. | Validate demand and budget with two or three groups before investing in a page. Start with an article or a section. |
| Weighbridge and produce-weighing integration | Low competition and a natural extension of cooperative produce workflows. | 'weighbridge software in kenya' and 'weighbridge software kenya' appear; hardware/charges queries are separate. | The weighing page is in the IA; gate its hardware claims on documenting which devices/protocols Douglas can support. Never promise universal connectivity. |
| eTIMS compliance integration | Regulatory deadline creates urgent, high-intent searches from businesses with existing systems. | 'etims integration kenya', 'etims api integration', 'kra etims api integration' appear. | Confirm API experience and current KRA requirements. Add a detailed section on the automation page; consider a dedicated page if Search Console shows demand. |
| Tea, coffee and dairy cooperative verticals | Industry-specific workflows where generic ERP vendors are weak. | 'tea factory management system', 'coffee cooperative software kenya', 'dairy cooperative software kenya', 'milk collection software kenya' appear or are closely related. | Use as examples only where Douglas has genuine sector experience. Do not invent case studies. |

These are not commitments. Each requires Douglas's confirmation of genuine experience before any claim is published.

---

## 9. Keywords to avoid or deprioritise

| Keyword | Category | Why avoid or deprioritise |
|---|---|---|
| car tracker price in kenya | GPS hardware price | Hardware price intent; use only in the fleet FAQ to explain that hardware and subscription are separate. |
| gps tracker price in kenya | GPS hardware price | Hardware price intent; use only in the fleet FAQ, not as a page target. |
| best property management software in kenya | Property | Listicle intent dominated by review sites; use an honest comparison section on the property page instead. |
| hotel management system kenya | Hospitality | Crowded vertical; not a core differentiator. |
| pos system kenya | Retail POS | Crowded off-the-shelf retail category; not Douglas's custom systems positioning. |
| school management system kenya | Education | Crowded vertical with established vendors; not a priority. |
| website development cost kenya | Web design | High demand but off-core (web design, not business systems); answer only in a pricing FAQ if relevant. |
| accounting software kenya | Accounting | Commoditised accounting SaaS; not a custom-build entry point. |
| bulk sms kenya | Commodity | Commodity service; use as an integration feature, not a page target. |
| document submission portal | Document portal | Vague global intent; the client portal page covers this more precisely. |
| odoo erp software kenya businesses | Branded ERP | Brand/partner-dominated; only target if Douglas becomes an Odoo partner. |
| payroll software kenya | Payroll | Commoditised payroll SaaS; no differentiation. |
| software for supermarket | Retail | Generic retail POS intent; not a core segment. |
| weighbridge charges in kenya | Weighbridge service | About weighbridge usage charges, not software; wrong intent. |
| clinic management system kenya | Health | Crowded vertical; not a priority. |
| professional services management software | Professional services | Too broad and not Kenya-specific; use as an example audience only. |
| how much is a weighbridge | Hardware price | Hardware purchase research, not software. Use only as a brief FAQ note if relevant. |
| how much does it cost to start an mpesa | M-Pesa agent | About becoming an M-Pesa agent, not software integration. Wrong intent. |
| free school management system kenya | Education | Free-product intent; no commercial value and off-core. |
| yardi software for property management | Branded property SaaS | Global brand query; no realistic or strategic value. |
| software developer jobs nairobi | Job seeker | Job-seeker intent; no commercial value and would dilute topical relevance. |
| software developer salary kenya | Job seeker | Salary research intent; not a buyer. |

**Rules:** no job/salary/course/internship pages; no free-software positioning; no fake "best of" rankings; no generic global phrases without Kenyan intent; no off-core vertical pages just because they have volume.

---

## 10. Recommended keyword-to-page map

### Final information architecture

| URL | Primary keyword | Secondary keywords | Long-tail examples |
|---|---|---|---|
| / | custom software development kenya | software developers nairobi; software development company kenya | software developer nairobi; custom software developers kenya; bespoke software development kenya; software development services nairobi; business application development kenya |
| /erp-software-kenya/ | erp software kenya | business management software kenya; erp system kenya; inventory management software kenya | stock management software kenya; business management system kenya; erp system cost in kenya; procurement management software kenya; sme management software kenya |
| /cooperative-management-software-kenya/ | cooperative management software kenya | farmers cooperative management system; cooperative society software kenya | cooperative society software price; farmer payments management system; produce collection software; agricultural cooperative software kenya; cooperative society management system |
| /farm-management-software-kenya/ | farm management software kenya | agricultural erp software kenya; agricultural software kenya | farm management system kenya; farm management software price kenya; agribusiness software kenya; agrovet management system; dairy management software kenya |
| /agricultural-weighing-software-kenya/ | weighbridge software kenya | agricultural weighing software kenya | produce weighing software; weighbridge management system |
| /fleet-management-software-kenya/ | fleet management software kenya | vehicle tracking software kenya; vehicle tracking system kenya; gps vehicle tracking kenya | fleet management system kenya; fleet tracking system nairobi; fleet management system price kenya; logistics management software kenya; transport management system kenya |
| /property-management-software-kenya/ | property management software kenya | rental management software kenya; rent collection software kenya; tenant management system kenya | property management system kenya; software for rent collection; rental management system kenya; apartment management software kenya; property management software price kenya |
| /client-portal-development-kenya/ | client portal development kenya | document management system kenya | customer portal development kenya; document workflow automation kenya; client management software kenya |
| /mpesa-api-integration-kenya/ | mpesa api integration kenya | mpesa daraja api integration; mpesa stk push integration | mpesa payment integration for website; mpesa reconciliation software; daraja api developers kenya; mpesa integration developers kenya; payment integration developers kenya |
| /business-process-automation-kenya/ | business process automation kenya | etims integration kenya | business automation kenya; etims api integration; api integration services kenya; etims integration cost; sms gateway integration kenya |

### Consolidation decisions

| Proposed page | Decision | Reason |
|---|---|---|
| `/custom-software-development-kenya/` | **Do not create** | The homepage targets `custom software development kenya`. A second page would cannibalise it. |
| `/business-management-software-kenya/` | Merge into `/erp-software-kenya/` | Same buyer and near-identical intent; the ERP page covers both terms. |
| `/rental-management-software-kenya/` | Merge into `/property-management-software-kenya/` | Rental, rent collection and property management share one buyer and one workflow. |
| `/ai-business-automation-kenya/` | Merge into `/business-process-automation-kenya/` | Search demand is thin; a standalone AI page would be shallow. Use an AI section only where genuine. |
| Inventory and procurement pages | Keep as ERP sections for now | Strong demand but too close to the ERP page; test with Search Console before splitting. |
| SACCO and chama pages | Section first, page later | Adjacent to cooperatives but a different domain; confirm capability and demand first. |

### Internal linking map

- Homepage -> every service page, using descriptive anchor text (the page primary keyword).
- Cooperative -> farm management, agricultural weighing, M-Pesa, automation.
- Farm management -> cooperative, weighing, ERP.
- Fleet -> M-Pesa (fuel/payment reconciliation), automation.
- Property -> M-Pesa (rent collection), client portal.
- M-Pesa -> ERP, automation, client portal.
- Automation -> M-Pesa, ERP, cooperative.
- Every service page -> homepage and contact section. No orphan pages.

---

## 11. Page briefs

### `/`

**Title tag (draft):** Custom Software Development Kenya | ERP & Business Systems  
**H1:** Custom Software Development & Business Systems for Kenyan Organisations  
**Meta description (draft):** Custom software developer in Nairobi, Kenya. I build ERP systems, agricultural and cooperative software, fleet platforms, property systems and M-Pesa integrations.  
**Primary and secondary keywords:** custom software development kenya, software development company kenya, software developers nairobi  
**Sections:** The operational problems that lead to custom software; Systems and services (cards linking to each page); Industry solutions; How development works; Technology and integrations; Indicative pricing; About Douglas; FAQ; Project enquiry  
**Note:** Broad commercial entry point. Keep the existing hero, pricing, form, WhatsApp and FlitTrak link.

### `/erp-software-kenya/`

**Title tag (draft):** ERP Software Kenya | Custom Business Management Systems  
**H1:** ERP Software and Business Management Systems for Kenyan Organisations  
**Meta description (draft):** Custom ERP software in Kenya for inventory, procurement, sales, finance records and reporting. Built around your workflows, with M-Pesa and SMS integration.  
**Primary and secondary keywords:** erp software kenya, erp system kenya, business management software kenya, inventory management software kenya  
**Sections:** What an ERP should solve; Modules: inventory, procurement, sales, finance records; Multi-branch and role-based access; M-Pesa, SMS and eTIMS touchpoints; Implementation stages; Indicative cost bands; FAQ  
**Note:** Consolidates the proposed ERP and business-management pages to avoid cannibalisation.

### `/cooperative-management-software-kenya/`

**Title tag (draft):** Cooperative Management Software Kenya | Farmer & Produce Systems  
**H1:** Cooperative Management Software for Kenyan Societies and Unions  
**Meta description (draft):** Manage farmer registration, produce collection, weighing, payments, statements and buyer orders in one cooperative management system built for Kenyan societies.  
**Primary and secondary keywords:** cooperative management software kenya, farmers cooperative management system, cooperative society software kenya  
**Sections:** Farmer and member records; Produce collection, weighing and grading; Input stores and procurement; Farmer payment calculations and statements; Buyer orders and management reports; SACCO and savings-group section (only if capability confirmed); FAQ  
**Note:** Deepest domain advantage. Low competition; do not overstate SACCO capability.

### `/farm-management-software-kenya/`

**Title tag (draft):** Farm Management Software Kenya | Agricultural ERP  
**H1:** Farm Management Software and Agricultural ERP for Kenyan Farms  
**Meta description (draft):** Farm management software for Kenyan farms and agribusinesses: crop and livestock records, inputs, labour, produce, costs and profitability reporting.  
**Primary and secondary keywords:** farm management software kenya, agricultural erp software kenya, agricultural software kenya  
**Sections:** Crop and livestock records; Inputs, labour and machinery costs; Harvest and produce records; Sales and buyer records; Cost per acre/enterprise and profitability; Reporting; FAQ  
**Note:** Distinct from cooperatives: individual and commercial farms, not member societies.

### `/agricultural-weighing-software-kenya/`

**Title tag (draft):** Weighbridge Software Kenya | Produce Weighing Integration  
**H1:** Weighbridge and Produce Weighing Software for Kenyan Cooperatives  
**Meta description (draft):** Connect weighbridge and weighing data to farmer records, produce collection, grading and payment calculations. Hardware interfaces assessed before integration.  
**Primary and secondary keywords:** weighbridge software kenya, agricultural weighing software kenya, produce weighing software  
**Sections:** How weighbridge data enters the system; Hardware and protocol assessment; Produce collection and grading; Farmer payment calculations; Exception handling and audit trail; Reporting; FAQ  
**Note:** Specialist, low-competition page. Never promise direct connectivity without assessing the hardware.

### `/fleet-management-software-kenya/`

**Title tag (draft):** Fleet Management Software Kenya | No-Hardware GPS Tracking  
**H1:** Fleet Management Software Kenya Without Tracking Hardware  
**Meta description (draft):** FlitTrak fleet management software for Kenya: phone-based GPS tracking with no hardware, offline recording, trips, fuel and maintenance. From KES 300 per truck.  
**Primary and secondary keywords:** fleet management software kenya, vehicle tracking system kenya, vehicle tracking software kenya, gps vehicle tracking kenya, no hardware gps tracking kenya, phone based vehicle tracking kenya, offline gps tracking kenya  
**Sections:** Vehicle and driver records; Trips and route visibility; Fuel and maintenance; Delivery evidence; Cost per trip and fleet reporting; Phone-based GPS (no hardware), offline recording and actual vs estimated; FlitTrak subscription at KES 300 per truck; FAQ  
**Note:** Live commercial product. Keep the FlitTrak trial link and be precise about the phone-based trade-off.

### `/property-management-software-kenya/`

**Title tag (draft):** Property Management Software Kenya | Rental & Rent Collection  
**H1:** Property and Rental Management Software for Kenyan Landlords  
**Meta description (draft):** Manage properties, units, tenants, leases, rent schedules, arrears, statements and maintenance requests in one property management system.  
**Primary and secondary keywords:** property management software kenya, rental management software kenya, rent collection software kenya  
**Sections:** Property and unit records; Tenant and lease records; Rent schedules and payment tracking; Arrears and statements; Maintenance requests; Owner/portfolio reporting; M-Pesa reconciliation; FAQ  
**Note:** Consolidates the proposed property and rental pages; they target the same buyer.

### `/client-portal-development-kenya/`

**Title tag (draft):** Client Portal Development Kenya | Document Workflow Systems  
**H1:** Client Portal and Document Workflow Development in Kenya  
**Meta description (draft):** Secure client portals for document uploads, requests, approvals, notifications and audit history, integrated with your existing business systems.  
**Primary and secondary keywords:** client portal development kenya, document management system kenya, customer portal development kenya  
**Sections:** Secure client login and roles; Document upload and categorisation; Requests and checklists; Approvals and comments; Notifications; Document history and audit trail; Admin dashboard; FAQ  
**Note:** Distinct from a generic DMS; focus on the client-facing workflow.

### `/mpesa-api-integration-kenya/`

**Title tag (draft):** M-Pesa API Integration Kenya | Daraja, STK Push & C2B  
**H1:** M-Pesa API Integration for Kenyan Business Systems  
**Meta description (draft):** Integrate Safaricom Daraja APIs for STK Push, C2B payments, confirmations, reconciliation and automatic allocation in your ERP or business system.  
**Primary and secondary keywords:** mpesa api integration kenya, mpesa daraja api integration, mpesa stk push integration  
**Sections:** Daraja API access and credentials; STK Push; C2B and payment confirmations; Transaction references and reconciliation; Automatic allocation in ERP/business systems; Failure handling and support; FAQ  
**Note:** State clearly that integration depends on Safaricom API access, credentials and production approval.

### `/business-process-automation-kenya/`

**Title tag (draft):** Business Process Automation Kenya | M-Pesa, SMS & eTIMS  
**H1:** Business Process Automation and System Integrations in Kenya  
**Meta description (draft):** Automate approvals, notifications, data entry and payments with M-Pesa, SMS, eTIMS and API integrations that connect your existing systems.  
**Primary and secondary keywords:** business process automation kenya, etims integration kenya, api integration services kenya  
**Sections:** Where automation pays back; Approvals and notifications; M-Pesa and payment workflows; SMS and customer communication; eTIMS and compliance touchpoints; API and system integration; AI-assisted workflows (only where genuinely useful); FAQ  
**Note:** Consolidates the proposed automation and AI pages; avoid a thin AI-only page.

---

## 12. Content rules for the build

Every page must answer three questions in the first screen and a half:

1. Does Douglas understand the problem my organisation is experiencing?
2. Can he build a system that addresses it?
3. How do I engage him to discuss the solution?

Additional rules:

- One H1 per page; H2 for major sections; H3 for subordinate topics.
- No paragraph reused across pages. Each page explains a different operational problem.
- Kenya context only where it belongs: KES, M-Pesa, SMS, mobile-first, multi-branch, collection centres, local supply chains, eTIMS.
- No invented clients, testimonials, ratings, certifications, awards or years of experience.
- Hardware-dependent claims (GPS, weighbridge) must state the dependency explicitly.
- Pricing: reuse the existing KES bands; add scope caveats. Do not invent fixed prices.

---

## 13. Limitations and next steps

**Known limitations:**

- No search volumes, difficulty metrics or ranking positions (sources unavailable).
- Competitor observations are limited to autocomplete brand signals; no SERP audit was possible.
- SACCO, chama, eTIMS and weighbridge opportunities depend on Douglas's actual experience and hardware access.

**Recommended next step (Step 3):** finalise the shared landing-page template and build the first two pages (ERP and cooperative), then validate the design and internal links before scaling to the rest. After launch, use Search Console to replace qualitative demand estimates with real impressions, queries and positions.

