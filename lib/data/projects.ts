import type { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: 1,
    title: "ICMAB",
    description:
      "Journal management platform with landing page sections, journal submission flows, and member management built with Next.js.",
    features: [
      "Landing page sections: Notices, Events, News, Digital Study, Jobs, For Employers",
      "Home Success Story section with video and responsive enhancements",
      "Journal submission, filtering, error handling, and author revision flows",
      "Feedback survey modal for authenticated and guest users",
      "Journal listing with grid/list toggle, banner support, pagination, and search",
    ],
    techStack: ["Next.js", "Javascript", "React", "Tailwind CSS", "REST API"],
    image: "https://i.ibb.co.com/4g7mdScX/Screenshot-2026-06-23-235626.png",
    liveLink: "https://icmab.gov.bd/",
    detailsLink: "/details/1",
    longDescription:
      "Developed the landing page and journal management system for ICMAB, implementing multiple dynamic sections with full API integration and responsive UI design.",
    challenges: [
      "Implementing complex journal submission and author revision workflows",
      "Building flexible grid/list views with search and pagination",
      "Handling authenticated and guest user feedback survey flows",
    ],
    solutions: [
      "Structured modular page sections with reusable API integration patterns",
      "Applied robust error handling and filtering for journal management",
      "Built responsive UI components for all landing page sections",
    ],
    futurePlans: [
      "Enhanced analytics for journal submissions and readership",
      "Advanced search and filtering capabilities",
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=450&fit=crop",
      "https://i.ibb.co.com/4g7mdScX/Screenshot-2026-06-23-235626.png",
    ],
  },
  {
    id: 2,
    title: "Aurora Specialized Hospital",
    description:
      "Hospital website frontend with doctor listings, departments, news, and appointment management built with Next.js.",
    features: [
      "Doctor Card components and Doctor/Board landing, listing, and details pages",
      "News sections with animation, filtering, and detail pages",
      "Contact Us page with API integration",
      "Departments listing page with card layouts",
      "Appointment forms and Find Doctor feature",
    ],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "REST API"],
    image: "https://i.ibb.co.com/wZRwB3dS/Screenshot-2026-06-23-235902.png",
    liveLink: "https://aurora.hospital/",
    detailsLink: "/details/2",
    longDescription:
      "Built a hospital website frontend with reusable components, optimized UI/UX, and API integration for doctors, news, departments, and appointment management.",
    challenges: [
      "Designing intuitive doctor discovery and appointment booking flows",
      "Integrating dynamic banners, Google Maps, and API-based content",
      "Building reusable components for consistent hospital branding",
    ],
    solutions: [
      "Created modular Doctor Card and department listing components",
      "Integrated Google Maps and API-driven dynamic banners",
      "Developed About, Chairman, and Managing Director message pages",
    ],
    futurePlans: [
      "Online appointment scheduling with calendar integration",
      "Patient portal for medical records access",
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1519494026896-80bcd26d5fab?w=800&h=450&fit=crop",
      "https://i.ibb.co.com/wZRwB3dS/Screenshot-2026-06-23-235902.png",
    ],
  },
  {
    id: 3,
    title: "Hello English",
    description:
      "Educational platform frontend with blog management, quiz integration, admin dashboard, and course listings using Next.js.",
    features: [
      "Blog sections: banner, popular blogs, latest blogs, sidebar, social sharing",
      "Quiz integration and Start Quiz button within blog details",
      "Admin Dashboard: full blog management with CKEditor image uploads",
      "Featured course landing and Learning Journey sections",
      "Google Translate integration and autocomplete search",
    ],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "REST API"],
    image: "https://i.ibb.co.com/8nz3R9Yn/Screenshot-2026-06-23-235245.png",
    liveLink: "https://www.hellowenglish.com/en/",
    detailsLink: "/details/3",
    longDescription:
      "Developed a comprehensive frontend for an educational platform, implementing responsive and interactive UI components, admin dashboards, and dynamic content integration.",
    challenges: [
      "Building admin blog management with rich text and image uploads",
      "Integrating quiz functionality within blog content",
      "Optimizing performance with skeleton loaders and mobile navbar fixes",
    ],
    solutions: [
      "Implemented CKEditor for admin blog create, edit, and delete workflows",
      "Added animated Home Blog sections and Success Stats dashboard",
      "Applied API-based sorting for courses and subscription packages",
    ],
    futurePlans: [
      "Enhanced quiz analytics and progress tracking",
      "Expanded course subscription management features",
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=450&fit=crop",
    ],
  },
  {
    id: 4,
    title: "Pankowri Publications",
    description:
      "Publications platform frontend featuring books, novels, and poems sections with modern responsive UI using Next.js.",
    features: [
      "Recently Published Books, Stock Books, Novels, and Poems sections",
      "Highlight section above footer and modern responsive footer",
      "Consistent modern UI styling across all landing page sections",
      "Modern card designs with responsive layouts",
    ],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=450&fit=crop",
    liveLink: "https://www.pankowri.com/",
    detailsLink: "/details/4",
    longDescription:
      "Implemented landing page features with modern card designs, consistent UI, and responsive layouts for publications and books.",
    challenges: [
      "Designing engaging book showcase sections with consistent styling",
      "Building responsive card layouts for diverse publication types",
      "Maintaining visual consistency across all landing page sections",
    ],
    solutions: [
      "Applied unified modern UI styling across all sections",
      "Built dedicated sections for books, novels, and poems",
      "Created highlight and footer sections with responsive design",
    ],
    futurePlans: [
      "E-commerce integration for direct book purchases",
      "Author profiles and publication search functionality",
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=450&fit=crop",
    ],
  },
  {
    id: 5,
    title: "Ledars NGO",
    description:
      "NGO management system frontend with procurement, inventory, RBAC, and organizational workflow modules using Next.js.",
    features: [
      "Procurement Management: vendor invitation, RFQ, quotation evaluation, purchase orders",
      "Inventory Management: stock tracking, warehouse management, asset monitoring",
      "Role-Based Access Control with user-wise and module-wise permissions",
      "Beneficiary Management, HRM, User Management, and Dashboard modules",
    ],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "REST API"],
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628903322?w=800&h=450&fit=crop",
    detailsLink: "/details/5",
    longDescription:
      "Worked as a Frontend Developer on the LEADARS NGO Management System, developing responsive and user-friendly web interfaces for procurement, inventory, user management, and organizational workflow automation while ensuring seamless integration with backend APIs.",
    challenges: [
      "Building complex procurement and approval workflow interfaces",
      "Implementing granular RBAC across multiple system modules",
      "Designing inventory tracking and reporting dashboards",
    ],
    solutions: [
      "Developed comprehensive Procurement Management Module with full workflow UI",
      "Built complete Inventory Management System with stock and warehouse views",
      "Contributed to Beneficiary Management, HRM, and Reporting modules",
    ],
    futurePlans: [
      "Advanced reporting and analytics dashboards",
      "Mobile-responsive workflow notifications",
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1559027615-cd4628903322?w=800&h=450&fit=crop",
    ],
  },
  {
    id: 6,
    title: "Child Tracking",
    description:
      "Dashboard frontend for child tracking with charts, tables, and pixel-perfect Figma design implementation.",
    features: [
      "Dashboard with pie charts, column charts, and data tables",
      "Pixel-perfect Figma design implementation",
      "Responsive layouts and consistent UI patterns",
    ],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Charts"],
    image:
      "https://images.unsplash.com/photo-1503454537844-207369e9d1c0?w=800&h=450&fit=crop",
    detailsLink: "/details/6",
    longDescription:
      "Developed a dashboard frontend for child tracking with charts, tables, and responsive layouts following Figma design specifications.",
    challenges: [
      "Translating complex Figma designs into pixel-perfect components",
      "Integrating multiple chart types with dynamic data",
      "Ensuring responsive behavior across all screen sizes",
    ],
    solutions: [
      "Implemented pie charts, column charts, and data tables on dashboard",
      "Applied consistent UI patterns throughout the application",
      "Built fully responsive layouts matching design specifications",
    ],
    futurePlans: [
      "Real-time data updates for tracking metrics",
      "Export and reporting functionality",
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1503454537844-207369e9d1c0?w=800&h=450&fit=crop",
    ],
  },
  {
    id: 7,
    title: "Deshihutt",
    description:
      "Full-stack e-commerce platform with product listing, cart, checkout, and admin operations using Next.js and Node.js.",
    features: [
      "Product listing, product details, cart, and checkout flows",
      "RESTful APIs for products, orders, users, and admin operations",
      "MongoDB integration for product, order, and user data management",
      "Authentication and role-based access control for admin and customers",
      "Facebook Pixel and tracking systems for marketing analytics",
    ],
    techStack: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TypeScript",
      "Tailwind CSS",
    ],
    image: "https://i.ibb.co.com/pr6WC1Wp/Screenshot-2026-06-23-234717.png",
    liveLink: "https://www.deshihutt.com/",
    detailsLink: "/details/7",
    longDescription:
      "Developed a full-stack e-commerce platform with responsive frontend interfaces and RESTful backend APIs, including authentication, role-based access control, and marketing analytics integration.",
    challenges: [
      "Building seamless cart and checkout user experience",
      "Implementing secure authentication for admin and customer roles",
      "Configuring Facebook Pixel and tracking for marketing analytics",
    ],
    solutions: [
      "Built responsive Next.js frontend for complete shopping flows",
      "Developed RESTful APIs with MongoDB for efficient data management",
      "Handled full-stack deployment, debugging, and production optimization",
    ],
    futurePlans: [
      "Payment gateway integration expansion",
      "Advanced inventory and order management features",
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1472851298517-98fbfac12b34?w=800&h=450&fit=crop",
      "https://i.ibb.co.com/pr6WC1Wp/Screenshot-2026-06-23-234717.png",
    ],
  },
  {
    id: 8,
    title: "WorkSync",
    description:
      "An industry-grade employee management system for tracking work hours, salary requests, HR approvals, and admin control with responsive design.",
    features: [
      "Employee dashboard with workSheet and salary history",
      "HR dashboard to manage employee work hours and salary requests",
      "Admin dashboard to approve salary payments and manage users",
      "Role-based access control",
      "Public user message review system",
      "Responsive UI with Tailwind CSS and DaisyUI",
    ],
    techStack: [
      "React",
      "TanStack Query",
      "Tailwind CSS",
      "DaisyUI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MVC pattern",
      "Firebase Authentication",
    ],
    image: "https://i.ibb.co/yHmCdMQ/Screenshot-2025-07-26-023130.png",
    liveLink: "https://worksync-by-imran.web.app/",
    githubLink:
      "https://github.com/programmarimran/WorkSync-client-assignment_12",
    detailsLink: "/details/8",
    longDescription: `WorkSync is a comprehensive employee management system designed for industries to efficiently manage work hours, salary approvals, and employee data. It provides tailored dashboards for Employees, HR, and Admin with robust role-based features and a clean responsive UI.`,
    challenges: [
      "Implementing secure role-based access with Firebase Authentication",
      "Syncing data efficiently with TanStack Query and MongoDB",
      "Designing responsive and user-friendly dashboards for different roles",
    ],
    solutions: [
      "Used Firebase for authentication and authorization",
      "Applied TanStack Query for real-time data fetching and caching",
      "Built modular React components with Tailwind CSS and DaisyUI",
    ],
    futurePlans: [
      "Add real-time chat for employees and HR/Admin",
      "Integrate advanced reporting and analytics",
      "Mobile app version for on-the-go management",
    ],
    screenshots: ["https://i.ibb.co/6vJ6SPQ/work-sync-dashboard.png"],
  },
  {
    id: 9,
    title: "HireNest",
    description:
      "A service marketplace platform where users can book services and sellers can offer services through a role-based system.",
    features: [
      "Role-based dashboards for users and sellers with secure navigation",
      "Service booking system with invoice generation and download",
      "Review and rating system for services",
      "Fully responsive UI with clean and modern interface patterns",
    ],
    techStack: [
      "React",
      "Tailwind CSS",
      "DaisyUI",
      "Firebase",
      "Node.js",
      "MongoDB",
      "Express.js",
      "JavaScript (ES6+)",
    ],
    image: "https://i.ibb.co/BVQr3GLY/Screenshot-2025-06-25-114535.png",

    liveLink: "https://hire-nest-by-imran.web.app/",
    githubLink:
      "https://github.com/programmarimran/HireNest-client-assignment_11",
    detailsLink: "/details/9",
    longDescription: `HireNest is a service marketplace platform where users can book services and sellers can offer services through a role-based system. It features secure user authentication, service booking with downloadable invoices, and a review and rating system.`,
    challenges: [
      "Building secure role-based navigation for users and sellers",
      "Generating downloadable invoices for service bookings",
      "Implementing review and rating system for service quality",
    ],
    solutions: [
      "Applied Firebase Authentication with role-based dashboard routing",
      "Implemented invoice generation and download functionality",
      "Designed fully responsive UI with clean interface patterns",
    ],
    futurePlans: [
      "Add real-time chat between service providers and clients",
      "Enhanced seller analytics and booking management",
      "Mobile app version",
    ],
    screenshots: ["https://i.ibb.co/m7hkvnK/Screenshot-2025-06-25-145347.png"],
  },
  {
    id: 10,
    title: "DiverseDish",
    description:
      "A recipe app offering diverse dishes from multiple countries with search and filter features.",
    features: [
      "Recipe search & filter",
      "Add & update recipes",
      "Rating and reviews system",
      "Dark/light mode toggle",
    ],
    techStack: [
      "React",
      "Tailwind CSS",
      "DaisyUI",
      "Firebase",
      "Node.js",
      "MongoDB",
      "Express.js",
      "JavaScript (ES6+)",
    ],
    image: "https://i.ibb.co/m7hkvnK/Screenshot-2025-06-25-145347.png",
    liveLink: "https://diversedish.example.com",
    githubLink:
      "https://github.com/programmarimran/DiverseDish-client-assignment_10",
    detailsLink: "/details/10",
    longDescription: `DiverseDish is a culinary recipe platform that showcases dishes from various countries, allowing users to explore, search, and add recipes. It includes features like rating and reviews, user authentication, and a pleasant UI with dark mode support.`,
    challenges: [
      "Managing recipe data synchronization with Firebase",
      "Implementing efficient search and filter logic",
      "Handling form updates and validations",
    ],
    solutions: [
      "Used Firebase Firestore for real-time data syncing",
      "Applied debounce and optimized filter functions",
      "Integrated React Hook Form for smooth validations",
    ],
    futurePlans: [
      "Add meal planning and grocery list features",
      "Enable social sharing of favorite recipes",
      "Support multi-language content",
    ],
    screenshots: ["https://i.ibb.co/BVQr3GLY/Screenshot-2025-06-25-114535.png"],
  },
  {
    id: 11,
    title: "Curiobox",
    description:
      "A subscription box service delivering educational and knowledge-based materials for kids monthly or as one-time purchases.",
    features: [
      "Monthly subscription and one-time purchase options",
      "Curated educational kits with puzzles, booklets, and creative tools",
      "Parent and kid friendly UI",
      "Easy checkout and payment integration",
    ],
    techStack: ["React", "Tailwind CSS", "JavaScript", "ES6", "Stripe API"],
    image: "https://i.ibb.co.com/GQ8v9MBw/Screenshot-2026-06-24-000802.png",
    liveLink: "https://curiobox-by-imran.web.app/",
    githubLink: "https://github.com/programmarimran/CurioBox-assignment_9",
    detailsLink: "/details/11",
    longDescription: `Curiobox is a curated subscription service aimed at nurturing children's curiosity and learning through monthly boxes containing puzzles, booklets, and creative tools. It supports both monthly subscriptions and one-time purchases with seamless checkout.`,
    challenges: [
      "Designing an engaging UI for kids and parents",
      "Managing subscription payments securely",
      "Curating age-appropriate educational content",
    ],
    solutions: [
      "Used Tailwind CSS and DaisyUI for vibrant UI",
      "Integrated Stripe API for secure payments",
      "Collaborated with educators to select content",
    ],
    futurePlans: [
      "Add activity tracking and progress reports",
      "Introduce gift subscription options",
      "Mobile app with interactive AR features",
    ],
    screenshots: [
      "https://i.ibb.co/7Nxt2pZS/Screenshot-2025-06-25-162822.png",
      "https://i.ibb.co.com/GQ8v9MBw/Screenshot-2026-06-24-000802.png",
    ],
  },
];

export function getProjectById(id: number): Project | undefined {
  return projectsData.find((project) => project.id === id);
}
