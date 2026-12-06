import {
  AppWindow,
  ShieldCheck,
  Cloud,
  Gamepad2,
  GitPullRequestArrow,
  ListChecks,
  PanelsTopLeft,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import type { Service } from "./content";

export const ENGINEERING_SERVICES: Service[] = [
  {
    icon: AppWindow,
    slug: "custom-enterprise-software",
    title: "Custom Software & Enterprise Solutions",
    shortTitle: "Enterprise Software",
    body: "Turn the spreadsheet your business runs on into software your team can own. We build SaaS platforms, internal tools, and the APIs that connect them to the rest of your business.",
    items: ["SaaS platforms", "CRM and ERP", "Internal tools", "API integrations"],
    relatedSlugs: ["web-mobile", "product-design", "software-testing"],
    detail: {
      tagline: "Give your team one place to finish the job.",
      timeline: "Scoped by workflow and integrations",
      ideal:
        "Teams building a SaaS MVP, replacing a legacy system, or outgrowing an off-the-shelf CRM.",
      intro:
        "We build custom enterprise software around how your business works, from a first SaaS release to the CRM and ERP tools your staff use every day.",
      inPractice: [
        "Show us how an order goes from signed quote to paid invoice. We follow it across teams, spreadsheets, and systems until we know who owns each decision and where records fall out of sync.",
        "For a new product, we build an MVP around one complete customer journey. For legacy modernisation, we move workflows in stages so people can keep working while records migrate.",
      ],
      whatYouGet: [
        {
          t: "Working business software",
          b: "A SaaS product, CRM module, ERP extension, or internal tool with roles that match the people using it.",
        },
        {
          t: "A backend your team can extend",
          b: "A documented data model, permissions, and APIs with clear boundaries between customers and business units.",
        },
        {
          t: "Third-party integrations",
          b: "Connections to billing, identity, or finance systems, with a way to reconcile records when a sync fails.",
        },
        {
          t: "A migration and handover plan",
          b: "Data checks, release instructions, and a walkthrough with the people who will operate the system.",
        },
      ],
      process: [
        {
          t: "Trace the workflow",
          b: "Walk through a recent transaction with its owner. Record the approvals, exceptions, and systems involved.",
        },
        {
          t: "Agree the first release",
          b: "Choose the smallest workflow that delivers value on its own and define what a successful handover looks like.",
        },
        {
          t: "Build an end-to-end path",
          b: "Connect interface, business rules, and storage. Let the people doing the work try it with representative records.",
        },
        {
          t: "Reconcile and launch",
          b: "Compare outputs against the current system, migrate agreed records, and roll out to the first group of users.",
        },
      ],
      stack: ["TypeScript", "React", "Postgres", "REST APIs", "Webhooks"],
      whenRight:
        "Your process has stable rules and clear owners. The cost of duplicate entry, licensing, or working around the current system makes a custom build worthwhile.",
      whenNot:
        "An existing product already handles the workflow and the main gap is configuration or staff training.",
    },
  },
  {
    icon: ShieldCheck,
    slug: "cybersecurity-data-protection",
    title: "Cybersecurity & Data Protection",
    shortTitle: "Cybersecurity",
    body: "Understand where sensitive data goes and who can reach it. We review applications, APIs, and infrastructure, help engineers fix the findings, and check that the fixes hold.",
    items: ["App and API security", "Cloud and network", "Access reviews", "Privacy engineering"],
    relatedSlugs: ["cloud-devops", "software-testing", "custom-enterprise-software"],
    detail: {
      tagline: "Know which risks need an engineer's attention first.",
      timeline: "Agreed after asset scoping",
      ideal:
        "Product and infrastructure owners preparing for a release or reviewing how sensitive data is handled.",
      intro:
        "We assess web and mobile applications, APIs, and cloud infrastructure, trace sensitive data, and help your team prioritise and verify security fixes.",
      inPractice: [
        "We map identity and access management, network boundaries, and the data an application collects, stores, and shares. That map guides the review of cloud configuration, application permissions, retention, and deletion.",
        "Vulnerability assessments and authorised penetration testing have a written scope covering systems, owners, testing windows, and points of contact. Each finding goes to an engineer who can act on it.",
      ],
      whatYouGet: [
        {
          t: "A prioritised assessment",
          b: "Findings tied to affected assets, exposed data, business impact, and a proposed fix.",
        },
        {
          t: "An access and data map",
          b: "A record of roles, service accounts, data flows, and places where permissions or retention can be narrowed.",
        },
        {
          t: "Remediation support",
          b: "Work with the application or platform owner to correct code, network policy, or configuration.",
        },
        {
          t: "Verification and release checks",
          b: "A retest record and secure development checks the team can repeat as the product changes.",
        },
      ],
      process: [
        {
          t: "Define the boundary",
          b: "Confirm asset ownership, written authorisation, permitted activity, and how testing can be paused.",
        },
        {
          t: "Review the system",
          b: "Review application design, permissions, data handling, and infrastructure against the agreed scope.",
        },
        {
          t: "Triage with owners",
          b: "Discuss impact with engineering and operations, assign the fixes, and record accepted risks.",
        },
        {
          t: "Retest the changes",
          b: "Verify the agreed remediation and document any outstanding work before closing the review.",
        },
      ],
      stack: ["OWASP ASVS", "Threat modelling", "IAM policies", "Code review", "Data flow mapping"],
      whenRight:
        "You can identify the owners of the systems and data in scope, and have engineers available to act on findings.",
      whenNot:
        "You need a formal certification, legal opinion, or assessment of assets outside your authority.",
    },
  },
  {
    icon: Cloud,
    slug: "cloud-devops",
    title: "Cloud Infrastructure, DevOps & Deployment",
    shortTitle: "Cloud and DevOps",
    body: "Move a website, application, or private workload into production with a repeatable release. Your team gets versioned infrastructure, a tested rollback, and a clear view of what runs where.",
    items: ["Cloud migration", "CI/CD pipelines", "Containers", "Observability"],
    relatedSlugs: ["mlops", "cybersecurity-data-protection", "technical-support"],
    detail: {
      tagline: "Know how to deploy, roll back, and recover.",
      timeline: "Planned around the migration window",
      ideal:
        "Teams facing a first production launch, a cloud migration, or releases that depend on one person.",
      intro:
        "We set up and manage infrastructure for websites and applications on AWS, Microsoft Azure, Google Cloud, private clouds, and on-premises servers.",
      inPractice: [
        "We inventory services, traffic, network dependencies, and recovery needs before choosing a deployment target. That can mean a managed runtime, Docker on a server, or Kubernetes for a team already running clusters.",
        "For cloud migrations we rehearse the cutover and rollback. For existing environments we look at the traces, resource use, and slow requests before changing capacity or tuning performance.",
      ],
      whatYouGet: [
        {
          t: "Versioned infrastructure",
          b: "Infrastructure as Code for environments, network policy, and service configuration, kept alongside the application.",
        },
        {
          t: "A release pipeline",
          b: "CI/CD that builds an identifiable artifact, tests it, and promotes it through environments with a rollback path.",
        },
        {
          t: "Monitoring that points to the fault",
          b: "Application logs, metrics, traces, and alerts tied to the requests customers depend on.",
        },
        {
          t: "An operating plan",
          b: "Server management, patching, backups, and infrastructure maintenance with named owners and agreed intervals.",
        },
      ],
      process: [
        {
          t: "Map the estate",
          b: "Record what runs today, who uses it, and the dependencies that would interrupt a move.",
        },
        {
          t: "Build the environment",
          b: "Provision the target from version control and deploy the application with its production settings.",
        },
        {
          t: "Rehearse the move",
          b: "Test under representative load, restore a backup, and walk through the rollback decision.",
        },
        {
          t: "Cut over and observe",
          b: "Move traffic in the agreed window. Compare errors, latency, and resource use with the baseline.",
        },
      ],
      stack: [
        "AWS",
        "Microsoft Azure",
        "Google Cloud",
        "Terraform",
        "Docker",
        "Kubernetes",
        "OpenTelemetry",
      ],
      whenRight:
        "Releases are manual, an environment is hard to reproduce, or an upcoming migration has a real deadline.",
      whenNot:
        "A managed host already meets your recovery, maintenance, and performance needs with little operational work.",
    },
  },
  {
    icon: Gamepad2,
    slug: "game-development",
    title: "Game Development & Interactive Experiences",
    shortTitle: "Game Development",
    body: "Build a playable experience around the moment that makes someone take another turn. We develop 2D and 3D games for mobile, browser, and PC, from the first prototype through launch.",
    items: ["2D and 3D games", "Multiplayer", "Gaming backends", "Brand experiences"],
    relatedSlugs: ["product-design", "cloud-devops", "software-testing"],
    detail: {
      tagline: "Put something playable in front of players early.",
      timeline: "Milestones set after the prototype",
      ideal: "Studios testing a game mechanic and brands building an interactive campaign.",
      intro:
        "We build mobile, browser, and PC games, including multiplayer experiences, gaming backends, and interactive campaigns people can play in a single visit.",
      inPractice: [
        "A campaign might need a browser game that loads from a QR code and ends before a queue moves. A PC or mobile game might need saved progress, a 3D world, and multiplayer sessions that survive a lost connection.",
        "We prototype the core loop on target hardware. Where AI adds to play, we test features such as adaptive opponents against predictable game rules, frame budgets, and the experience players expect.",
      ],
      whatYouGet: [
        {
          t: "A playable build",
          b: "A 2D or 3D experience with controls, feedback, and progression tuned for the target platform.",
        },
        {
          t: "Connected play",
          b: "Session management, player profiles, and server-side state for the multiplayer features in scope.",
        },
        {
          t: "Campaign integration",
          b: "A branded entry point and events to measure starts, completions, and the action players take next.",
        },
        {
          t: "A release and maintenance plan",
          b: "Platform builds, deployment notes, crash reporting, and a route for updates after launch.",
        },
      ],
      process: [
        {
          t: "Define the play session",
          b: "Agree who is playing, how long a session lasts, and what makes a second attempt worth it.",
        },
        {
          t: "Prototype the mechanic",
          b: "Put a short playable loop on the intended device and watch where players hesitate.",
        },
        {
          t: "Build out the experience",
          b: "Add levels, art, sound, and the backend features that support the agreed design.",
        },
        {
          t: "Playtest and release",
          b: "Test frame rate, network behaviour, installation, and recovery before distributing the build.",
        },
      ],
      stack: ["Unity", "Godot", "WebGL", "WebSockets", "Player analytics"],
      whenRight:
        "You can name the audience and target devices, and have room in the schedule for playtesting.",
      whenNot:
        "Your campaign needs a simple sign-up or purchase flow and gameplay would add friction.",
    },
  },
  {
    icon: GitPullRequestArrow,
    slug: "business-marketing-automation",
    title: "Business Process & Marketing Automation",
    shortTitle: "Business Automation",
    body: "Move a lead, invoice, or onboarding request through the tools you already use. We connect CRM, messaging, and operations systems so each handoff has an owner and a record.",
    items: ["CRM workflows", "Lead qualification", "Email and WhatsApp", "Document processing"],
    relatedSlugs: ["custom-enterprise-software", "ecommerce-solutions", "ai-agents"],
    detail: {
      tagline: "Enter the information once. Keep it moving across teams.",
      timeline: "Scoped one workflow at a time",
      ideal:
        "Sales, marketing, and operations teams moving the same information between systems by hand.",
      intro:
        "We automate recurring business processes across CRM, email, WhatsApp, and internal systems using explicit triggers, routing rules, and approvals.",
      inPractice: [
        "Take lead generation through onboarding. A form captures the lead, qualification rules assign an owner, and the CRM triggers a follow-up on the channel the customer agreed to use. A closed deal starts the onboarding checklist.",
        "For document-heavy teams, OCR extracts fields from incoming forms or invoices and routes uncertain values for review. Reporting shows what finished, what stalled, and who can resolve it.",
      ],
      whatYouGet: [
        {
          t: "A workflow your team can read",
          b: "Triggers, business rules, approvals, and exception paths mapped against the way the team operates.",
        },
        {
          t: "Connected business systems",
          b: "Enterprise integrations that keep CRM records, messaging tools, and internal applications in sync.",
        },
        {
          t: "An exception queue",
          b: "Failed handoffs and incomplete records reach a named owner with a way to resume work safely.",
        },
        {
          t: "Automated reporting",
          b: "Sales and operations dashboards track conversion, processing time, and work waiting for attention.",
        },
      ],
      process: [
        {
          t: "Follow a real record",
          b: "Trace one completed case and one exception across the existing tools.",
        },
        {
          t: "Write down the rules",
          b: "Agree eligibility, consent, ownership, and the points where a person must approve the next step.",
        },
        {
          t: "Connect and reconcile",
          b: "Test duplicate events, missing fields, and retry behaviour against representative records.",
        },
        {
          t: "Pilot with the operators",
          b: "Run the workflow with a small team, review exceptions, and hand over the routing and reporting controls.",
        },
      ],
      stack: ["CRM APIs", "Webhooks", "WhatsApp Business Platform", "OCR", "SQL"],
      whenRight:
        "The team knows the rules, but copying data, chasing approvals, and assembling reports consumes time every week.",
      whenNot:
        "The process changes with every case and nobody can define what should happen at the next handoff.",
    },
  },
  {
    icon: ListChecks,
    slug: "software-testing",
    title: "Software Testing & Quality Assurance",
    shortTitle: "Software QA",
    body: "Find out whether customers can sign in, finish a purchase, or recover from a failed payment before a release goes live. We test the journeys your business depends on across browsers, devices, and APIs.",
    items: ["Regression suites", "API testing", "Load testing", "Release readiness"],
    relatedSlugs: ["web-mobile", "cloud-devops", "technical-support"],
    detail: {
      tagline: "Make the release decision with evidence.",
      timeline: "Aligned to your release cycle",
      ideal:
        "Product teams with recurring regressions, a major launch, or a growing device matrix.",
      intro:
        "We combine functional and regression testing with automated API, browser, mobile, and load tests to assess whether a release is ready for production.",
      inPractice: [
        "We start with the flows that cost you revenue or support time when they break. A checkout test follows the order through payment and confirmation. An API test checks the response a client sees when a dependency times out.",
        "We agree a cross-browser and mobile device matrix using your traffic and support history. Performance tests exercise realistic load and report where latency or error rates start to rise.",
      ],
      whatYouGet: [
        {
          t: "A risk-based test plan",
          b: "Critical journeys, supported platforms, acceptance criteria, and areas that still need exploratory testing.",
        },
        {
          t: "An automated regression suite",
          b: "Repeatable checks with stable test data and failure output an engineer can act on in CI.",
        },
        {
          t: "A defect and performance report",
          b: "Reproducible defects, affected environments, and measured bottlenecks ranked by customer impact.",
        },
        {
          t: "A production readiness assessment",
          b: "A release summary covering passed checks, unresolved risks, and owners for follow-up.",
        },
      ],
      process: [
        {
          t: "Set release criteria",
          b: "Agree what must work, on which devices, and at what expected load.",
        },
        {
          t: "Exercise the product",
          b: "Run functional, integration, and exploratory checks against the release candidate.",
        },
        {
          t: "Automate repeatable checks",
          b: "Move high-value regression cases into the pipeline and track flaky tests separately.",
        },
        {
          t: "Retest and review",
          b: "Verify fixes against the candidate build and walk through the release decision with its owner.",
        },
      ],
      stack: ["Playwright", "Appium", "Postman", "k6", "CI pipelines"],
      whenRight:
        "You can provide a testable build, realistic test accounts, and a release owner who can prioritise fixes.",
      whenNot:
        "The journey is still being designed and a clickable prototype would answer the question more quickly.",
    },
  },
  {
    icon: PanelsTopLeft,
    slug: "product-design",
    title: "UI/UX & Digital Product Design",
    shortTitle: "UI/UX Design",
    body: "Give users a clear path through your website, application, or SaaS dashboard. We research how the work gets done, prototype the difficult decisions, and hand engineers a design they can build.",
    items: ["UX research", "Wireframes", "Interactive prototypes", "Design systems"],
    relatedSlugs: ["web-mobile", "custom-enterprise-software", "ecommerce-solutions"],
    detail: {
      tagline: "Design around the task your user came to finish.",
      timeline: "Research and prototype milestones agreed upfront",
      ideal:
        "Product teams preparing a new interface or investigating a journey where users get stuck.",
      intro:
        "We design responsive websites, applications, and SaaS dashboards through user research, wireframing, interactive prototypes, and reusable design systems.",
      inPractice: [
        "We watch users do the work. In a SaaS dashboard, that might mean finding a disputed charge among thousands of rows, understanding its status, and taking action without losing their place.",
        "Wireframes let us test navigation and decision points before investing in visual detail. We put interactive prototypes in front of users, then refine the path across desktop and mobile.",
      ],
      whatYouGet: [
        {
          t: "A user journey map",
          b: "Tasks, friction points, and research findings tied to the decisions your product team needs to make.",
        },
        {
          t: "A tested prototype",
          b: "A clickable model of the critical flow, including empty, error, and recovery states.",
        },
        {
          t: "Responsive interface designs",
          b: "Layouts and interaction details for the screen sizes, inputs, and content your users work with.",
        },
        {
          t: "A design system handoff",
          b: "Reusable components, tokens, and usage notes aligned with your frontend conventions.",
        },
      ],
      process: [
        {
          t: "Observe the task",
          b: "Interview users and review support or usage data to identify the point of friction.",
        },
        {
          t: "Explore the flow",
          b: "Compare wireframes using the same user task and realistic content.",
        },
        {
          t: "Test the prototype",
          b: "Watch people complete the journey and revise decisions that cause hesitation or errors.",
        },
        {
          t: "Prepare the build",
          b: "Document responsive states, component behaviour, and design decisions with the engineering team.",
        },
      ],
      stack: ["Figma", "FigJam", "Interactive prototypes", "Design tokens", "Component libraries"],
      whenRight:
        "You have access to users and an engineering team ready to act on what the research shows.",
      whenNot:
        "The interface is already validated and the remaining work is implementation or a performance fix.",
    },
  },
  {
    icon: ShoppingBag,
    slug: "ecommerce-solutions",
    title: "E-commerce & Digital Commerce Solutions",
    shortTitle: "E-commerce",
    body: "Connect the storefront to the systems that actually fulfil an order. We build custom shops and marketplaces, integrate payments and inventory, and give your operations team a consistent order history.",
    items: ["Shopify and WooCommerce", "Marketplaces", "Payments", "Inventory and orders"],
    relatedSlugs: ["product-design", "business-marketing-automation", "software-testing"],
    detail: {
      tagline: "Follow the order from product page to fulfilment.",
      timeline: "Planned around catalogue and integrations",
      ideal: "Retailers connecting an existing store to operations or launching a new marketplace.",
      intro:
        "We build custom e-commerce sites, Shopify and WooCommerce stores, and marketplaces with integrated payments, inventory, order management, and analytics.",
      inPractice: [
        "A successful payment is only one step. We trace stock reservation, fulfilment, refunds, and customer notifications to see which system owns each update and what happens when one arrives late.",
        "For marketplaces we map how sellers publish products and receive orders. For direct retail we focus on discovery, checkout, and the customer account screens that answer questions after a sale.",
      ],
      whatYouGet: [
        {
          t: "A working storefront",
          b: "Product discovery, checkout, and customer accounts on the platform that fits your catalogue and operating model.",
        },
        {
          t: "Payment gateway integration",
          b: "Payment states, refunds, and reconciliation tested against the gateway's sandbox.",
        },
        {
          t: "Connected inventory and orders",
          b: "Stock and order events passed to fulfilment and support, with automation for routine updates.",
        },
        {
          t: "Commerce reporting",
          b: "A view of checkout drop-off, completed sales, and returns using agreed event and revenue definitions.",
        },
      ],
      process: [
        {
          t: "Map the order lifecycle",
          b: "Document products, stock ownership, fulfilment rules, and refund paths.",
        },
        {
          t: "Build the buying journey",
          b: "Set up the catalogue, storefront, checkout, and account experience with representative products.",
        },
        {
          t: "Connect operations",
          b: "Reconcile test orders across the store, gateway, warehouse, and customer communications.",
        },
        {
          t: "Rehearse launch",
          b: "Walk through failed payments, oversold items, and returns before taking live orders.",
        },
      ],
      stack: ["Shopify", "WooCommerce", "Payment APIs", "Webhooks", "Commerce analytics"],
      whenRight:
        "You have a catalogue and fulfilment process, and need the store and back office to agree on what happened to each order.",
      whenNot:
        "A standard hosted storefront already handles your catalogue, checkout, and fulfilment without custom integration.",
    },
  },
  {
    icon: Wrench,
    slug: "technical-support",
    title: "Technical Support & Maintenance",
    shortTitle: "Technical Support",
    body: "Keep the software your customers already rely on running well. We troubleshoot bugs, plan upgrades, monitor the infrastructure, and give the people reporting an issue a clear route to its owner.",
    items: ["Application upkeep", "Bug fixes", "Monitoring", "Dedicated engineers"],
    relatedSlugs: ["cloud-devops", "software-testing", "custom-enterprise-software"],
    detail: {
      tagline: "Give the next incident, patch, or upgrade a clear owner.",
      timeline: "Ongoing, with agreed coverage",
      ideal:
        "Teams looking for a long-term engineering partner to maintain an existing website or application.",
      intro:
        "We maintain websites and applications through bug fixes, software upgrades, infrastructure monitoring, and performance work on an agreed support schedule.",
      inPractice: [
        "We start by learning how to build, deploy, and recover the live system. Support requests go into a shared queue with the affected journey, severity, and the person responsible for the next update.",
        "Alongside troubleshooting, we plan dependency upgrades and investigate recurring slowdowns. For long-term partnerships, dedicated engineering capacity and coverage are set around the systems you need maintained.",
      ],
      whatYouGet: [
        {
          t: "A supported system inventory",
          b: "Applications, environments, dependencies, and contacts with clear ownership boundaries.",
        },
        {
          t: "An issue and maintenance queue",
          b: "Bug reports, fixes, and upgrade work prioritised by impact and urgency.",
        },
        {
          t: "Monitoring and runbooks",
          b: "Health checks and recovery steps tied to the services your team operates.",
        },
        {
          t: "An engineering review",
          b: "A regular record of incidents, performance trends, work completed, and maintenance decisions ahead.",
        },
      ],
      process: [
        {
          t: "Agree coverage",
          b: "Set supported systems, working hours, escalation contacts, and how urgent issues are handled.",
        },
        {
          t: "Establish a baseline",
          b: "Review deployments, backups, monitoring, and open issues with the current owners.",
        },
        {
          t: "Maintain and repair",
          b: "Triage new reports, test fixes, schedule updates, and verify releases against the affected user journey.",
        },
        {
          t: "Review recurring problems",
          b: "Look for repeat incidents and agree which preventive fixes deserve engineering time next.",
        },
      ],
      stack: ["Issue tracking", "Application logs", "Grafana", "Error tracking", "CI/CD"],
      whenRight:
        "You have a running product and want ongoing access to engineers who know its history, dependencies, and release process.",
      whenNot:
        "You need immediate incident coverage outside an agreed support window or a one-off feature with no continuing maintenance.",
    },
  },
];
