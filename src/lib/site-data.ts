export type Service = {
  slug: string;
  title: string;
  icon: string;
  tagline: string;
  description: string;
  features: string[];
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "architectural-design",
    title: "Architectural Design",
    icon: "Landmark",
    tagline: "Designs that balance vision, function and buildability.",
    description:
      "From concept to construction documents, our architects craft spaces that respond to your program, site and budget — modelled and coordinated in Revit from day one so the design you approve is the building you get.",
    features: [
      "Concept & schematic design",
      "Detailed design & construction documents",
      "3D modelling & visualisation in Revit",
      "Code compliance & permit coordination",
      "Material & finish selection",
    ],
    deliverables: ["Concept packages", "Permit sets", "Tender documents", "Revit models & families"],
  },
  {
    slug: "mep-engineering",
    title: "MEP Engineering",
    icon: "Wrench",
    tagline: "Mechanical, electrical and plumbing systems engineered to perform.",
    description:
      "Our MEP engineers design HVAC, electrical, and plumbing systems that are efficient, maintainable and fully coordinated — using Revit MEP to catch clashes before they reach site.",
    features: [
      "HVAC design & load calculations",
      "Electrical power, lighting & low-voltage",
      "Plumbing & sanitary systems",
      "Fire protection systems",
      "Energy modelling & sustainability",
    ],
    deliverables: ["MEP design reports", "Revit MEP models", "Coordination drawings", "BIM clash reports"],
  },
  {
    slug: "bim-revit-modeling",
    title: "BIM & Revit Modeling",
    icon: "Boxes",
    tagline: "Intelligent models, not just drawings.",
    description:
      "We build structured, data-rich Revit models with custom families, worksharing and LOD discipline — the backbone for coordinated, clash-free project delivery across every discipline.",
    features: [
      "Architectural & structural Revit modeling",
      "MEP Revit modeling & systems",
      "Custom parametric families",
      "LOD 200–400 deliverables",
      "4D/5D model integration",
    ],
    deliverables: ["Discipline models", "Family libraries", "Clash detection reports", "Model audit documents"],
  },
  {
    slug: "mep-coordination",
    title: "MEP Coordination",
    icon: "GitMerge",
    tagline: "Clash-free zones before concrete is poured.",
    description:
      "Using federated Revit models and Navisworks, we coordinate every discipline into one constructible model — resolving clashes in the office, not on the ladder.",
    features: [
      "Federated model coordination",
      "Clash detection & resolution",
      "Shop drawing review",
      "Installation sequencing",
      "As-built model delivery",
    ],
    deliverables: ["Clash reports", "Coordinated models", "Shop drawing sets", "As-built documentation"],
  },
  {
    slug: "construction-documents",
    title: "Construction Documents",
    icon: "FileStack",
    tagline: "Drawings and specs that leave no room for guesswork.",
    description:
      "Complete, permit-ready construction document sets produced from coordinated Revit models — clear, consistent and contractor-friendly.",
    features: [
      "Permit & tender drawing sets",
      "Architectural & MEP detailing",
      "Specifications & schedules",
      "Revit-driven documentation",
      "Revision & issue management",
    ],
    deliverables: ["Drawing sets", "Spec books", "Schedules", "Revit documentation models"],
  },
  {
    slug: "project-management",
    title: "Project Management",
    icon: "ClipboardList",
    tagline: "Your project on time, on budget, on model.",
    description:
      "From kickoff to handover, we manage scope, schedule and coordination across owners, architects and builders — so the triangle of collaboration actually works.",
    features: [
      "Scope & budget management",
      "Schedule & milestone tracking",
      "Design-builder coordination",
      "RFI & submittal management",
      "Quality & closeout management",
    ],
    deliverables: ["Project plans", "Progress reports", "Coordination meeting minutes", "Closeout packages"],
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "villa-residence",
    title: "Cantilever Villa Residence",
    category: "Architecture + MEP",
    location: "Residential",
    year: "2025",
    image: "/images/project-1.jpg",
    description:
      "A cantilevered family villa delivered through fully coordinated Revit models — architectural, structural and MEP designed together from concept to handover.",
  },
  {
    slug: "commercial-office",
    title: "Open-Plan Corporate Office",
    category: "MEP + BIM",
    location: "Commercial",
    year: "2024",
    image: "/images/project-2.jpg",
    description:
      "A 3,200 m² open-plan office with exposed MEP systems — every duct, conduit and sprinkler line modelled in Revit MEP and coordinated to zero major clashes.",
  },
  {
    slug: "sustainable-community",
    title: "Sustainable Community Hub",
    category: "Architecture + MEP",
    location: "Community",
    year: "2024",
    image: "/images/project-3.jpg",
    description:
      "A green-roofed community building with integrated solar and low-energy MEP systems, modelled end-to-end in Revit with energy analysis driving the design.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "minilamisam coordinated our architect, structural and MEP models in Revit and killed every major clash before site works started. Zero rework on services.",
    name: "Omar Khalil",
    role: "Developer, Commercial Project",
  },
  {
    quote:
      "The MEP design was clear, buildable and fully documented. Their Revit models saved us weeks of coordination meetings.",
    name: "Sarah Mitchell",
    role: "Project Manager, Contractor",
  },
  {
    quote:
      "As an owner I finally understood the design — 3D models, walkthroughs and honest coordination between everyone involved.",
    name: "James Carter",
    role: "Property Owner",
  },
];

export const STATS = [
  { value: "120+", label: "Projects delivered" },
  { value: "15+", label: "Years of experience" },
  { value: "98%", label: "Clash-free handovers" },
  { value: "24/7", label: "Support & revisions" },
];

export const FAQS = [
  {
    q: "Why does minilamisam work in Revit for everything?",
    a: "Revit keeps architecture, structure and MEP in one intelligent model. That means fewer coordination errors, faster document updates, and a digital twin of your building you can use long after handover.",
  },
  {
    q: "Do you work with the owner's own architect or builder?",
    a: "Yes — we step into the triangle as the coordination partner. We can design the architecture and MEP ourselves, or take your existing design and produce coordinated Revit models and documents around it.",
  },
  {
    q: "What size of projects do you take on?",
    a: "From single-family villas to mid-size commercial and community buildings. If it benefits from coordinated 3D design and MEP engineering, we're a fit.",
  },
  {
    q: "How do you handle revisions?",
    a: "Everything lives in Revit, so revisions propagate through every drawing, schedule and section automatically. We issue clear revision sets with a full audit trail.",
  },
  {
    q: "Can you deliver to international standards?",
    a: "Yes. We work to IBC, Eurocodes, and regional code suites, and adapt documentation and unit conventions to your jurisdiction.",
  },
];

export const COMPANY = {
  name: "minilamisam",
  tagline: "Architectural & MEP Solutions",
  description:
    "minilamisam delivers architectural design and MEP engineering services built on Revit — the perfect collaboration between owners, architects and builders.",
  email: "hello@minilamisam.com",
  phone: "+1 (555) 012-3456",
  address: "Suite 410, Innovation Tower, Downtown District",
  hours: "Mon–Fri, 9:00–18:00",
};
