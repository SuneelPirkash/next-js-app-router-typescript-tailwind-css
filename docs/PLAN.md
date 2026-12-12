# Plan: SakhiRide Women Scooty Rides

## Pre-Requirements Gathering Agent
**Product Requirements Document (PRD)**
- Product: SakhiRide, a women-only scooty ride-hailing web app. Tagline: "Safe Scooty Rides by Women, for Women". Brand name stays "SakhiRide" (client decision).
- Audience: daily commuters, university students, working women.
- Launch: Hyderabad, Lahore and Karachi together (client decision).
- Pricing model: per-ride pricing only (client decision). Daily passes, student plans and hourly hire are not offered.
- Safety model: strict women-only verification for both riders and captains; no male riders (client decision).
- Contact: single head office (client decision); address and phone are Not provided by the client.
- Core requirements: rider and captain sign-up with verification; ride request and booking; per-ride fare display; live ride view with emergency contact action; ratings; safety reporting; city pages; FAQ; contact form.
- Open inputs needed: fare amounts per city; head office address and phone; verification method details (ID type, selfie check, who reviews); payment methods; supported languages (English only or also Urdu); legal entity name.

**Sitemap v1**
- Public: Home, How It Works, Pricing, Safety, Cities, Become a Captain, About, Contact, FAQ, Terms & Privacy.
- Account: Sign-up, Login, My Account, Book a Ride, Live Ride.

**KPI Targets (Proposed targets, not measured)**
- Rider sign-up to verified conversion: proposed 60%.
- Verified rider to first booking within 14 days: proposed 40%.
- Captain verification turnaround: proposed within 48 hours.
- Safety report first response: proposed within 1 hour.
- Average post-ride rating: proposed 4.5 or higher.
- All proposals need client confirmation; no baseline data provided.

**Risks & Assumptions Register**
- Assumption: women-only enforcement relies on document and selfie verification; exact method is Not provided by the client.
- Assumption: launching three cities at once requires captain supply in each; supply numbers Not provided by the client.
- Risk: verification fraud (shared or borrowed identities).
- Risk: captain shortage in one city delays matching.
- Risk: regulatory requirements for ride-hailing in Pakistan are unconfirmed; client must confirm.
- Risk: fare amounts undefined blocks pricing page content.

**User Approval Gate decision**
- Pending client approval of this PRD. Required before design starts: fare amounts, head office details, verification method, language scope, payment methods.

## UI / UX Design Agent
**Design tokens (colours, typography, spacing)**
- Colour direction (proposal): warm primary (rose or magenta family) for brand, deep neutral for text, soft off-white background, green for verified state, red for emergency. Exact hex values are an open decision pending the client's brand assets (none provided).
- Typography: one humanist sans for UI and headings; an Urdu-capable script font if Urdu is approved. Font choice is an open decision.
- Spacing scale: 4/8/12/16/24/32/48/64 px. Radius: 12 px cards, full-round buttons. Minimum tap target 44 px (mobile-first, as riders use phones).

**Page-by-page section layout**
- Home: hero with women-only promise and Book CTA; three-step how-it-works; three city cards; safety highlights; per-ride pricing teaser; captain recruitment banner; footer with head office details.
- Book: city selector, pickup/drop-off inputs, fare preview, confirm button; verification-required banner if not verified.
- Pricing: single per-ride explainer with per-city fare table (amounts pending).
- Safety: verification steps timeline, in-ride safety features, reporting path.
- Live Ride: status strip, captain card (name, photo, scooty number), emergency button, share-trip action.
- Captain page: eligibility checklist, documents needed, sign-up CTA.
- Contact: form plus single head office block.

**Component style guide**
- Buttons (primary, secondary, danger-emergency); verification badge (pending, verified, rejected); city card; fare card; captain card; stepper; form fields with inline validation; alert banners; rating stars; FAQ accordion.

**RTL/bilingual layout variants**
- Language scope not provided. If Urdu is approved: mirrored layout (RTL) for all pages, mirrored stepper and navigation, Urdu-script font, numerals decision (Western or Urdu-Indic) pending client. If English only, this variant is not built.

## Copywriting Agent
**Full page copy per section (all languages)**
- Language list: English confirmed by the prompt; Urdu Not provided by the client (needs decision).
- Home headline (draft): "Safe Scooty Rides by Women, for Women."
- Subline (draft): "Verified women riders and verified women captains across Hyderabad, Lahore and Karachi."
- How it works (draft): 1) Sign up and verify. 2) Request a scooty ride. 3) Meet your verified captain. 4) Ride and rate.
- Pricing (draft): "Simple per-ride fares. You see the fare before you confirm." Amounts to be inserted once provided.
- Safety (draft): "Every rider and every captain is verified as a woman before taking a single ride."
- Captains (draft): "Earn on your own scooty, riding women who trust you."
- Contact (draft): head office address and phone placeholders marked Not provided by the client.

**FAQ and microcopy**
- FAQs to write: Who can use SakhiRide? How is verification done? Can men ride? How is the fare decided? Which cities are available? How do I become a captain? What if I feel unsafe? How do I report an issue?
- Microcopy: verification pending/approved/rejected messages, empty ride history, fare preview note, emergency button confirmation.

**Calls to action**
- "Book a Ride", "Verify Your Account", "Become a Captain", "See Fares", "Report a Concern".

**Trust and credentials block**
- Women-only policy statement; verification steps summary; head office listing; registration or licence details Not provided by the client (do not invent credentials).

## Marketing Agent
**Brand Positioning Brief**
- Positioning: the safe, women-only way to travel by scooty in Pakistan's three launch cities. Pillars: safety, trust, independence, community. Audience segments: working women, university students, daily commuters.

**Paid Ad Funnel Map (per channel)**
- Channels to evaluate (client has not named any): search, social video, and campus outreach. Funnel: awareness (safety story), consideration (verification explainer), conversion (first ride sign-up), retention (repeat rides). Channel budgets Not provided by the client.

**Email/SMS/WhatsApp Automation Sequences**
- Rider: welcome, verification reminder, verification approved, first-ride nudge, post-ride rating request.
- Captain: application received, documents needed, approved, first-ride tips.
- Channel availability and consent rules to confirm with client.

**Review & Referral System Plan**
- Post-ride rating prompt; referral by invite code between verified riders; captain referral. Reward values Not provided by the client.

**CAC Budget & ROAS Benchmarks**
- No budget, CAC or ROAS data provided. Required: monthly marketing budget, target CAC, average fare. Benchmarks are not stated because none were supplied.

## SEO & Growth Agent
**Keyword-to-page map (all locales)**
- Research required; no keyword data provided. Themes to research: women-only ride service, women scooty rides, safe rides for women, ride service by city (Hyderabad, Lahore, Karachi), become a woman captain.
- Mapping: Home (brand + women-only rides), city pages (city + women rides), Safety (verification and safety), Captains (driver recruitment), FAQ (long-tail questions).

**Per-page title + meta description plan**
- Pattern: "[Page topic] | SakhiRide" with a one-sentence benefit description naming the city where relevant. Final text after keyword research.

**JSON-LD schema specification**
- Organization (head office details pending), WebSite, FAQPage for the FAQ, BreadcrumbList. LocalBusiness only if the client confirms a physical head office address.

**hreflang + sitemap.xml structure**
- English default; Urdu alternates only if approved. sitemap.xml lists public pages only; account, booking and live-ride pages excluded from indexing.

**GA4 + GTM event tracking plan**
- Events: signup_start, signup_complete, verification_submitted, verification_approved, ride_requested, ride_completed, captain_application_start, captain_application_submit, contact_submit, emergency_button_tap. Consent handling to confirm with client.

## Performance Agent
**Core Web Vitals target sheet (per page)**
- Proposed targets: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less on Home, Cities, Safety and Captains pages, measured on mobile. Booking and Live Ride pages prioritise interaction responsiveness. Nothing has been measured.

**Media optimisation pipeline spec**
- Responsive images with modern formats, explicit dimensions, lazy loading below the fold, compressed hero imagery, optimised photos per city.

**CDN caching and cache-invalidation plan**
- Long-cache static assets with versioned filenames; short-cache or no-cache for account, booking and live-ride content; invalidate public pages when fares or copy change. CDN provider is an open decision.

**Load-resilience and auto-scaling plan**
- Expect peak demand at commute hours. Requirements: horizontal scaling for the booking path, graceful degradation if map or location services slow down, rate limits on sign-up and booking. Hosting choice is an open decision.

## Frontend Developer Agent
**Page and component structure**
- Pages: Home, How It Works, Book, Pricing, Safety, Cities, Captains, Sign-up, Login, Account, Live Ride, About, Contact, FAQ, Legal.
- Shared components: header with city selector, footer with head office block, verification badge, fare card, captain card, stepper, form fields, alert banner, FAQ accordion, emergency button.

**Frontend source for the chosen stack**
- Not specified in the prompt. Stack choice is an open decision (framework, styling approach, map service, payment gateway).

**i18n/RTL implementation**
- If Urdu is approved: translation files per locale, direction attribute switching, logical CSS properties for mirroring, Urdu-capable font loading. Otherwise English only.

**Interactive widget implementations**
- Ride request form with city selection and fare preview; verification upload flow with status tracking; live ride status with emergency action; rating widget; FAQ accordion; contact form. Map and location behaviour depends on the unchosen map service.

## QA & Consistency Verifier
**Requirements coverage matrix**
- To verify against the PRD: women-only verification (riders and captains), three cities at launch, per-ride pricing only, single head office, brand name SakhiRide, ride request flow, emergency action, ratings, safety reporting. Status: nothing built or tested yet.

**Cross-agent conflict report**
- Checks to run: no pass, student plan or hourly hire appears anywhere (client chose per-ride only); no male rider path exists; all three cities appear consistently; head office shown as single location; no invented fares or credentials.

**End-to-end flow test results**
- Not run; nothing has been built. Planned flows: sign-up to verification to first booking; captain application to approval; ride request to completion to rating; safety report submission.

**Responsiveness & accessibility checklist**
- Mobile-first layouts, 44 px tap targets, colour contrast, keyboard navigation, form labels and error messages, screen-reader labels on the emergency button, RTL layout if Urdu is approved.

**Launch Approve / Reject decision with defect list**
- Pending. Cannot approve until the build exists and the open inputs (fares, head office details, verification method) are supplied.

## Competitor Analysis Agent
**Competitor Comparison Matrix**
- No competitors named by the client. Research needed: existing ride-hailing and scooty ride services in Hyderabad, Lahore and Karachi, plus any women-focused services. Criteria: women-only policy, verification strictness, vehicle type, fare model, city coverage, safety features, app/web access, ratings and reviews, emergency features.

**SWOT Analysis**
- Strengths (from the brief): women-only model, strict verification, per-ride simplicity, three-city launch. Weaknesses to assess: new brand, captain supply, three-city operational load. Opportunities and Threats require market research; no data provided.

**Differentiation Gap List**
- Gaps to test in research: women-only guarantee, verification depth, scooty-specific service, transparent per-ride fares, in-ride safety tools.

**5 'Where We Win' Recommendations**
- Proposed hypotheses pending research: 1) lead with verified women-only promise; 2) show fare before confirmation; 3) make verification status visible to both parties; 4) one-tap emergency action; 5) city-specific captain community stories.

## Feasibility Assessment Agent
**5-Axis Feasibility Report**
- Technical: feasible for a web app; location, verification and payments are open decisions. Operational: three simultaneous cities need captain onboarding and verification staff in each. Financial: no budget provided. Legal/regulatory: ride-hailing and women-only service requirements in Pakistan to be confirmed by the client. Market: no demand data provided.

**Budget & Break-Even Estimate**
- Not provided by the client. Needed: build budget, monthly operating cost, per-ride fare, platform commission or take rate, expected rides per captain, verification cost per user.

**Phased Scope Roadmap (MVP / Phase 2 / Phase 3)**
- MVP: marketing site, rider and captain sign-up with verification, per-ride booking, live ride with emergency action, ratings, safety reporting, contact. Phase 2: referral programme, notifications, richer safety tools. Phase 3: further cities and features, subject to client decision. Passes, student plans and hourly hire are not planned.

**Go / Go with Changes / No-Go Decision**
- Provisional: Go with Changes, conditional on the client supplying fares, head office details, verification method, regulatory confirmation and captain supply plan for all three cities.

## Risk Analysis Agent
**Scored Risk Register Table**
| Risk | Likelihood | Impact | Score |
|---|---|---|---|
| Verification fraud or identity misuse | Medium | High | High |
| Captain shortage in one or more cities | High | High | High |
| Regulatory non-compliance for ride-hailing | Medium | High | High |
| Safety incident during a ride | Low | Very high | High |
| Fares undefined delaying launch content | High | Medium | Medium |
| Data protection of ID documents and selfies | Medium | High | High |
| Three-city simultaneous launch overload | Medium | Medium | Medium |
All scores are proposed qualitative assessments, not measured.

**Red / Yellow / Green Heat Map**
- Red: verification fraud, captain supply, regulatory compliance, safety incident, document data protection. Yellow: fare definition, three-city launch load. Green: brand naming (settled), single head office (settled).

**Mitigation & Contingency Plan**
- Verification: multi-step checks, manual review, re-verification on report. Supply: pre-launch captain recruitment per city, with a fallback to stagger go-live if a city falls short (client decision). Regulation: legal review before launch. Safety: emergency action, incident escalation path, captain suspension rules. Data: restricted access to verification documents, retention policy.

**Per-Agent Risk Ownership Checklist**
- Pre-Requirements: confirm open inputs. UI/UX: verified-state clarity and emergency prominence. Copywriting: no unverified claims or credentials. Marketing: honest safety messaging. SEO: no misleading claims. Performance: booking path resilience at peak. Frontend: secure upload handling and access control. QA: verify women-only enforcement and per-ride-only pricing. Competitor: validate market claims. Feasibility: budget and regulatory confirmation. Risk: maintain register through launch.
