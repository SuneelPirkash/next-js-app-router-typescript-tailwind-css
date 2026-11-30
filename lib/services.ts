export type Service = {
  slug: string;
  name: string;
  icon: "web" | "ai" | "app" | "marketing" | "business" | "security";
  summary: string;
  description: string;
  scope: string[];
  tools: string[];
  portfolio: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    name: "Web Development",
    icon: "web",
    summary: "MERN, Next.js, Shopify, WordPress, WooCommerce and custom APIs.",
    description:
      "We design and build fast, search-friendly websites and web applications, from marketing sites to full e-commerce platforms and custom dashboards.",
    scope: [
      "Custom web applications on the MERN stack and Next.js",
      "Shopify, WordPress and WooCommerce stores",
      "REST and GraphQL API design and integration",
      "Performance tuning and Core Web Vitals work",
      "Maintenance and monthly support plans",
    ],
    tools: ["Next.js", "React", "Node.js", "MongoDB", "Shopify", "WordPress"],
    portfolio: ["Bazaar PK", "Shop Nudra", "Dainely", "Smithhönig"],
  },
  {
    slug: "ai-integration-and-automation",
    name: "AI Integration and Automation",
    icon: "ai",
    summary: "LLM integrations, agent workflows, RAG and chatbots.",
    description:
      "We connect large language models and automation to the way your business already works, so repetitive tasks run themselves and your team answers faster.",
    scope: [
      "LLM integration into existing products",
      "Agent workflows that complete multi-step tasks",
      "Retrieval-augmented generation over your own documents",
      "Customer support and sales chatbots",
      "Workflow automation across your business tools",
    ],
    tools: ["OpenAI", "Python", "LangChain", "Vector databases", "Zapier"],
    portfolio: ["Pick Pack Pro", "Daily Cash"],
  },
  {
    slug: "app-development",
    name: "App Development",
    icon: "app",
    summary: "iOS, Android and cross-platform mobile apps.",
    description:
      "From first prototype to store release, we build mobile apps that feel native, load quickly and connect cleanly to your back office.",
    scope: [
      "iOS and Android apps",
      "Cross-platform builds with a single codebase",
      "Backend and API integration",
      "App store submission support",
      "Post-launch updates and monitoring",
    ],
    tools: ["Flutter", "React Native", "Firebase", "Node.js"],
    portfolio: ["Peekaboo", "Daily Cash", "Karvaan Tours"],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    icon: "marketing",
    summary: "SEO, PPC, social media and email marketing.",
    description:
      "We help the right customers find you and come back, with technical SEO, paid campaigns, social content and email programmes tied to measurable goals.",
    scope: [
      "Technical and on-page SEO",
      "PPC campaign set-up and management",
      "Social media content and community management",
      "Email marketing and automation",
      "Analytics, reporting and conversion tracking",
    ],
    tools: ["Google Analytics", "Search Console", "Meta Ads", "Mailchimp"],
    portfolio: ["Vaitour", "Karvaan Tours", "Shop Nudra"],
  },
  {
    slug: "business-development",
    name: "Business Development",
    icon: "business",
    summary: "Upwork account handling and B2B client acquisition.",
    description:
      "We run the growth side for freelancers and agencies: profile management, proposals and outbound B2B acquisition that fill your pipeline.",
    scope: [
      "Upwork profile set-up and account handling",
      "Proposal writing and bidding",
      "B2B lead generation and outreach",
      "Client onboarding and follow-up",
    ],
    tools: ["Upwork", "LinkedIn", "CRM tools"],
    portfolio: ["Upwork profiles"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    icon: "security",
    summary: "Audits, penetration testing and monitoring.",
    description:
      "Security is built into every project and also available on its own: from SSL and firewalls to full penetration testing and ongoing monitoring.",
    scope: [
      "Security audits of sites and applications",
      "Penetration testing and vulnerability reports",
      "SSL, firewall and hardening configuration",
      "Continuous monitoring and incident response advice",
    ],
    tools: ["OWASP methods", "Cloudflare", "Burp Suite"],
    portfolio: ["Bazaar PK", "Pick Pack Pro"],
  },
];

export const moreServices: { name: string; text: string }[] = [
  { name: "UI/UX and Branding", text: "Interface design, design systems and brand identities." },
  { name: "Video Editing", text: "Promotional videos, product demos and social clips." },
  { name: "Enterprise Solutions", text: "Large-scale internal tools, portals and integrations." },
  { name: "Maintenance and Support", text: "Monthly retainers for updates, fixes and monitoring." },
];
