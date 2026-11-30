export type AiSolution = { name: string; text: string };

export const aiSolutions: AiSolution[] = [
  { name: "AI Agents", text: "Autonomous assistants that plan, call your tools and finish multi-step tasks such as lead follow-up or order triage." },
  { name: "LLM Integration", text: "Add language models to your product for drafting, summarising, classification and search, with guardrails and cost controls." },
  { name: "Predictive Analytics", text: "Forecast demand, churn and revenue from your own data with models your team can understand." },
  { name: "Computer Vision", text: "Image and video analysis for inspection, counting, document capture and product recognition." },
  { name: "Natural Language Processing", text: "Sentiment, entity extraction and intent detection across support tickets, reviews and emails." },
  { name: "RAG Systems", text: "Chat with your own documents: retrieval-augmented answers with sources, kept private to your business." },
];

export type Industry = { name: string; useCase: string };

export const industries: Industry[] = [
  { name: "E-commerce and Retail", useCase: "Product recommendations, demand forecasting and shopping assistants." },
  { name: "Travel and Tourism", useCase: "Itinerary planning chatbots and dynamic package pricing." },
  { name: "Healthcare", useCase: "Appointment triage, records summarisation and patient reminders." },
  { name: "Education", useCase: "Tutoring assistants and automated assessment feedback." },
  { name: "Finance and Fintech", useCase: "Fraud flags, expense categorisation and cash-flow forecasts." },
  { name: "Logistics and Supply Chain", useCase: "Route planning, parcel tracking updates and inventory prediction." },
  { name: "Real Estate", useCase: "Listing descriptions, lead qualification and valuation support." },
  { name: "Food and Hospitality", useCase: "Order automation, review analysis and staffing forecasts." },
];

export type ProcessStep = { n: string; name: string; text: string; points: string[] };

export const processSteps: ProcessStep[] = [
  {
    n: "01",
    name: "Discovery and Planning",
    text: "We listen first. Workshops and short calls turn your goals into a clear scope, timeline and plan.",
    points: ["Requirements workshop", "Scope and milestones", "Technology recommendation"],
  },
  {
    n: "02",
    name: "Design and Architecture",
    text: "Wireframes, visual design and a technical blueprint that you approve before any code is written.",
    points: ["Wireframes and UI design", "System architecture", "Clickable prototype"],
  },
  {
    n: "03",
    name: "Agile Development",
    text: "Work is delivered in short sprints, with the first sprint within days of sign-off and regular demos.",
    points: ["Sprint demos", "Code reviews and testing", "Shared progress board"],
  },
  {
    n: "04",
    name: "Launch and Growth",
    text: "We release, monitor and keep improving with SEO, analytics and monthly support if you want it.",
    points: ["Production release", "Monitoring and fixes", "Growth and optimisation"],
  },
];

export type PortfolioItem = {
  name: string;
  service: string;
  description: string;
};

export const portfolio: PortfolioItem[] = [
  { name: "Vaitour", service: "Digital Marketing", description: "Travel brand site with search-led growth and campaign tracking." },
  { name: "Bazaar PK", service: "Web Development", description: "Multi-vendor marketplace with secure checkout and seller tools." },
  { name: "Shop Nudra", service: "Web Development", description: "Shopify fashion store with fast collections and email flows." },
  { name: "Dainely", service: "Web Development", description: "Content-rich WordPress platform with custom editorial templates." },
  { name: "Peekaboo", service: "App Development", description: "Family mobile app for photo sharing with private circles." },
  { name: "Daily Cash", service: "App Development", description: "Personal finance app with spending insights and reminders." },
  { name: "Smithhönig", service: "Web Development", description: "Brand storefront for a premium honey producer." },
  { name: "Karvaan Tours", service: "Digital Marketing", description: "Tour operator site and booking enquiry funnel with SEO and ads." },
  { name: "Pick Pack Pro", service: "AI Integration and Automation", description: "Warehouse order workflow with automated pick lists and alerts." },
  { name: "Upwork profiles", service: "Business Development", description: "Managed freelancer and agency profiles with proposal handling." },
];

export type EngagementModel = { name: string; bestFor: string; text: string; badge?: string };

export const engagementModels: EngagementModel[] = [
  { name: "Fixed-Price Project", bestFor: "Well-defined scope and a set budget", text: "One agreed price for a clearly specified deliverable, with milestones and a handover.", badge: "Turnkey" },
  { name: "Dedicated Team", bestFor: "Long-running products", text: "Developers and designers who work only on your product, as an extension of your team." },
  { name: "Hourly", bestFor: "Changing requirements", text: "Pay for the hours used, with weekly timesheets and flexible capacity." },
  { name: "Monthly Support", bestFor: "Live products that need care", text: "A retainer for updates, fixes, monitoring and small improvements.", badge: "Retainer" },
  { name: "Consulting", bestFor: "Decisions before building", text: "Architecture reviews, technology advice and AI feasibility assessments." },
];

export type Partnership = { name: string; text: string };

export const partnerships: Partnership[] = [
  { name: "White-Label Development", text: "We build under your brand so you can offer development without hiring a team." },
  { name: "Subcontracting", text: "Overflow capacity for agencies, with NDAs and clear handovers." },
  { name: "Joint Delivery", text: "Share a project end to end, each side owning the work it does best." },
  { name: "Referral Programme", text: "Introduce clients and earn a fee when a project is signed." },
  { name: "Co-Development", text: "Build a product together with shared roadmap and shared upside." },
  { name: "Strategic Alliances", text: "Long-term agreements with agencies and consultancies in your region." },
];

export const partnerAsks: string[] = [
  "A clear brief and a single point of contact",
  "Timely feedback during sprints",
  "Respect for NDAs and confidentiality on both sides",
];

export type Founder = { name: string; role: string; bio: string; initials: string };

export const founders: Founder[] = [
  { name: "Eshwar Lal", role: "Founder and CEO", initials: "EL", bio: "Leads strategy, client relationships and company direction, with a focus on turning business goals into clear delivery plans." },
  { name: "Suneel Pirkash", role: "Co-Founder, CTO and Manager", initials: "SP", bio: "Oversees engineering, architecture and day-to-day delivery, and keeps every project on schedule and secure." },
];

export const strengths: { name: string; text: string }[] = [
  { name: "One team, many skills", text: "Web, AI, apps, marketing and security without juggling vendors." },
  { name: "Clear communication", text: "Replies within 24 to 48 hours through WhatsApp, email or your preferred channel." },
  { name: "NDA-ready", text: "Project details and source code stay private on request." },
  { name: "Remote delivery", text: "Clients across Pakistan, the UK, USA, Australia, Europe and the Middle East." },
  { name: "Flexible models", text: "Five ways to work together, from fixed price to monthly support." },
  { name: "Security built in", text: "From SSL and firewalls to penetration testing, added to any project." },
];

export const snapshot: { label: string; value: string }[] = [
  { label: "Company", value: "RathiSoft Innovation" },
  { label: "Base", value: "Hyderabad, Sindh, Pakistan" },
  { label: "Working style", value: "Fully remote" },
  { label: "Markets", value: "Pakistan, UK, USA, Australia, Europe, Middle East" },
  { label: "Experience", value: "5+ years, 59+ projects, 17+ services" },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  { q: "How fast do you reply?", a: "Within 24 to 48 hours by WhatsApp, email or your preferred channel." },
  { q: "Do you sign NDAs?", a: "Yes, on request. Project details and source code stay private." },
  { q: "How do you charge?", a: "We offer fixed-price, dedicated team, hourly, monthly support or consulting engagements. Request a quote and we will recommend the best fit." },
  { q: "Can you add security to my project?", a: "Yes, from SSL and firewalls to penetration testing and monitoring." },
  { q: "How does a project start?", a: "We begin with a discovery call, agree scope and milestones, and start the first sprint within days of sign-off." },
  { q: "How will we stay in touch during development?", a: "Through your preferred channel, with sprint demos and a shared progress board so you always see where things stand." },
  { q: "Which technologies do you use?", a: "Next.js, React, Node.js, MongoDB, Shopify, WordPress, Flutter and modern AI tooling, chosen to fit your project." },
  { q: "Can you work under our brand?", a: "Yes. White-label and subcontracting arrangements are available. See our partnerships page." },
];
