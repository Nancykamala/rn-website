export const businessName = "DataVize";
export const businessNameFull = "DataVize IT Consulting";
export const taglineShort = "Microsoft 365 · Power Platform · Business Intelligence";

export const navbar = {
  links: [
    { label: "About us", href: "about.html" },
    { label: "Services", href: "#services" },
  ],
  resources: [
    {
      label: "Blogs",
      description: "Microsoft 365 tips and how-tos",
      href: "#blogs",
      disabled: true,
      color: "#8b6cff",
    },
    {
      label: "Tools",
      description: "Free checklists and calculators",
      href: "#tools",
      disabled: true,
      color: "#2ccbb5",
    },
    {
      label: "Newsletters",
      description: "Monthly IT and data updates",
      href: "#newsletters",
      disabled: true,
      color: "#f7b733",
    },
  ],
  phone: "(604) 555-0142",
  phoneHref: "tel:+16045550142",
};

export const hero = {
  h1: "Your Microsoft 365, set up right and working for your business.",
  h1Span: "and working for your business.",
  lead:
    "DataVize onboards, secures and maintains Microsoft 365 for small and mid-size businesses, then turns the data you already have into Power BI dashboards your team actually uses.",
  primaryButton: "Book a free 30-minute consult",
  primaryHref: "#contact",
  secondaryButton: "See our services",
  secondaryHref: "#services",
};

// Mapping from service titles to form options
export const serviceToFormOption: Record<string, string> = {
  "Microsoft 365 onboarding": "Microsoft 365 setup",
  "Admin account services": "Admin & accounts",
  "Maintenance & managed support": "Managed support",
  "Business Intelligence": "Power BI dashboards",
  "Power Platform automation": "Automation",
  "Data engineering & reporting": "Data & reporting",
  "Cloud migration & helpdesk": "Migration",
};

export const services = [
  {
    t: "Microsoft 365 onboarding",
    c: "#8b6cff",
    p: "A clean, secure tenant from day one, whether you are starting fresh or tidying up years of sprawl.",
    l: [
      "Tenant, domain and email setup",
      "Teams, SharePoint and OneDrive structure",
      "Licence planning to avoid overspend",
      "Staff training and handover",
    ],
  },
  {
    t: "Admin account services",
    c: "#4c9dff",
    p: "We handle the day-to-day admin so your team doesn't have to.",
    l: [
      "User onboarding and offboarding",
      "Licences, groups and permissions",
      "MFA, conditional access, password resets",
      "Shared mailboxes and distribution lists",
    ],
  },
  {
    t: "Maintenance & managed support",
    c: "#2ccbb5",
    p: "Proactive monthly care that keeps systems patched, backed up and secure.",
    l: [
      "Helpdesk for staff questions",
      "Intune device management and updates",
      "Microsoft Defender and security reviews",
      "Backup and recovery checks",
    ],
  },
  {
    t: "Business Intelligence",
    c: "#f7b733",
    p: "Power BI dashboards that turn your sales, finance and operations data into clear decisions.",
    l: [
      "KPI dashboards and scorecards",
      "Automated scheduled reports",
      "Row-level security for teams",
      "Dashboard training for managers",
    ],
  },
  {
    t: "Power Platform automation",
    c: "#e05ce8",
    p: "Replace manual, repetitive work with flows and simple apps built on tools you already pay for.",
    l: [
      "Power Automate approval and notification flows",
      "Power Apps for forms and field data",
      "SharePoint lists and Teams integration",
      "Document and invoice processing",
    ],
  },
  {
    t: "Data engineering & reporting",
    c: "#ff7a59",
    p: "Get your data out of scattered spreadsheets and into one reliable source of truth.",
    l: [
      "Excel and reporting modernization",
      "Data pipelines from accounting, CRM and ERP",
      "Microsoft Fabric and Azure SQL",
      "Data cleansing and modelling",
    ],
  },
  {
    t: "Cloud migration & helpdesk",
    c: "#34d399",
    p: "Move to Microsoft 365 with zero lost email and minimal downtime.",
    l: [
      "Google Workspace to Microsoft 365",
      "On-premise file server to SharePoint",
      "Email, calendar and contact migration",
      "Post-migration helpdesk for staff",
    ],
  },
];

export const whoWeHelp = {
  id: "who",
  h2: "Built for growing teams without a full-time IT department",
  cards: [
    {
      size: "Small businesses · 1–50 staff",
      title: "Your outsourced IT team",
      description:
        "You want email, files and devices that just work, without paying for a full-time hire.",
      points: [
        "Fast Microsoft 365 setup or clean-up",
        "Predictable monthly support plan",
        "Secure file sharing and remote access for staff",
      ],
    },
    {
      size: "Mid-size companies · 50–500 staff",
      title: "Extra hands for your IT and data teams",
      description:
        "You have systems in place but need specialists for migrations, governance and reporting.",
      points: [
        "Tenant governance, Intune and security baselines",
        "Power Platform automation across departments",
        "Data models and Power BI reporting at scale",
      ],
    },
  ],
};

export const process = {
  id: "process",
  h2: "How an engagement works",
  steps: [
    {
      title: "Discover",
      description:
        "A free consult and a review of your current tenant, licences, devices and data sources.",
    },
    {
      title: "Plan",
      description:
        "A written plan with priorities, timeline and a fixed price. No surprises on the invoice.",
    },
    {
      title: "Build",
      description:
        "We set up, migrate or automate with minimal disruption, and train your staff as we go.",
    },
    {
      title: "Support",
      description:
        "Ongoing maintenance, helpdesk and reporting improvements on a monthly plan.",
    },
  ],
};

export const contact = {
  id: "contact",
  h2: "Book a free consultation",
  lead:
    "Tell us a little about your business and what you need. We'll reply within one business day to set up a 30-minute call.",
  email: "allenrajiv6@gmail.com",
  phone: "+1 236 512 1809",
  location: "Vancouver, BC",
  form: {
    servicesOptions: [
      "Microsoft 365 setup",
      "Admin & accounts",
      "Managed support",
      "Power BI dashboards",
      "Automation",
      "Data & reporting",
      "Migration",
    ],
  },
};

export const footer = {
  copyright: `© 2026 DataVize IT Consulting Vancouver, BC`,
  tagline: "Microsoft 365 · Power Platform · Power BI · Azure",
};

// Dummy exports to satisfy build for legacy files
export const m365Section = { tag: "", h2: "", sub: "", cards: [] as any[] };
export const whyUs = { id: "", tag: "", h2: "", sub: "", cards: [] as any[], tools: [] as any[], toolsLabel: "" };
