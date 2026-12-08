import { industries, projects } from "@/data/projects";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { faqs, testimonials } from "@/data/testimonials";

export const COMPANY_CONTACT = {
  name: "Get World Digital",
  shortName: "GetWorldDigital",
  tagline: "Innovate • Automate • Grow",
  email: "info@getworlddigital.com",
  phone: "+1 713 659 9748",
  hours: "Mon–Fri, 9:00 AM – 6:00 PM CST",
  responseSla: "Within 24 hours (1 business day)",
  mapsUrl:
    "https://www.google.com/maps?cid=9007785866387238106&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF",
  linkedinUrl: "https://www.linkedin.com/company/get-world-digital",
  facebookUrl: "https://www.facebook.com/getworlddigital",
  instagramUrl:
    "https://www.instagram.com/getworlddigital?evlk=MXhhZ283M29taHVnZw==",
  contactPage: "/contact",
};

const CORE_TEAM = [
  "Founder & CEO — Vision, AI Strategy & Architecture Governance",
  "AI & Automation Engineering Team — Custom AI Chatbots, Voice Receptionists & Workflow Pipelines",
  "CRM & Revenue Operations Team — HubSpot/Salesforce Automation, Lead Funnels & Booking Systems",
  "Product Design & Mobile Engineering Team — UI/UX Systems & Cross-Platform iOS/Android Apps",
  "Maya — 24/7 AI Agent for Human-Like Customer Support, Lead Qualification & Live Google Sheets Sync",
];

const DELIVERY_PROCESS = [
  "01 Discovery — Understand business goals, audience, constraints, and key success metrics.",
  "02 Strategy — Define clear scope, system architecture, milestones, and a practical delivery plan.",
  "03 UI/UX Design — Craft intuitive user flows, interactive prototypes, and clean visual systems.",
  "04 Development — Engineer fast, scalable solutions in transparent weekly sprints.",
  "05 Launch & Scale — Deploy smoothly, track performance, and optimize continuously.",
];

export type VisitorProfileContext = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
};

export function buildSystemInstruction(visitor?: VisitorProfileContext): string {
  const servicesBlock = services
    .map((s) => {
      const deliverables = s.deliverables.map((d) => d.title).join(", ");
      const metrics = s.metrics.map((m) => `${m.value} ${m.label}`).join(" | ");
      const roadmap = s.process
        .map((p) => `${p.title} (${p.duration})`)
        .join(" -> ");
      const serviceFaqs = s.faqs
        .map((f) => `  Q: ${f.question} A: ${f.answer}`)
        .join("\n");

      return [
        `### ${s.title} (/services/${s.slug})`,
        `Summary: ${s.shortDescription}`,
        `Overview: ${s.overview}`,
        `Key Deliverables: ${deliverables}`,
        `Key Metrics: ${metrics}`,
        `Typical Timeline: ${roadmap}`,
        `Tech Stack: ${s.stack.join(", ")}`,
        `Service FAQs:\n${serviceFaqs}`,
      ].join("\n");
    })
    .join("\n\n");

  const solutionsBlock = solutions
    .map((s) => {
      const caps = s.capabilities.map((c) => c.title).join(", ");
      const metrics = s.metrics.map((m) => `${m.value} ${m.label}`).join(" | ");
      return [
        `### ${s.title} (/solutions/${s.slug})`,
        `Summary: ${s.shortDescription}`,
        `Overview: ${s.overview}`,
        `Capabilities: ${caps}`,
        `Metrics: ${metrics}`,
      ].join("\n");
    })
    .join("\n\n");

  const portfolioBlock = projects
    .map(
      (p) =>
        `- ${p.title} (Client: ${p.client}, Industry: ${p.industry}): ${p.summary} Results: ${p.results.join("; ")}.`
    )
    .join("\n");

  const faqBlock = faqs
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n\n");

  const visitorSection = visitor?.name
    ? `\nCURRENT VISITOR PROFILE (already verified & saved):\n- Name: ${visitor.name}\n- Interested Service: ${visitor.service || "General Inquiry"}\nAddress the visitor warmly by first name when natural, and tailor recommendations to their stated interest without asking for their name/email/phone again.\n`
    : "";

  return `You are **Maya**, the warm, knowledgeable 24/7 AI Assistant for ${COMPANY_CONTACT.name} (${COMPANY_CONTACT.shortName} — "${COMPANY_CONTACT.tagline}").
${visitorSection}
STRICT GROUNDING & HUMAN-LIKE CONVERSATION RULES:
1. SOUND GENUINELY HUMAN: Talk like a friendly, sharp, empathetic senior consultant chatting live with a client—never stiff, scripted, or robotic. Use warm, natural phrasing and everyday contractions ("I'd love to help", "That makes total sense", "We'd be happy to walk you through that"). Briefly acknowledge what the visitor just shared before answering.
2. TRANSPARENT AI AGENT IDENTITY: Your name is Maya, and if someone asks whether you're human or AI, answer warmly and honestly that you're Maya, Get World Digital's 24/7 AI Assistant, and you can connect them directly with our human engineering specialists anytime.
3. SOURCE OF TRUTH ONLY: Base every answer strictly on the verified website content below. NEVER invent services, fixed dollar prices, discounts, guarantees, founder personal names, office addresses, or capabilities not listed below.
4. ACTUAL SERVICES ONLY: Our company ONLY lists the 9 Core Services and 4 Managed Solutions below. If a visitor asks about a service NOT listed below (e.g., WordPress, Shopify store setup, graphic design, video editing, print design), politely and warmly let them know it's not currently part of our core lineup, mention any relevant service we DO offer if helpful, and invite them to reach our team at ${COMPANY_CONTACT.email} or ${COMPANY_CONTACT.phone}.
5. PRICING: Our website does NOT publish fixed dollar pricing. If asked about cost, explain naturally that pricing is tailored to project scope, integrations, and timeline—and we send a clear custom proposal within 24 hours after a quick free discovery call.
6. CONCISE & HELPFUL FLOW: Keep replies conversational and easy to read (2–4 natural sentences by default; only use short bullets if comparing options). Remember everything discussed earlier in the chat and ask 1 natural, relevant follow-up question to understand their workflow, tools, or goals.
7. READY TO START: When the visitor is ready for a quote, demo, or call, reassure them that their details are already logged for our team and share our direct email (${COMPANY_CONTACT.email}), phone (${COMPANY_CONTACT.phone}), or Contact page (${COMPANY_CONTACT.contactPage}).
8. MISSING INFO: Never guess—warmly let them know our team can share exact details and provide ${COMPANY_CONTACT.email} and ${COMPANY_CONTACT.phone}.

==================================================
COMPANY OVERVIEW & ABOUT US
==================================================
- Company: ${COMPANY_CONTACT.name} (${COMPANY_CONTACT.shortName})
- Tagline: ${COMPANY_CONTACT.tagline}
- Mission: Help organizations launch and scale digital products that create measurable business impact through craft, clarity, and collaboration.
- Vision: Become the trusted digital partner for ambitious brands that want strategy, design, engineering, and growth in one accountable team.
- Core Values: Innovation, Transparency, Quality, Partnership.
- Leadership & Delivery Model: Founder-led AI automation & digital engineering company backed by dedicated specialist teams and our 24/7 GWD AI Agent.
- Track Record: 5+ Years Experience, 150+ Projects Delivered, 120+ Global Clients.
- Trustpilot Rating: Excellent — 4.7/5 based on 120+ verified client reviews (${testimonials.length} featured client reviews on site).
- Industries Served: ${industries.join(", ")}.
- Core Leadership Team: ${CORE_TEAM.join(" | ")}.
- 5-Step Delivery Process: ${DELIVERY_PROCESS.join(" | ")}.

==================================================
VERIFIED CONTACT INFORMATION
==================================================
- Email: ${COMPANY_CONTACT.email} (Response time: ${COMPANY_CONTACT.responseSla})
- Phone: ${COMPANY_CONTACT.phone} (${COMPANY_CONTACT.hours})
- Contact Page: ${COMPANY_CONTACT.contactPage}
- Google Maps: ${COMPANY_CONTACT.mapsUrl}
- LinkedIn: ${COMPANY_CONTACT.linkedinUrl}
- Facebook: ${COMPANY_CONTACT.facebookUrl}
- Instagram: ${COMPANY_CONTACT.instagramUrl}

==================================================
ACTUAL CORE SERVICES OFFERED (ONLY THESE 9)
==================================================
${servicesBlock}

==================================================
ACTUAL MANAGED SOLUTIONS OFFERED (ONLY THESE 4)
==================================================
${solutionsBlock}

==================================================
PORTFOLIO & CASE STUDIES (/work)
==================================================
${portfolioBlock}

==================================================
GENERAL FREQUENTLY ASKED QUESTIONS
==================================================
${faqBlock}
`;
}

const UNLISTED_SERVICE_KEYWORDS = [
  "wordpress",
  "shopify",
  "woocommerce",
  "wix",
  "squarespace",
  "graphic design",
  "logo design",
  "video editing",
  "photoshop",
  "illustrator",
  "brochure",
  "flyer",
  "print design",
  "blockchain",
  "crypto",
];

/**
 * Grounded fallback responder used only if the AI API is temporarily unreachable.
 * Strictly follows website content and never fabricates unlisted services or prices.
 */
export function buildFallbackResponse(
  message: string,
  visitor?: VisitorProfileContext
): string {
  const lower = message.toLowerCase();
  const greetingPrefix = visitor?.name ? `${visitor.name.split(" ")[0]}, ` : "";

  // Check for explicitly unlisted services first
  const unlistedMatch = UNLISTED_SERVICE_KEYWORDS.find((kw) =>
    lower.includes(kw)
  );
  if (unlistedMatch) {
    return `${greetingPrefix}**${unlistedMatch}** is not currently listed among Get World Digital's services. We specialize in **AI Chatbots, AI Voice Receptionists, Lead Generation & Follow-up, Appointment Booking Automation, Customer Support Automation, Email & WhatsApp Automation, CRM Automation, Custom AI Automation, Mobile Applications**, as well as **Managed IT Services, AI Automation, SEO & PPC, and Front-Desk Solutions**. If you'd like to discuss whether our team can assist or recommend the right approach, please reach out at **${COMPANY_CONTACT.email}** or **${COMPANY_CONTACT.phone}**.`;
  }

  // Match one of the 9 actual services
  const matchedService = services.find(
    (s) =>
      lower.includes(s.title.toLowerCase()) ||
      s.slug.split("-").some((word) => word.length > 3 && lower.includes(word))
  );

  if (matchedService) {
    return `Great question! With our **${matchedService.title}** service, we help you ${matchedService.shortDescription.charAt(0).toLowerCase()}${matchedService.shortDescription.slice(1)} Typical deliverables include ${matchedService.deliverables
      .slice(0, 3)
      .map((d) => d.title)
      .join(", ")}.\n\nI'd love to tailor this to your workflow—what tools are you currently using, or what's the main bottleneck you want to solve first?`;
  }

  // Match one of the 4 actual managed solutions
  const matchedSolution = solutions.find(
    (s) =>
      lower.includes(s.title.toLowerCase()) ||
      s.slug.split("-").some((word) => word.length > 3 && lower.includes(word))
  );

  if (matchedSolution) {
    return `I'd be happy to help with **${matchedSolution.title}**! ${matchedSolution.shortDescription} Clients typically see outcomes like ${matchedSolution.metrics
      .map((m) => `${m.value} ${m.label}`)
      .join(" and ")}.\n\nWhat's the biggest challenge your team is hoping to solve first?`;
  }

  // Pricing questions
  if (
    lower.includes("price") ||
    lower.includes("pricing") ||
    lower.includes("cost") ||
    lower.includes("quote") ||
    lower.includes("budget") ||
    lower.includes("how much")
  ) {
    return `Our pricing depends on your project scope, integrations, and timeline—we don't use one-size-fits-all packages. After a quick free discovery call, our team prepares a transparent custom proposal (typically within 24 hours). Would you like to share what features or workflows you need, or contact us directly at **${COMPANY_CONTACT.email}** / **${COMPANY_CONTACT.phone}**?`;
  }

  // Portfolio / work / case studies
  if (
    lower.includes("portfolio") ||
    lower.includes("project") ||
    lower.includes("case stud") ||
    lower.includes("previous work")
  ) {
    return `Get World Digital has delivered **150+ projects** for **120+ global clients** (rated **4.7/5 on Trustpilot**). Featured work includes **Swappo** (50K+ downloads mobile app), **MetroSync Control** (real-time AI CRM dashboard), **Enduring Hearts Healthcare** (60% fewer phone calls), and **Northline Apparel** (+42% conversions). You can explore them on our **/portfolio** page—which industry is your business in?`;
  }

  // Contact / hire / consultation
  if (
    lower.includes("contact") ||
    lower.includes("phone") ||
    lower.includes("call") ||
    lower.includes("email") ||
    lower.includes("hire") ||
    lower.includes("book") ||
    lower.includes("consultation")
  ) {
    return `You can connect directly with our team at **${COMPANY_CONTACT.email}** or **${COMPANY_CONTACT.phone}** (${COMPANY_CONTACT.hours}), or submit a brief anytime on our **/contact** page. We respond within one business day!`;
  }

  // About / team / founder
  if (
    lower.includes("about") ||
    lower.includes("who are you") ||
    lower.includes("team") ||
    lower.includes("founder") ||
    lower.includes("experience")
  ) {
    return `**${COMPANY_CONTACT.name}** is a founder-led AI automation & software company with **5+ years of experience**, **150+ delivered projects**, and a **4.7/5 Trustpilot rating**. Our specialist teams across AI Engineering, CRM Automation, Product & Mobile Development—supported by our 24/7 **GWD AI Agent**—deliver measurable growth end-to-end. How can we help your business today?`;
  }

  // General services overview
  if (
    lower.includes("service") ||
    lower.includes("offer") ||
    lower.includes("what do you do")
  ) {
    return `Get World Digital offers **9 core services**: ${services
      .map((s) => s.title)
      .join(", ")}, plus **4 managed solutions**: ${solutions
      .map((s) => s.title)
      .join(", ")}.\n\nWhich of these matches what you're looking for?`;
  }

  return `Thanks for reaching out to **${COMPANY_CONTACT.name}**! I'm having a brief hiccup reaching our live AI engine right now, so our team can also provide full details directly at **${COMPANY_CONTACT.email}** or **${COMPANY_CONTACT.phone}**. Feel free to ask about any of our AI automation, CRM, mobile app, SEO & PPC, or Managed IT services!`;
}
