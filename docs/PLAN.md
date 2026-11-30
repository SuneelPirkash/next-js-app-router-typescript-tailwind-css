# Plan: RathiSoft Innovation Site

## Pre-Requirements Gathering Agent

**PRD**
- Goal: an informational showcase site presenting RathiSoft Innovation's services, process, portfolio and contact routes to clients, partners and investors.
- Audience (from proposal): clients seeking a development partner, partners, investors.
- Language: English only; no RTL.
- Brand: name RathiSoft (RathiSoft Innovation in the proposal). Logo and brand colours: Not provided by the client (need logo file and hex values).
- Services: web development, AI integration and automation, app development, digital marketing, business development, cybersecurity, plus UI/UX and branding, video editing, enterprise, maintenance.
- Pricing: client answered "Development" with no figures. Prices: Not provided by the client. The site will show "Request a quote" until prices are supplied.
- Contact: info@rathisoft.online, WhatsApp +92 348 3510584, rathisoft.online, LinkedIn company page, Hyderabad, Sindh, Pakistan. Hours: 9 to 6; days of week and time zone: Not provided by the client.
- Out of scope: online booking or ordering, accounts, payments, database, backend services, deployment, marketing campaigns.

**Sitemap v1:** Home; Services (plus per-service pages); AI Solutions; Industries; Process; Portfolio; About; Engagement; Partnerships; Contact; FAQ.

**KPI Targets (Proposed target, no baseline provided):**
- Contact-page visits from 15% of sessions
- Enquiry submissions or WhatsApp clicks from 3% of sessions
- Average engaged time above 60 seconds
- Baselines: Not provided by the client

**Risks & Assumptions**
- Assumption: proposal figures (59+ projects, 5+ years, 17+ services, 4.8/5) are client-verified and publishable.
- Assumption: portfolio names may be shown publicly; the proposal is marked Confidential and dated November 2026, so confirm publication rights.
- Risk: the proposal says "Fully remote" while 9 to 6 hours need a time zone.
- Risk: the 4.8/5 rating needs a source.
- Open: form delivery route, logo and colours, pricing.

**User Approval Gate decision:** Go with Changes. Proceed once logo and colours, hours detail and the enquiry delivery route are confirmed.

## Competitor Analysis Agent

**Comparison criteria:** service breadth; AI offering clarity; proof (named case studies, ratings); pricing transparency; engagement models; security offering; response-time promise; site speed and SEO; contact friction.

**Research needed:** no competitor was named by the client. Provide 3 to 5 rival software houses, ideally Pakistan-based and in target markets (UK, USA, Australia, Europe, UAE). Fill the matrix after that.

**Competitor Comparison Matrix:** rows are the criteria above; columns are RathiSoft plus competitors. RathiSoft column from the proposal: 17+ services, AI and cybersecurity practices, five engagement models, 24 to 48 hour replies, NDA on request. Competitor columns: Not provided by the client.

**SWOT (from proposal only)**
- Strengths: broad service mix, AI and security add-ons, named portfolio, flexible engagement models, NDA-ready.
- Weaknesses: no published prices, no logo or colours supplied, 24 to 48 hour reply window, no testimonials quoted.
- Opportunities: AI agents and RAG demand, international clients, white-label partnerships.
- Threats: crowded outsourcing market (competitors to be researched), trust barriers for overseas buyers.

**Differentiation Gap List (to validate against competitors):** pricing transparency, case studies with outcomes, security as an add-on, partnership programme, investor page.

**5 "Where We Win" Recommendations**
1. Lead with combined web, AI, marketing and security under one team.
2. Show named portfolio items with the service each demonstrates.
3. Publish all five engagement models with a "best for" line.
4. Make the 24 to 48 hour reply promise and NDA availability prominent.
5. Give partners a dedicated page (white-label, subcontracting, referrals).

## Feasibility Assessment Agent

**5-Axis Feasibility Report**
- Technical: High. Static content site on Next.js, no backend.
- Content: Medium. Proposal covers most copy; prices, hours detail and testimonials are missing.
- Schedule: Proposed target, a few weeks for MVP; no deadline was provided.
- Budget: Not provided by the client.
- Operational: Medium. Someone must own content updates and the enquiry inbox.

**Budget & Break-Even Estimate:** Not calculable. Required: build budget, hosting cost choice, value per won client, current enquiry rate. Break-even formula once supplied: build cost divided by (extra enquiries per month x close rate x profit per client).

**Phased Scope Roadmap**
- MVP: Home, Services, Contact, About, FAQ, SEO basics, analytics.
- Phase 2: Portfolio, AI Solutions, Industries, Process, Engagement, Partnerships.
- Phase 3: Per-service detail pages, case studies with outcomes, blog or insights (needs client approval).

**Decision:** Go with Changes. Supply logo, colours, hours days and time zone, enquiry route, and pricing policy.

## Risk Analysis Agent

**Scored Risk Register (Likelihood x Impact, 1 to 5)**
| ID | Risk | L | I | Score | Rating |
|---|---|---|---|---|---|
| R1 | Missing logo and colours delay design | 4 | 3 | 12 | Yellow |
| R2 | No pricing, visitors cannot gauge cost | 4 | 3 | 12 | Yellow |
| R3 | Confidential proposal content published without approval | 3 | 4 | 12 | Yellow |
| R4 | Unverified stats (59+, 4.8/5) harm credibility | 3 | 4 | 12 | Yellow |
| R5 | Enquiry form has no delivery route | 4 | 4 | 16 | Red |
| R6 | Portfolio links break or lead to unrelated sites | 3 | 3 | 9 | Yellow |
| R7 | Heavy imagery slows pages | 2 | 3 | 6 | Green |
| R8 | Scope creep into booking, backend or deployment | 2 | 4 | 8 | Green |

**Heat Map:** Red: R5. Yellow: R1, R2, R3, R4, R6. Green: R7, R8.

**Mitigation & Contingency**
- R5: use a mailto and WhatsApp link until a form service is chosen.
- R1: use a neutral palette and swap tokens when brand assets arrive.
- R2: "Request a quote" CTAs.
- R3 and R4: written client sign-off on stats and portfolio names.
- R6: verify each link before launch.
- R7: image optimisation (see Performance).
- R8: change-request rule for out-of-scope work.

**Per-Agent Risk Ownership**
- Pre-Requirements: R1, R2, R3
- Copywriting: R4
- Frontend: R5, R6
- Performance: R7
- QA: R6, R8

## UI / UX Design Agent

**Design tokens (Proposed, replace when brand assets arrive)**
- Colours: primary #0B3D91, accent #00A6A6, ink #0F172A, surface #FFFFFF, muted #F1F5F9, border #E2E8F0.
- Typography: system sans stack; headings 700, body 400; scale 14, 16, 18, 24, 32, 48 px.
- Spacing: 4 px base; 8, 16, 24, 32, 48, 80 px section padding.
- Radius 8 px; max content width 1200 px.

**Page layouts**
- Home: hero (headline, two CTAs), stats strip, six service cards, process steps, tech stack strip, CTA banner.
- Services: intro, card grid, per-service anchors.
- AI Solutions: six capability cards.
- Industries: eight-tile grid.
- Process: four numbered steps.
- Portfolio: filterable grid by service.
- About: snapshot table, two founder cards, strengths grid.
- Engagement: five model cards.
- Partnerships: six cards plus "what we ask of partners".
- Contact: details column plus form.
- FAQ: accordion.

**Component style guide:** buttons (primary, secondary, text link); cards (border, hover lift); accordion; sticky header with mobile menu; footer with contact details; badge for "Retainer", "Turnkey".

**RTL/bilingual variants:** Not applicable. English only; no RTL requested.

## Copywriting Agent

**Home**
- Headline: Engineering scalable digital solutions and AI innovations.
- Sub: We turn complex business requirements into high-performance web, app and marketing platforms.
- Stats (from proposal): 59+ projects completed; 5+ years of experience; 17+ services; 4.8/5 average client rating.
- Services intro: Web, AI, apps, marketing and business development from one remote team.

**Services:** Web Development (MERN, Next.js, Shopify, WordPress, WooCommerce, APIs); AI Integration and Automation (LLM integrations, agent workflows, RAG, chatbots); App Development (iOS, Android, cross-platform); Digital Marketing (SEO, PPC, social, email); Business Development (Upwork account handling, B2B acquisition); Cybersecurity (audits, pen testing, monitoring). Each ends with "Request a quote".

**Process:** Discovery and Planning; Design and Architecture; Agile Development, first sprint within days of sign-off; Launch and Growth.

**About:** RathiSoft Innovation is a Hyderabad-based software house serving clients in Pakistan, the UK, USA, Australia, Europe and the Middle East. Founded by Eshwar Lal (Founder and CEO) and Suneel Pirkash (Co-Founder, CTO and Manager).

**Contact:** Hours: 9 to 6 (days and time zone to be confirmed). Email info@rathisoft.online. WhatsApp +92 348 3510584. Hyderabad, Sindh, Pakistan. Replies within 24 to 48 hours.

**FAQ and microcopy**
- How fast do you reply? Within 24 to 48 hours by WhatsApp, email or your preferred channel.
- Do you sign NDAs? Yes, on request; project details and source code stay private.
- How do you charge? Fixed-price, dedicated team, hourly, monthly support or consulting.
- Can you add security to my project? Yes, from SSL and firewalls to penetration testing.
- Form labels: Name, Email, What do you need?, Send enquiry. Success: "Thanks, we will reply within 24 to 48 hours."

**CTAs:** Request a quote; Start a conversation; Chat on WhatsApp; View our work; Become a partner.

**Trust block:** 59+ projects, 4.8/5 average rating, NDA-ready, remote delivery across multiple regions (all from the proposal; pending client verification).

## SEO & Growth Agent

**Keyword-to-page map (English; volumes not provided):**
- Home: software house Hyderabad, custom software development
- /services: web and app development services
- /ai-solutions: AI integration services, LLM integration
- /services/web-development: Next.js development, Shopify development
- /services/digital-marketing: technical SEO services, PPC management
- /services/cybersecurity: penetration testing services
- /partnerships: white-label development partner
- Research needed: validated keywords and volumes.

**Title + meta plan (Proposed)**
- Home: "RathiSoft Innovation | Web, App and AI Development" / "Hyderabad-based software house building web, mobile, AI and marketing solutions for clients worldwide."
- Services, AI Solutions, Portfolio, About, Contact: pattern "[Page] | RathiSoft Innovation" with a 150 to 160 character description from page copy.

**JSON-LD:** Organization (name, URL rathisoft.online, email, telephone, address, founders, sameAs LinkedIn); WebSite; BreadcrumbList on inner pages; FAQPage on /faq; Service on service pages. No Review or AggregateRating markup until the 4.8/5 source is verified.

**hreflang + sitemap.xml:** hreflang not needed (single English locale; use lang="en"). sitemap.xml lists all routes via app/sitemap.ts; robots.ts references it.

**GA4 + GTM events (Google Analytics is named in the proposal; GTM is an open decision):** cta_click, whatsapp_click, email_click, phone_click, form_submit, portfolio_link_click, faq_expand, scroll_75. Mark form_submit and whatsapp_click as conversions.

## Performance Agent

**Core Web Vitals target sheet (Proposed target, all pages):** LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less on mobile. Home and Portfolio are the heaviest pages; watch hero and grid images.

**Media pipeline:** use next/image with AVIF/WebP, explicit width and height, lazy-load below the fold, priority only on the hero, cap source images at 1600 px wide.

**CDN caching:** static pages generated at build and cached at the edge; hashed assets cached long-term; HTML revalidated on redeploy. The host is an open decision, and deployment is out of scope.

**Load resilience:** a static site needs no application scaling; rely on edge caching. No database, so no scaling plan beyond the CDN. Auto-scaling: Not applicable to this build.

## Frontend Developer Agent

**Structure:** see folder tree. Content lives in /content typed files; pages compose shared components.

**Starter source (excerpt)**
```tsx
// content/site.ts
export const site = {
  name: "RathiSoft Innovation",
  email: "info@rathisoft.online",
  whatsapp: "+92 348 3510584",
  address: "Hyderabad, Sindh, Pakistan",
  hours: "9 to 6",
};
```
```tsx
// app/page.tsx
import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/content/services";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <section className="mx-auto max-w-6xl px-4 py-20 grid gap-6 md:grid-cols-3">
        {services.map((s) => <ServiceCard key={s.slug} {...s} />)}
      </section>
    </>
  );
}
```

**i18n/RTL:** not required. Set `<html lang="en">`; no locale routing.

**Interactive widgets:** FAQ accordion, mobile nav toggle, portfolio filter by service, sticky WhatsApp button. Enquiry form uses a mailto fallback until the delivery route is chosen.

## QA & Consistency Verifier

Nothing has been built or tested yet. All items below are the planned checks.

**Requirements coverage matrix**
- Brand name: planned, Home and Footer
- Services: planned, /services
- Contact and hours: planned, /contact and Footer
- English only: planned, lang="en"
- Informational only: planned, no booking or ordering UI
- Pricing: open (not provided)
- Logo and colours: open (not provided)

**Cross-agent conflict report:** none so far, but two open points: the client answer lists "Development" as the only service while the proposal lists many (resolution: show the full proposal list, confirm with client); the proposal contact page is also the source for all contact details.

**End-to-end flow tests (to run after build):** Home to Services to Contact; WhatsApp link opens chat; mailto opens email; FAQ expands; all nav links resolve. Status: not yet run.

**Responsiveness and accessibility checklist:** 360, 768, 1280 px layouts; keyboard navigation; visible focus; colour contrast 4.5:1; alt text on images; heading order; accordion ARIA states. Status: not yet run.

**Launch decision:** Reject for now (nothing built). Re-evaluate after build, with defects tracked against R5 (form route), R3 and R4 (content approval).
