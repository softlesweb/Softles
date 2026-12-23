// Shared data for the homepage work showcase and the /work/[slug] detail pages.
// Page images are full-page captures of the live sites (desktop + mobile);
// dimensions drive a consistent, smooth auto-scroll speed.

export const projects = [
  {
    slug: "ssf-global",
    name: "SSF Global",
    category: "Website",
    stack: "Next.js",
    year: "2026",
    summary:
      "Cross-border medical care, coordinated — a bilingual EN/FR site that makes an intimidating journey feel followable.",
    overview:
      "SSF — Santé Sans Frontière coordinates medical journeys from Africa, the Middle East and beyond to accredited hospitals in India, Morocco, Türkiye and China, from dual headquarters in New Delhi and Kinshasa. We built the site that carries the whole operation: the 21-step patient journey, 26 centers of excellence, the DRC virtual health portal and the global office network — in English and French throughout.",
    challenge:
      "Choosing treatment abroad is a high-stakes decision, usually made in a second language. SSF is a facilitator, not a hospital — a distinction that is both a legal requirement and the heart of their credibility — and most of the patients they serve read French.",
    solution:
      "A calm, institutional design that signals clinical seriousness without ever posing as a provider. The journey is laid out step by step, specialties and document checklists become browsable reference, accreditations and the office network carry the trust-building, and every page exists in full in both languages with the facilitator disclaimer always in view.",
    highlights: [
      "Full EN/FR parity across every page",
      "21-step patient journey, made legible",
      "26 centers of excellence directory",
      "Compliance-first: facilitator, never provider",
    ],
    metrics: [
      { value: "780+", label: "Patients served" },
      { value: "30+", label: "Source countries" },
      { value: "12+", label: "Country offices" },
    ],
    services: ["Multi-page website", "Bilingual EN/FR build", "UI/UX design", "Content architecture"],
    tags: ["Healthcare", "Bilingual", "Corporate"],
    pages: [
      { label: "Home", d: "/work/ssf-p0-d.jpg", m: "/work/ssf-p0-m.jpg", dW: 1100, dH: 10953, mW: 440, mH: 24113 },
      { label: "Patient journey", d: "/work/ssf-p1-d.jpg", m: "/work/ssf-p1-m.jpg", dW: 1100, dH: 6071, mW: 440, mH: 8276 },
      { label: "Specialties", d: "/work/ssf-p2-d.jpg", m: "/work/ssf-p2-m.jpg", dW: 1100, dH: 3952, mW: 440, mH: 11065 },
      { label: "Global presence", d: "/work/ssf-p3-d.jpg", m: "/work/ssf-p3-m.jpg", dW: 1100, dH: 3226, mW: 440, mH: 6395 },
    ],
  },
  {
    slug: "brunswick-fur-food",
    name: "Brunswick Fur Food",
    category: "E-commerce",
    stack: "Shopify",
    year: "2025",
    summary:
      "Fresh, human-grade dog food for Melbourne — a Shopify store rebuilt to turn product quality into trust and repeat orders.",
    overview:
      "Brunswick Fur Food delivers gently cooked, human-grade meals across Melbourne and Victoria. We rebuilt their Shopify store to make the quality obvious, the subscription effortless, and the whole experience feel premium on mobile.",
    challenge:
      "The old store didn't reflect the quality of the food. The subscription was confusing, and mobile shoppers dropped off before checkout.",
    solution:
      "A conversion-focused custom theme, a clearer trial-and-subscription flow, and a mobile-first product experience — so more visitors become first orders, and more first orders become repeat customers.",
    highlights: [
      "Conversion-focused custom theme",
      "Streamlined subscription & trial flow",
      "Mobile-first product discovery",
    ],
    metrics: [
      { value: "2.5k+", label: "Orders" },
      { value: "30%", label: "Repeat rate" },
    ],
    services: ["Shopify theme development", "Subscriptions", "CRO", "Mobile UX"],
    tags: ["Shopify", "Subscriptions", "CRO"],
    pages: [
      { label: "Home", d: "/work/brunswick-p0-d.jpg", m: "/work/brunswick-p0-m.jpg", dW: 1100, dH: 6692, mW: 440, mH: 8843 },
      { label: "Subscription", d: "/work/brunswick-p1-d.jpg", m: "/work/brunswick-p1-m.jpg", dW: 1100, dH: 5867, mW: 440, mH: 10828 },
      { label: "About", d: "/work/brunswick-p2-d.jpg", m: "/work/brunswick-p2-m.jpg", dW: 1100, dH: 3227, mW: 440, mH: 4922 },
    ],
  },
  {
    slug: "sandeshsetu",
    name: "SandeshSetu",
    category: "SaaS",
    stack: "Web app",
    year: "2025",
    summary:
      "A WhatsApp Business platform — campaigns, automations and a shared inbox in one workspace, wrapped in a crisp product-marketing site.",
    overview:
      "SandeshSetu turns WhatsApp into a reliable customer channel — campaigns, automations and a shared team inbox, all running on Meta's official Business Platform. We crafted the product-marketing site: a bold narrative, interactive dashboard visuals, and early-access capture throughout.",
    challenge:
      "A pre-launch SaaS needed to look established and explain a multi-feature platform without overwhelming visitors.",
    solution:
      "A bold, modern narrative with interactive dashboard visuals, a clean feature and pricing structure, and early-access lead capture on every page.",
    highlights: [
      "Bold, modern product narrative",
      "Interactive dashboard visuals",
      "Early-access lead capture",
    ],
    metrics: null,
    services: ["Product marketing site", "UI/UX design", "Multi-page build"],
    tags: ["SaaS", "Product", "Landing"],
    pages: [
      { label: "Home", d: "/work/sandeshsetu-p0-d.jpg", m: "/work/sandeshsetu-p0-m.jpg", dW: 1100, dH: 3637, mW: 440, mH: 8056 },
      { label: "Features", d: "/work/sandeshsetu-p1-d.jpg", m: "/work/sandeshsetu-p1-m.jpg", dW: 1100, dH: 2839, mW: 440, mH: 7314 },
      { label: "Pricing", d: "/work/sandeshsetu-p2-d.jpg", m: "/work/sandeshsetu-p2-m.jpg", dW: 1100, dH: 2577, mW: 440, mH: 4941 },
    ],
  },
  {
    slug: "recobee",
    name: "RecoBee",
    category: "Web app",
    stack: "Web app",
    year: "2025",
    summary:
      "Movie reviews, ratings and watchlists across OTTs — a discovery platform designed to feel cinematic and effortless.",
    overview:
      "RecoBee helps people find what to watch across every OTT — reviews, ratings, watchlists and an editorial blog. We designed a cinematic, media-rich interface built around fast discovery.",
    challenge:
      "Discovery products live or die on how effortless browsing feels. The interface had to be rich and cinematic without getting in the way.",
    solution:
      "A dark, media-forward UI, strong search and discovery flows, personal watchlists across OTTs, and an editorial blog to drive organic interest.",
    highlights: [
      "Cinematic, media-rich interface",
      "Search & discovery flows",
      "Editorial blog for organic reach",
    ],
    metrics: null,
    services: ["Product design", "Web app UI", "Editorial / blog"],
    tags: ["Web app", "Entertainment", "Product"],
    pages: [
      { label: "Home", d: "/work/recobee-p0-d.jpg", m: "/work/recobee-p0-m.jpg", dW: 1100, dH: 3609, mW: 440, mH: 7370 },
      { label: "Blog", d: "/work/recobee-p1-d.jpg", m: "/work/recobee-p1-m.jpg", dW: 1100, dH: 6071, mW: 440, mH: 12671 },
    ],
  },
  {
    slug: "librarysetu",
    name: "LibrarySetu",
    category: "SaaS",
    stack: "Web app",
    year: "2025",
    summary:
      "Study-library management software — seats, students, fees and dues in one calm dashboard built for Indian study libraries.",
    overview:
      "LibrarySetu helps study-library owners run seats, students, monthly fees and overdue payments from one simple dashboard. We designed and built the marketing site that tells that story and turns visitors into sign-ups.",
    challenge:
      "Library owners juggle registers and WhatsApp. The product needed a site that made a modern alternative instantly understandable and trustworthy.",
    solution:
      "Clear product storytelling, a calm and confident visual system, and a fast, responsive marketing site with focused calls to register.",
    highlights: [
      "Clear product storytelling",
      "Confident SaaS visual system",
      "Fast and responsive on every device",
    ],
    metrics: null,
    services: ["Product marketing site", "UI/UX design", "Responsive build"],
    tags: ["SaaS", "Product", "Marketing site"],
    pages: [
      { label: "Home", d: "/work/librarysetu-p0-d.jpg", m: "/work/librarysetu-p0-m.jpg", dW: 1100, dH: 3326, mW: 440, mH: 7671 },
    ],
  },
  {
    slug: "umang-aatray",
    name: "Umang Aatray",
    category: "Website",
    stack: "Website",
    year: "2025",
    summary:
      "Personal-brand site for a commercial & criminal lawyer in New Delhi — editorial, trustworthy, and built to book intro calls.",
    overview:
      "Umang Aatray is a commercial and criminal lawyer in New Delhi. We built an editorial personal-brand site that signals credibility and makes booking an intro call effortless.",
    challenge:
      "A solo practitioner needs to feel established and trustworthy online, and to convert visits into consultations.",
    solution:
      "An editorial personal brand, credentials and practice areas front-and-centre, and clear consultation CTAs throughout.",
    highlights: [
      "Editorial personal brand",
      "Credentials front-and-centre",
      "Clear consultation CTAs",
    ],
    metrics: null,
    services: ["Personal brand site", "UI/UX design", "Responsive build"],
    tags: ["Website", "Legal", "Personal brand"],
    pages: [
      { label: "Home", d: "/work/umang-p0-d.jpg", m: "/work/umang-p0-m.jpg", dW: 1100, dH: 7555, mW: 440, mH: 7840 },
    ],
  },
  {
    slug: "ayla-solutions",
    name: "Ayla Solutions",
    category: "Website",
    stack: "Headless",
    year: "2025",
    summary:
      "A data & AI consultancy site — corporate credibility and clear service storytelling, built headless for speed.",
    overview:
      "Ayla Solutions helps organisations unlock value from their data — strategy, analytics and automation, including their Arth AI financial product. We built a fast, corporate headless site that makes complex services feel clear and credible.",
    challenge:
      "Data consultancies must signal deep expertise without drowning visitors in jargon. The site needed authority, clarity, and speed.",
    solution:
      "A confident corporate design, structured service and solution storytelling, testimonial-driven credibility, and a headless build tuned for performance.",
    highlights: [
      "Corporate, credibility-first design",
      "Clear service & solution storytelling",
      "Fast headless build",
    ],
    metrics: null,
    services: ["Headless website", "UI/UX design", "Corporate identity"],
    tags: ["Headless", "Corporate", "Data & AI"],
    pages: [
      { label: "Home", d: "/work/ayla-p0-d.jpg", m: "/work/ayla-p0-m.jpg", dW: 1100, dH: 3200, mW: 440, mH: 5649 },
    ],
  },
  {
    slug: "tuitionly",
    name: "Tuitionly",
    category: "Website",
    stack: "Website",
    year: "2025",
    summary:
      "An online tuition service for all age groups — a bright, trustworthy site built to turn parents into booked demo sessions.",
    overview:
      "Tuitionly offers personalised online tuition across IB, IGCSE, CBSE and AP curricula. We designed and built a bright, reassuring marketing site that explains the approach and drives free-demo bookings.",
    challenge:
      "Parents choosing a tutor need to trust it fast. The site had to feel warm and credible while making the curricula and process clear.",
    solution:
      "A friendly, confident visual system, a clear approach and pricing breakdown, curriculum-specific pages, and demo-booking CTAs throughout.",
    highlights: [
      "Warm, trustworthy visual system",
      "Curriculum-specific pages (IB, IGCSE, CBSE, AP)",
      "Demo-booking CTAs throughout",
    ],
    metrics: null,
    services: ["Marketing site", "UI/UX design", "Multi-page build"],
    tags: ["Website", "Education", "Lead gen"],
    pages: [
      { label: "Home", d: "/work/tuitionly-p0-d.jpg", m: "/work/tuitionly-p0-m.jpg", dW: 1100, dH: 4563, mW: 440, mH: 9010 },
      { label: "IB curriculum", d: "/work/tuitionly-p1-d.jpg", m: "/work/tuitionly-p1-m.jpg", dW: 1100, dH: 3317, mW: 440, mH: 7239 },
    ],
  },
  {
    slug: "the-unstable-table",
    name: "The Unstable Table",
    category: "Website",
    stack: "Next.js + Sanity",
    year: "2026",
    url: "https://theunstabletable.in/",
    summary:
      "A mental healthcare platform that puts psychologists, psychiatrists and counsellors at one table, with a care coordinator who keeps every plan together.",
    overview:
      "The Unstable Table (TUT) brings professionals from nine disciplines together around one person, with a coordinator who listens first and builds the right team. We designed and built the platform's site: services, the team, workshops, research, resources and crisis support, all editable by TUT's own team in Sanity.",
    challenge:
      "People looking for mental health support are often overwhelmed before they start. The site had to feel safe and human, explain coordinated care across nine specialties without jargon, and make the first step feel small.",
    solution:
      "A warm, illustrated design with a clear four-step path from first message to a shared care plan. Every service has its own page, crisis helplines are always one tap away, and a Sanity CMS lets the team publish workshops, resources and research without a developer.",
    highlights: [
      "Nine specialties, one coordinated plan",
      "Crisis support always in reach",
      "Workshops, resources & research hub",
      "Content managed in Sanity CMS",
    ],
    metrics: [
      { value: "9", label: "Specialist fields" },
      { value: "1", label: "Coordinator per person" },
      { value: "2", label: "Working days to reply" },
    ],
    services: ["UI/UX design", "Custom Next.js website", "Sanity CMS", "Illustration system"],
    tags: ["Healthcare", "Mental health", "CMS"],
    pages: [
      { label: "Home", d: "/work/tut-p0-d.jpg", m: "/work/tut-p0-m.jpg", dW: 1100, dH: 6000, mW: 440, mH: 7085 },
      { label: "Services", d: "/work/tut-p1-d.jpg", m: "/work/tut-p1-m.jpg", dW: 1100, dH: 2814, mW: 440, mH: 3194 },
      { label: "Team", d: "/work/tut-p2-d.jpg", m: "/work/tut-p2-m.jpg", dW: 1100, dH: 3677, mW: 440, mH: 3452 },
    ],
  },
  {
    slug: "cocomiles",
    name: "Cocomiles",
    category: "Website",
    stack: "Next.js + Sanity",
    year: "2026",
    url: "https://cocomiles.in/",
    summary:
      "A Kerala travel house online: tours, stays, destinations and cruises, with every enquiry reaching one team.",
    overview:
      "Cocomiles Tour & Travel books flights, hotels, holidays, cruises and custom tours across Kerala and beyond. We built a rich, image-led travel site where tours, destinations, hotels, blog posts and traveller stories are all managed in Sanity, and every page leads to an enquiry.",
    challenge:
      "Travel is bought on feeling. The site had to show off Kerala's landscapes, carry a large and changing catalogue of tours and stays, and still make it effortless to ask for a quote.",
    solution:
      "A photo-forward design with destination and travel-style browsing, detailed tour pages with day-by-day itineraries, searchable tours from the home page, and enquiry forms throughout. The whole catalogue lives in Sanity, so the team updates prices and itineraries themselves.",
    highlights: [
      "Tours, hotels & destinations in one catalogue",
      "Day-by-day itinerary pages",
      "Search and browse by travel style",
      "Enquiries from every page",
    ],
    metrics: [
      { value: "6", label: "Travel services" },
      { value: "8", label: "Kerala regions" },
    ],
    services: ["Custom Next.js website", "Sanity CMS", "UI/UX design", "Lead capture"],
    tags: ["Travel", "Tourism", "CMS"],
    pages: [
      { label: "Home", d: "/work/cocomiles-p0-d.jpg", m: "/work/cocomiles-p0-m.jpg", dW: 1100, dH: 10438, mW: 440, mH: 10240 },
      { label: "Tours", d: "/work/cocomiles-p1-d.jpg", m: "/work/cocomiles-p1-m.jpg", dW: 1100, dH: 4930, mW: 440, mH: 6661 },
      { label: "Destinations", d: "/work/cocomiles-p2-d.jpg", m: "/work/cocomiles-p2-m.jpg", dW: 1100, dH: 4559, mW: 440, mH: 4928 },
    ],
  },
  {
    slug: "soul-wellness",
    name: "Soul Wellness",
    category: "Website",
    stack: "Next.js + Sanity",
    year: "2026",
    url: "https://soulwellness.life/",
    summary:
      "Integrative support for mind, body and soul: a calm, personal site for counselling, mindful nutrition, yoga and meditation.",
    overview:
      "Soul Wellness is Manisha Singh's practice for people navigating chronic illness and life's harder chapters, through emotional wellness, mindful nutrition, yoga and meditation. We built a gentle, personal website with a page builder in Sanity, so new programmes and resources go live without a developer.",
    challenge:
      "A wellness practice built on lived experience needs a site that feels personal and quiet, not clinical or salesy, while still guiding visitors to the right programme and an easy first conversation.",
    solution:
      "A soft, editorial design led by Manisha's story, clear paths into each area of support, and a contact form that routes each enquiry by topic. Pages are stacked from reusable sections in Sanity, with analytics, enquiries and site health visible right inside the CMS.",
    highlights: [
      "Personal, story-led design",
      "Page builder in Sanity CMS",
      "Enquiries routed by topic",
      "Analytics & health checks in the CMS",
    ],
    metrics: null,
    services: ["UI/UX design", "Custom Next.js website", "Sanity page builder", "SEO"],
    tags: ["Wellness", "Personal brand", "CMS"],
    pages: [
      { label: "Home", d: "/work/soulwellness-p0-d.jpg", m: "/work/soulwellness-p0-m.jpg", dW: 1100, dH: 5196, mW: 440, mH: 6667 },
      { label: "Emotional wellness", d: "/work/soulwellness-p1-d.jpg", m: "/work/soulwellness-p1-m.jpg", dW: 1100, dH: 4201, mW: 440, mH: 5811 },
    ],
  },
  {
    slug: "arttech-institute",
    name: "Art Tech Institute",
    category: "Website",
    stack: "Next.js",
    year: "2026",
    url: "https://www.arttechbsp.com/",
    summary:
      "A job-focused computer institute in Bilaspur: a website that turns course searches into demo-class bookings.",
    overview:
      "Art Tech Institute trains students and professionals in Advanced Excel, Power BI, Data Analytics, Tally Prime and AI tools. We built the institute's main website: classroom and online courses, student reviews and a free demo-class booking flow, with every lead saved to a database and emailed to the team.",
    challenge:
      "Students compare several institutes before choosing one. The site had to rank for local course searches, show real outcomes, and make booking a demo class the obvious next step.",
    solution:
      "A course-first homepage with who-it's-for and why-it-matters for every programme, links into the online course catalogue, reviews and impact numbers, and demo and contact forms that store each lead and notify the team by email.",
    highlights: [
      "Built for local course searches",
      "Demo-class booking flow",
      "Leads saved and emailed instantly",
      "Links into the online LMS",
    ],
    metrics: [
      { value: "1000+", label: "Learners trained" },
      { value: "4.8", label: "Google rating" },
    ],
    services: ["Custom Next.js website", "Lead capture", "Local SEO", "UI/UX design"],
    tags: ["Education", "Local business", "Lead gen"],
    pages: [
      { label: "Home", d: "/work/arttech-p0-d.jpg", m: "/work/arttech-p0-m.jpg", dW: 1100, dH: 12528, mW: 440, mH: 20871 },
    ],
  },
  {
    slug: "arttech-lms",
    name: "Art Tech Online",
    category: "Web app",
    stack: "Next.js",
    year: "2026",
    url: "https://online.arttechbsp.com/",
    summary:
      "A full learning platform: video courses, paid workshops, bundles, certificates and WhatsApp updates, built for an institute with 1,000+ learners.",
    overview:
      "Art Tech Online is the institute's own LMS. Learners buy courses, bundles and live workshops, watch lessons chapter by chapter, track progress and earn certificates anyone can verify online. The team runs everything from an admin dashboard with sales and engagement analytics.",
    challenge:
      "The institute was selling online courses and workshops through a patchwork of tools. They needed one platform that handles payments, video, progress and certificates, and keeps learners informed on WhatsApp without manual work.",
    solution:
      "A Next.js and Prisma platform with Clerk sign-in, Razorpay payments, Mux video streaming, course progress tracking and verifiable certificates. Workshop and purchase messages go out on WhatsApp through a background queue, with email receipts and analytics for the team.",
    highlights: [
      "Courses, workshops & bundles with Razorpay",
      "Mux video lessons & progress tracking",
      "Verifiable certificates",
      "Automated WhatsApp & email updates",
    ],
    metrics: [
      { value: "1000+", label: "Professionals" },
      { value: "4.8", label: "Google rating" },
    ],
    services: ["Web app development", "Payments integration", "WhatsApp automation", "Admin analytics"],
    tags: ["EdTech", "LMS", "Payments"],
    pages: [
      { label: "Home", d: "/work/arttechlms-p0-d.jpg", m: "/work/arttechlms-p0-m.jpg", dW: 1100, dH: 4948, mW: 440, mH: 7794 },
      { label: "Course bundles", d: "/work/arttechlms-p2-d.jpg", m: "/work/arttechlms-p2-m.jpg", dW: 1100, dH: 2638, mW: 440, mH: 3676 },
    ],
  },
  {
    slug: "iwish-automation",
    name: "iWish Academy",
    category: "Automation",
    stack: "n8n",
    year: "2026",
    summary:
      "A lead-to-enrolment pipeline in n8n: every trial booked, reminded, followed up, invoiced and enrolled without anyone copying data between tools.",
    overview:
      "iWish Academy runs live online classes. We built the automation behind their trial funnel: four n8n workflows that connect the website, Zoho CRM, the Wise.live classroom, WhatsApp, email and Zoho Books. A trial booking becomes a CRM lead, a student, a scheduled class and a series of reminders; a payment becomes a GST invoice, an enrolled student and paid classes.",
    challenge:
      "Every new trial meant copying details between the website, the CRM and the classroom, sending reminders by hand, chasing no-shows and raising invoices one by one. Leads slipped through, and the team spent their day on admin instead of students.",
    solution:
      "Rule-based n8n workflows for each stage: booking with slot checks and conflict alerts, timed WhatsApp and email reminders, attendance-based follow-ups, and payment handling that creates the invoice, converts the lead and registers paid classes. A separate workflow alerts the team the moment any step fails.",
    highlights: [
      "Website form to booked trial class in seconds",
      "24h, 1h and start-time reminders on WhatsApp & email",
      "No-show and attendee follow-ups by attendance",
      "GST invoice, enrolment and class credits on payment",
    ],
    metrics: [
      { value: "992", label: "Runs in 7 days" },
      { value: "0.1%", label: "Failure rate" },
      { value: "6", label: "Tools connected" },
    ],
    services: ["Workflow automation", "CRM integration", "WhatsApp automation", "Payments & invoicing"],
    tags: ["Automation", "EdTech", "n8n"],
    pages: [
      { label: "Overview", d: "/work/iwish-p0-d.jpg", m: "/work/iwish-p0-m.jpg", dW: 1100, dH: 1717, mW: 440, mH: 2417 },
      { label: "Lead & trial booking", d: "/work/iwish-p1-d.jpg", m: "/work/iwish-p1-m.jpg", dW: 1100, dH: 2059, mW: 440, mH: 1866 },
      { label: "Payment & enrolment", d: "/work/iwish-p2-d.jpg", m: "/work/iwish-p2-m.jpg", dW: 1100, dH: 1777, mW: 440, mH: 1592 },
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
