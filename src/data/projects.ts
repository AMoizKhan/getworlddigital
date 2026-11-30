export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  image: string;
  summary: string;
  services: string[];
  results: string[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "retail-ecommerce-rebuild",
    title: "AI Storefront & Cart Recovery Hub",
    client: "Northline Apparel",
    industry: "Retail",
    image: "/portfolio/case-retail-ai.png",
    summary:
      "Rebuilt a legacy storefront with an integrated AI shopping concierge and WhatsApp cart recovery workflow across desktop, tablet, and mobile.",
    services: ["AI Chatbot", "Email & WhatsApp Automation", "CRM Automation"],
    results: [
      "42% increase in conversion rate",
      "3.1s → 1.4s average page load",
      "28% reduction in cart abandonment",
    ],
    featured: true,
  },
  {
    slug: "fintech-mobile-app",
    title: "Marketplace & Community Mobile App",
    client: "Swappo",
    industry: "Finance",
    image: "/portfolio/case-mobile-swappo.png",
    summary:
      "Designed and launched a cross-platform Flutter mobile app featuring AI swap matching, real-time messaging, map discovery, and instant listings.",
    services: ["Mobile Application", "AI Chatbot", "Custom AI Automation"],
    results: [
      "50K+ downloads in first quarter",
      "4.8★ average app store rating",
      "35% month-over-month active users",
    ],
    featured: true,
  },
  {
    slug: "healthcare-patient-portal",
    title: "Digital Patient Intake & Referral Portal",
    client: "Enduring Hearts Healthcare",
    industry: "Healthcare",
    image: "/portfolio/case-healthcare-intake.png",
    summary:
      "Built an accessible healthcare intake and appointment automation platform with digital referral routing, EHR sync, and automated SMS reminders.",
    services: [
      "Appointment Booking Automation",
      "Customer Support Automation",
      "CRM Automation",
    ],
    results: [
      "60% fewer phone booking calls",
      "98.4% patient satisfaction score",
      "24/7 self-serve intake & routing",
    ],
    featured: true,
  },
  {
    slug: "saas-marketing-site",
    title: "Unified Operations CRM & Predictive Telemetry",
    client: "MetroSync Control",
    industry: "Technology",
    image: "/portfolio/case-crm-metrosync.png",
    summary:
      "Engineered a real-time CRM and AI telemetry operations dashboard with predictive incident alerts, automated dispatch, and executive Slack digests.",
    services: ["CRM Automation", "Custom AI Automation"],
    results: [
      "94.2% real-time prediction accuracy",
      "45% faster incident response times",
      "3,840 auto-scheduled jobs monthly",
    ],
    featured: true,
  },
  {
    slug: "hospitality-brand-refresh",
    title: "Live Event Discovery & WhatsApp Ticketing",
    client: "Zumic Events",
    industry: "Hospitality",
    image: "/portfolio/case-events-zumic.png",
    summary:
      "Delivered a multi-region event discovery and mobile ticketing flow with instant WhatsApp QR pass delivery and automated pre-event reminders.",
    services: ["Email & WhatsApp Automation", "Mobile Application"],
    results: [
      "22% lift in direct ticket conversions",
      "96.8% WhatsApp QR pass open rate",
      "48 active regional venues synced",
    ],
    featured: false,
  },
  {
    slug: "education-lms-platform",
    title: "Automated Recruitment & Consultation Portal",
    client: "Deembase Advisory",
    industry: "Education",
    image: "/portfolio/case-advisory-deembase.png",
    summary:
      "Developed an automated B2B advisory and talent intake portal with AI lead qualification, self-serve advisor scheduling, and HubSpot + Zoom sync.",
    services: [
      "Lead Generation & Follow-up",
      "Appointment Booking Automation",
      "CRM Automation",
    ],
    results: [
      "2.4× qualified consultation bookings",
      "40% reduction in onboarding friction",
      "<45s automated multi-step lead follow-up",
    ],
    featured: false,
  },
  {
    slug: "ai-voice-receptionist-clinic",
    title: "24/7 AI Voice Receptionist & Auto-Booking",
    client: "BrightSmile Clinics",
    industry: "Healthcare",
    image: "/portfolio/case-voice-clinic.png",
    summary:
      "Deployed a natural neural AI voice receptionist that answers incoming clinic calls in 0.6s, books appointments live into the calendar, and texts confirmations.",
    services: [
      "AI Voice Receptionist",
      "Appointment Booking Automation",
      "Customer Support Automation",
    ],
    results: [
      "+48% after-hours bookings captured",
      "0.6s first-ring pickup latency",
      "1,840 monthly calls handled automatically",
    ],
    featured: false,
  },
  {
    slug: "autonomous-invoice-ai-pipeline",
    title: "Autonomous Invoice & Support AI Pipeline",
    client: "Horizon Logistics",
    industry: "Manufacturing",
    image: "/portfolio/case-custom-ai-erp.png",
    summary:
      "Built a private-VPC AI document extraction and support triage pipeline that parses freight invoices and bills of lading directly into billing and Slack.",
    services: ["Custom AI Automation", "Customer Support Automation"],
    results: [
      "32 staff hours saved every week",
      "99.6% structured field extraction accuracy",
      "14,820 automated workflow runs monthly",
    ],
    featured: false,
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const industries = [
  "Retail",
  "Finance",
  "Healthcare",
  "Technology",
  "Hospitality",
  "Education",
  "Manufacturing",
  "Real Estate",
] as const;
