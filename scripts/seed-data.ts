export const settings: Record<string, string> = {
  company_name: "AdiStack",
  tagline: "Software development studio",
  hero_headline: "Turning Your Ideas Into Powerful Digital Products.",
  hero_subheading:
    "We design, develop and deliver high-performance websites, mobile applications and intelligent software solutions that help businesses grow.",
  email: "adityachopde2003@gmail.com",
  phone: "+91 83084 62241",
  whatsapp: "918308462241",
  location: "India · Working with clients worldwide",
  mission:
    "To help businesses of every size turn good ideas into dependable software that earns its keep.",
  approach:
    "We start with the business problem, agree a clear scope, then build in short cycles so you see working software early and can steer it.",
  commitment:
    "Plain-language updates, honest estimates, clean code you own, and support after launch.",
  developer_name: "Aditya Chopde",
  developer_role: "Founder & Lead Developer",
  developer_bio:
    "Replace this text in the admin panel with your own story: your background, the kind of problems you like solving and how you work with clients.",
  developer_skills: "React & Next.js, Flutter, Python & FastAPI, Node.js, PostgreSQL, AI integration",
};

export const services = [
  ["website-development", "Website Development", "globe", "Fast, search-friendly websites and web platforms built around your goals.",
    "From a single landing page to a multi-tenant SaaS platform, we build for speed, clarity and conversion, with content you can manage yourself.",
    ["Business websites", "E-commerce websites", "Portfolio websites", "SaaS platforms", "Admin dashboards", "Landing pages"]],
  ["android-app-development", "Android Application Development", "android", "Reliable Android apps, native or Flutter, ready for Google Play.",
    "We build apps that stay responsive on everyday devices, handle patchy networks gracefully and are straightforward to update.",
    ["Native Android applications", "Flutter applications", "Business applications", "E-commerce applications", "Real-time applications"]],
  ["ios-app-development", "iOS Application Development", "apple", "Polished iPhone and iPad apps, taken all the way to the App Store.",
    "Interfaces that follow Apple platform conventions, shared code where it helps, and help preparing your App Store submission.",
    ["iPhone applications", "iPad applications", "Cross-platform applications", "App Store deployment"]],
  ["desktop-app-development", "Desktop Application Development", "desktop", "Windows, macOS and cross-platform software for real daily work.",
    "Billing, inventory, internal tools and more, with offline support and installers your team can run without help.",
    ["Windows software", "macOS applications", "Cross-platform desktop software"]],
  ["backend-development", "Backend Development", "server", "Secure APIs, databases and cloud integration that scale with you.",
    "Well-documented APIs, sensible data models and authentication done properly, deployed with backups and monitoring in mind.",
    ["REST APIs", "Database development", "Authentication", "Admin panels", "Cloud integration"]],
  ["ai-and-automation", "AI and Automation", "ai", "Practical AI features and automations that remove repetitive work.",
    "Chatbots, document processing and workflow automation, with cost limits and human review where accuracy matters.",
    ["AI-powered applications", "Chatbots", "AI API integration", "Workflow automation", "Business process automation"]],
  ["ui-ux-design", "UI/UX Design", "design", "Clear, attractive interfaces tested as prototypes before they are built.",
    "We map user journeys, design screens and build clickable prototypes so decisions are made before development costs rise.",
    ["Web interface design", "Mobile application design", "Dashboard design", "Prototyping"]],
  ["maintenance-and-support", "Maintenance and Support", "support", "Keep your software fast, secure and up to date after launch.",
    "Ongoing care for software we built or inherited: fixes, dependency updates, performance work and technical help.",
    ["Bug fixing", "Performance optimization", "Application updates", "Technical support"]],
] as const;

export const technologies: Record<string, [string, string][]> = {
  Frontend: [["React", "siReact"], ["Next.js", "siNextdotjs"], ["JavaScript", "siJavascript"], ["TypeScript", "siTypescript"], ["HTML", "siHtml5"], ["CSS", "siCss"], ["Tailwind CSS", "siTailwindcss"]],
  Mobile: [["Flutter", "siFlutter"], ["Dart", "siDart"], ["Android", "siAndroid"], ["Kotlin", "siKotlin"], ["Swift", "siSwift"], ["React Native", "siReact"]],
  Backend: [["Python", "siPython"], ["FastAPI", "siFastapi"], ["PHP", "siPhp"], ["Laravel", "siLaravel"], ["Node.js", "siNodedotjs"]],
  Database: [["MySQL", "siMysql"], ["PostgreSQL", "siPostgresql"], ["MongoDB", "siMongodb"], ["Firebase", "siFirebase"]],
  Desktop: [["Flutter Desktop", "siFlutter"], ["Electron", "siElectron"]],
  AI: [["OpenAI API", ""], ["Python AI", "siPython"], ["Machine Learning integrations", "siScikitlearn"]],
  Tools: [["Git", "siGit"], ["GitHub", "siGithub"], ["Docker", "siDocker"], ["VS Code", ""], ["Figma", "siFigma"], ["Postman", "siPostman"]],
};

type Details = { audience: string; goal: string; features: string[]; flow: string[]; quality: string[]; later: string[] };

const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

const project = (slug: string, title: string, category: string, summary: string, tech: string[], d: Details) => ({
  slug, title, category, summary, tech,
  image: `/samples/${slug}.svg`,
  body: [
    "This is a sample project that shows how we would approach this kind of product. It is not real client work.",
    "## Who it is for", d.audience,
    "## The goal", d.goal,
    "## Key features", list(d.features),
    "## How it works", list(d.flow),
    "## Quality and security", list(d.quality),
    "## Possible next steps", list(d.later),
  ].join("\n\n"),
});

export const projects = [
  project("retail-commerce-store", "Retail Commerce Store", "Websites", "An online store concept with catalogue, cart and order tracking.", ["Next.js", "TypeScript", "PostgreSQL"], {
    audience: "Local retailers who want to sell from their own website instead of relying only on marketplaces.",
    goal: "Let a shop owner list products, take orders and follow each one to delivery from a single place.",
    features: ["Product catalogue with search and filters", "Cart and checkout flow", "Online payment or cash on delivery", "Order management dashboard", "Stock count that updates with each order"],
    flow: ["A customer browses products and adds them to the cart", "They enter a delivery address and choose how to pay", "The owner sees the order and marks it packed, shipped and delivered"],
    quality: ["Pages designed for phones first", "Prices checked on the server, never trusted from the browser", "Card details handled by the payment provider, not stored by the store"],
    later: ["Discount codes", "WhatsApp order updates", "Sales reports"],
  }),
  project("field-service-app", "Field Service App", "Android", "Job scheduling and proof-of-visit app concept for field teams.", ["Kotlin", "Firebase"], {
    audience: "Businesses that send technicians to customer sites, such as repair, installation and maintenance teams.",
    goal: "Replace paper job sheets with a phone app that keeps working when the signal is weak.",
    features: ["Daily job list with times and status", "Photo proof of visit", "Customer signature on screen", "Offline saving with later sync", "Live status updates for the office"],
    flow: ["The office assigns jobs for the day", "The technician opens a job, does the work and takes a photo", "The customer signs and the record syncs to the office"],
    quality: ["Each technician sees only their own jobs", "Unsent records stay on the phone until they upload", "Large buttons that are easy to use on site"],
    later: ["Route suggestions", "Spare parts tracking", "Automatic visit reports as PDF"],
  }),
  project("clinic-booking", "Clinic Booking", "iOS", "Appointment booking concept for patients on iPhone and iPad.", ["Swift", "FastAPI"], {
    audience: "Small clinics that spend much of the day booking appointments by phone.",
    goal: "Let patients pick a free time themselves and remind them before the visit.",
    features: ["Day and time slot selection", "Booking confirmation", "Appointment reminders", "Visit history", "Reschedule and cancel"],
    flow: ["The patient chooses a doctor and a day", "Only free times are offered", "The booking is confirmed and a reminder is scheduled"],
    quality: ["The server prevents two bookings for one slot", "Only the minimum personal data is collected", "Supports larger text sizes"],
    later: ["Online fee payment", "Multiple branches", "Queue status on the day"],
  }),
  project("billing-inventory-suite", "Billing and Inventory Suite", "Desktop", "Desktop billing and stock control concept for small shops.", ["Flutter Desktop", "MySQL"], {
    audience: "Grocery, hardware and general stores that bill customers at a counter.",
    goal: "Make billing quick and keep stock figures accurate, even when the internet drops.",
    features: ["Barcode billing", "Printed and saved invoices", "Low-stock alerts", "Customer records", "Daily and monthly sales reports"],
    flow: ["The cashier scans items or searches by name", "The bill is totalled and printed", "Stock reduces automatically and low items are flagged"],
    quality: ["Works from a local database without internet", "Separate logins for owner and cashier", "Regular backups to protect records"],
    later: ["Tax reports", "Supplier orders", "Sync between several counters"],
  }),
  project("support-assistant", "Support Assistant", "AI", "A chatbot concept that answers from your own help documents.", ["Python", "OpenAI API", "FastAPI"], {
    audience: "Businesses whose support team answers the same questions many times a day.",
    goal: "Answer routine questions quickly and hand the rest to a person.",
    features: ["Answers based on your documents", "Shows which document was used", "Human handover", "Conversation review", "Simple document upload"],
    flow: ["You add policies and help articles", "The assistant finds the relevant passages and writes a reply", "If it is unsure or asked for a person, the chat goes to your team"],
    quality: ["AI answers can be wrong, so conversations are reviewed", "Usage limits to control running cost", "API keys kept on the server only"],
    later: ["WhatsApp channel", "Hindi and Marathi replies", "Reports on common questions"],
  }),
  project("logistics-api-platform", "Logistics API Platform", "Backend", "Shipment tracking API concept with roles and audit logs.", ["Node.js", "PostgreSQL", "Docker"], {
    audience: "Transport and delivery companies that need one source of data for web and mobile apps.",
    goal: "Record every shipment and status change in a dependable, well-documented API.",
    features: ["REST API for shipments", "Status timeline from booking to delivery", "Role-based access", "Audit trail", "API documentation"],
    flow: ["A shipment is created through the API", "Drivers or staff update its status", "Customers and dashboards read the latest position in the timeline"],
    quality: ["Every request is authenticated and validated", "Each change records who made it and when", "Runs in containers for repeatable deployment"],
    later: ["Webhooks for partners", "Delivery-time estimates", "Live map view"],
  }),
];

export const testimonials = [
  ["Demo Client A", "Sample Retail Co.", "E-commerce website", "This is placeholder feedback showing where a client's comments on communication and delivery will appear.", 5],
  ["Demo Client B", "Sample Health Group", "Mobile application", "This is placeholder feedback. Replace it with a genuine testimonial, shared with your client's permission.", 5],
  ["Demo Client C", "Sample Logistics Ltd.", "Backend development", "This is placeholder feedback that demonstrates the slider layout with a different rating.", 4],
] as const;

export const posts = [
  ["planning-a-business-website", "How to plan a business website that wins enquiries", "Web development", "Decide what the site must achieve before choosing colours or frameworks.",
    "## Start with one goal\n\nPick the single action you most want a visitor to take, such as requesting a quote. Every page should make that action easy.\n\n## Write the content early\n\nDesign is easier when real text exists. List your services, the problems you solve and the questions buyers ask.\n\n## Check speed on a phone\n\nMany visitors arrive on mobile data. Compress images and keep scripts small."],
  ["flutter-or-native", "Flutter or native: how to choose", "Flutter development", "A practical way to decide between one shared codebase and two native apps.",
    "## Flutter fits when\n\n- You need Android and iOS from one budget\n- The interface is mostly forms, lists and dashboards\n\n## Native fits when\n\n- The app leans heavily on the newest platform features\n- You already have separate Android and iOS teams"],
  ["app-store-checklist", "A release checklist for Android and iOS apps", "Android & iOS", "Things to prepare before you submit to the app stores.",
    "## Before you submit\n\n- A privacy policy on a public web page\n- Screenshots for the required device sizes\n- A test account for reviewers if sign-in is required\n- An accurate description of the data you collect\n\n## Leave time for review\n\nStores can reject a build and ask for changes, so do not promise a launch date with no slack."],
  ["where-ai-automation-helps", "Where AI automation actually helps a small business", "AI & automation", "Good first candidates are repetitive, low-risk and easy to check.",
    "## Good first projects\n\n- Sorting incoming enquiries\n- Drafting replies for a person to approve\n- Extracting fields from invoices\n\n## Keep a human in the loop\n\nAI output can be wrong. Add review wherever a mistake would cost money or trust."],
  ["rest-api-basics", "Tutorial: designing a clean REST API", "Technology tutorials", "A few conventions that make an API pleasant to use.",
    "## Name resources with nouns\n\nUse `/projects` and `/projects/42`, and let the HTTP method say what happens.\n\n## Return useful errors\n\nSend the right status code with a short message and the field that failed.\n\n## Validate on the server\n\nBrowser checks help users. Server checks protect data."],
  ["writing-a-project-brief", "Write a project brief that gets accurate estimates", "Software development tips", "Five short answers that make quotes faster and more reliable.",
    "## Answer these five\n\n- Who will use it?\n- What must they be able to do on day one?\n- What can wait?\n- What systems must it connect to?\n- When do you need it, and why then?"],
] as const;
