/*
  All project data lives here. Each card on the home page and each case-study page
  (project.html?id=...) is built from this list.

  To add details to a project, fill these optional fields:
    overview:  ["paragraph", "paragraph"]
    sections:  [{ title: "The problem", body: ["paragraph"], list: ["point", "point"] }]
    figma:     "https://www.figma.com/..."
    live:      "https://..."
    stats:     [{ value: "2", label: "weeks" }]
    screens:   [{ title: "Screen name", bold: "Bold part", img: "images/screens/x.jpg" }]
  When "screens" is set, the case-study page shows these real text titles + screen images.
  Without it, the page falls back to the single long design image.
  Fields left empty are simply not shown on the page.
*/
window.PROJECTS = [
  {
    id: "marketplace", featured: true, demo: "apps/marketplace/index.html", designBg: "#0d0d0d",
    title: "Service Marketplace App", year: "2025", platform: "Mobile app", industry: "Services",
    summary: "A mobile app where vendors offer their services and users find and book them fast.",
    tags: ["Mobile app", "Marketplace"],
    role: "UI/UX Designer", tools: "Figma",
    overview: [
      "This application was designed to facilitate service delivery by vendors, creating an efficient platform for interaction between vendors and users. With a focus on smooth user experience and quick access to services, it enables vendors to present their offerings in an effective and professional manner.",
      "The user interface follows a minimal and user-centered design approach, allowing users to easily find the information they need at any stage of the process with just a quick glance.",
    ],
    sections: [
      { title: "Admin panel", body: ["To support efficient service management, a dedicated admin panel was also designed. It enables seamless monitoring, management, and updating of services in one central place."] },
      { title: "Result", body: ["With its emphasis on intuitive UX and fast service access, the app helps vendors deliver their services more efficiently, while users enjoy a straightforward and purposeful interaction with the platform."] },
    ],
  },
  {
    id: "erp", featured: true,
    title: "ERP Design", year: "2026", platform: "Web platform", industry: "Gov-tech",
    summary: "Unifying municipal resources, finance and health services into one platform for city staff.",
    tags: ["Research", "Information architecture", "Design system"],
    role: "UI/UX Designer", tools: "Figma, ChatGPT",
    overview: [
      "A municipality runs HR, tasks, finance, forms and access in separate tools. **One ERP platform brings them together for city staff**, with admin-defined roles so each person sees only what they need. The project is still in active development.",
    ],
    sections: [
      { title: "My role", body: ["I am the UI/UX designer on this product:"], list: [
        "**I research and design the modules**: HR, task boards, investment funds, a form builder, a process builder and access control.",
        "**I designed the information architecture and a shared design system**, so every module feels like one product.",
        "**I built a live, coded version of the design** with AI-assisted coding.",
      ] },
      { title: "Outcome", body: ["**One consistent platform instead of scattered tools**, plus a live build that shows the real flows."] },
    ],
    // Screenshots taken from the live build
    screens: [
      { bold: "HR", title: "Employee list & profile", desc: "Search and filter staff, then open a full profile right next to the list.", img: "images/screens/erp/list.jpg" },
      { bold: "TaskManage", title: "Project board", desc: "A board for tracking each team’s tasks by status.", img: "images/screens/erp/tasks.jpg" },
      { bold: "Trade", title: "Investment funds", desc: "Employees compare funds and invest, with the price history in a side panel.", img: "images/screens/erp/invest.jpg" },
      { bold: "FormBuilder", title: "Form designer", desc: "Build forms by placing fields on a canvas, no code needed.", img: "images/screens/erp/forms.jpg" },
      { bold: "BPMS", title: "Process builder", desc: "Draw a department’s workflow as a visual process.", img: "images/screens/erp/proc.jpg" },
      { bold: "ACL", title: "Access control", desc: "Admins decide exactly what each role can see and do.", img: "images/screens/erp/acl.jpg" },
    ],
    live: "https://nastaranmrz.github.io/ERP",
  },
  {
    id: "asnad", featured: true, designBg: "#0d0d0d",
    title: "Asnad — Document AI", year: "2026", platform: "Web app", industry: "Logistics",
    summary: "An AI platform that reads, checks and files transport documents — waybills, freight invoices and more.",
    tags: ["AI", "Product design"],
    live: "https://nastaranmrz.github.io/Asnad/",
  },
  {
    id: "payment", demo: "apps/payment/index.html", designBg: "#0d0d0d",
    title: "Dana Payment Page Design", year: "2025", platform: "Web", industry: "Fintech",
    summary: "Designing a clear, trustworthy payment page.",
    tags: ["Payment page", "UI design"],
    role: "UI/UX Designer", tools: "Figma",
    overview: ["Design of a payment page that makes checkout clear, quick and trustworthy."],
    sections: [],
  },
  {
    id: "admin-panel", featured: true, demo: "apps/admin-panel/index.html", designBg: "#0d0d0d",
    title: "Vendor Admin Panel", year: "2025", platform: "Web app", industry: "Services",
    summary: "One clean panel for vendors to manage their services and customers.",
    tags: ["Admin panel", "UX"],
    role: "UI/UX Designer", tools: "Figma",
    overview: [
      "The admin panel of this application was designed with special attention to smooth user experience and visual appeal. Every user flow and process has been carefully crafted to ensure that interacting with the panel is simple, fast, and enjoyable.",
      "Vendors can easily add, edit, or manage their services through the panel, and all updates are instantly and seamlessly reflected in the user-facing app. The panel’s clean and intuitive interface supports efficient service management, helping vendors optimize their operations with minimal complexity.",
    ],
    sections: [],
  },
  {
    id: "education", featured: true, demo: "apps/education/index.html", designBg: "#0d0d0d",
    title: "Educational App Redesign", year: "2025", platform: "Mobile app", industry: "Education",
    summary: "Redesigning a course-registration app with a clearer, friendlier interface.",
    tags: ["Redesign", "Mobile app"],
    role: "UI/UX Designer", tools: "Figma",
    overview: [
      "This application was originally developed to manage user registration for an educational program, but it suffered from a poor and ineffective user interface and experience. I was assigned to redesign the app with the goal of improving both its UI and UX.",
    ],
    sections: [
      { title: "Goal", body: ["Create a visually appealing and user-friendly design that offers a smooth, pleasant, yet highly functional experience — making interaction both enjoyable and efficient."] },
      { title: "Approach", body: ["I applied minimal, user-centered design principles to simplify navigation and improve access to key features. These changes improved the overall experience and helped strengthen user trust and satisfaction with the brand."] },
    ],
  },
  {
    id: "subscription-dashboard", demo: "apps/subscription/index.html", designBg: "#0d0d0d",
    title: "Subscription Dashboard", year: "2025", platform: "Web app", industry: "SaaS",
    summary: "Subscription status at a glance for students and business owners.",
    tags: ["Dashboard", "UI"],
    role: "UI/UX Designer", tools: "Figma",
    overview: [
      "This project involved designing a subscription sales dashboard for two user types — students and business owners. The interface was designed in a minimal, user-friendly style so users can scan the page at first glance and easily identify each section.",
    ],
    sections: [
      { title: "Subscription status at a glance", list: [
        "When a subscription is active, the page is highlighted in green, giving users an immediate visual confirmation.",
        "When a subscription has expired, the page turns red to clearly alert the user.",
        "Start and end dates are shown in calendar-style boxes, so the exact subscription period is easy to read.",
      ] },
    ],
  },
];

window.CONTACT = {};
