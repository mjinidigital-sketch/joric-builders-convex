// convex/seedProjectsData.ts
// Seed content for Joric Builders projects — based on the live /gallery portfolio
// (66 photos across 13 service categories) plus full SEO/JSON-LD per project.

export const SITE_URL = "https://joricbuilders.co.ke";
export const SITE_NAME = "Joric Builders";

export type SeedProjectCategory = {
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
};

type GalleryItem = {
  mediaUrl: string;
  mediaType: "image";
  caption: string;
  altText: string;
  sortOrder: number;
};
type Faq = { question: string; answer: string; sortOrder: number };
type Link = {
  label: string;
  url: string;
  description: string;
  isExternal: boolean;
  sortOrder: number;
};
type Stat = { label: string; value: string; unit?: string; sortOrder: number };

export type SeedProject = {
  title: string;
  slug: string;
  categorySlug: string;
  summary: string;
  excerpt: string;
  description: string; // HTML
  clientName: string;
  projectStatus: "completed" | "in_progress";
  projectDuration: string;
  location: string;
  areasServed: string[];
  projectValue?: number;
  currency?: string;
  isFeatured?: boolean;
  sortOrder: number;
  coverImage: string;
  coverImageAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroMediaUrl: string;
  heroMediaAlt: string;
  heroCta: string;
  heroCtaUrl: string;
  heroCtaSecondary: string;
  heroCtaSecondaryUrl: string;
  ctaText: string;
  ctaUrl: string;
  stats: Stat[];
  gallery: GalleryItem[];
  faqs: Faq[];
  usefulLinks: Link[];
  keywords: string[];
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
};

const img = (dir: string, file: string) => `/images/services/${dir}/${file}`;

// Build a gallery from a folder's files with generic captions/alt text.
const gallery = (
  dir: string,
  files: string[],
  title: string
): GalleryItem[] =>
  files.map((f, i) => ({
    mediaUrl: img(dir, f),
    mediaType: "image" as const,
    caption: `${title} — Image ${i + 1}`,
    altText: `${title} project photo ${i + 1}`,
    sortOrder: i + 1,
  }));

export const SEED_PROJECT_CATEGORIES: SeedProjectCategory[] = [
  {
    name: "Design & Build",
    slug: "design-build",
    description: "Turnkey residential design and construction projects.",
    sortOrder: 1,
  },
  {
    name: "Precast & Concrete Works",
    slug: "precast-concrete",
    description: "Precast beams, blocks, paving, and fiber-reinforced concrete projects.",
    sortOrder: 2,
  },
  {
    name: "Finishing Works",
    slug: "finishing-works",
    description: "Terrazzo, wall panels, and interior finishing installations.",
    sortOrder: 3,
  },
  {
    name: "Building Envelope",
    slug: "building-envelope",
    description: "Roofing and weatherproofing projects.",
    sortOrder: 4,
  },
  {
    name: "Specialty Structures",
    slug: "specialty-structures",
    description: "Swimming pools, septic tanks, boreholes, and bio digesters.",
    sortOrder: 5,
  },
  {
    name: "Materials Supply",
    slug: "materials-supply",
    description: "Construction materials supply and procurement projects.",
    sortOrder: 6,
  },
];

const LINK = (
  label: string,
  url: string,
  description: string,
  sortOrder: number,
  isExternal = true
): Link => ({ label, url, description, isExternal, sortOrder });

export const SEED_PROJECTS: SeedProject[] = [
  // 1 — T-Beams
  {
    title: "T-Beam Supply & Installation",
    slug: "t-beams",
    categorySlug: "precast-concrete",
    summary:
      "Precast reinforced concrete T-beams supplied and installed for fast, durable floor and roof structures.",
    excerpt:
      "High-quality T-beams for strong, durable, and cost-effective structures.",
    description: `<p>Joric Builders supplies and installs precast reinforced concrete T-beams manufactured to KEBS and structural engineering specifications. T-beams are the backbone of suspended floors and roof slabs in residential and commercial buildings across Kenya.</p><p>Each beam is cast in controlled conditions using certified cement, reinforcement steel, and vibration-compacted concrete, then cured to design strength before delivery. On site, beams are craned into position on masonry or concrete supports and tied into the slab system.</p><p>Using T-beams reduces formwork, speeds up construction, and lowers overall cost compared to cast-in-situ alternatives — making them the preferred choice for apartment blocks, maisonettes, and commercial floors.</p>`,
    clientName: "Private Developers",
    projectStatus: "completed",
    projectDuration: "6 Weeks",
    location: "Nairobi, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Kenya"],
    projectValue: 4800000,
    currency: "KES",
    isFeatured: false,
    sortOrder: 1,
    coverImage: img("t-beams", "T-beams-and-construction-materials-1.webp"),
    coverImageAlt: "Precast T-beams stacked at Joric Builders yard",
    heroTitle: "T-Beams Built for Strength and Speed",
    heroSubtitle: "Precast Concrete Structural Elements",
    heroDescription:
      "KEBS-compliant precast T-beams supplied and installed for durable suspended floors and roofs.",
    heroMediaUrl: img("t-beams", "T-beams-and-construction-materials-1.webp"),
    heroMediaAlt: "Precast T-beam installation",
    heroCta: "Request a Quote",
    heroCtaUrl: "/contact?project=t-beams",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Need T-Beams for Your Project?",
    ctaUrl: "/contact?project=t-beams",
    stats: [
      { label: "Beams Supplied", value: "240", sortOrder: 1 },
      { label: "Span Capacity", value: "Up to", unit: "8 m", sortOrder: 2 },
      { label: "Concrete Grade", value: "C", unit: "25/30", sortOrder: 3 },
      { label: "Delivery Area", value: "Central Kenya", sortOrder: 4 },
    ],
    gallery: gallery("t-beams", [
      "T-beams-and-construction-materials-1.webp",
      "T-beams-and-construction-materials-2.webp",
      "T-beams-and-construction-materials-3.webp",
      "T-beams-and-construction-materials-4.webp",
    ], "T-Beam Supply & Installation"),
    faqs: [
      { question: "What sizes of T-beams do you supply?", answer: "We supply standard and custom T-beams in depths from 150mm to 450mm, with spans up to 8 metres, cast to your structural engineer's drawings.", sortOrder: 1 },
      { question: "Are your T-beams KEBS certified?", answer: "Yes. All precast elements are manufactured under quality-controlled processes using KEBS-compliant cement, steel, and concrete mixes.", sortOrder: 2 },
      { question: "Do you install the beams or only supply them?", answer: "Both. We supply beams and can provide installation by our site teams, including lifting, seating, and slab tying.", sortOrder: 3 },
      { question: "How long does delivery take?", answer: "Standard sizes are typically ready within 2–3 weeks. Custom profiles take 4–6 weeks depending on moulding requirements.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Kenya's construction regulator — contractor registration and compliance.", 1),
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Standards for cement, steel, and concrete used in precast works.", 2),
      LINK("T-Beams & Materials Service", "/services/t-beams-and-materials", "Full details of our T-beam supply and installation service.", 3, false),
    ],
    keywords: ["T-beams Kenya", "precast concrete beams", "T-beam installation Nairobi", "structural beams supplier"],
    metaTitle: "T-Beam Supply & Installation Kenya | Joric Builders",
    metaDescription: "KEBS-compliant precast T-beams supplied and installed across Kenya. Spans up to 8m, fast delivery, NCA-registered contractor.",
    ogTitle: "T-Beam Supply & Installation | Joric Builders",
    ogDescription: "Precast reinforced concrete T-beams for strong, fast, cost-effective floor structures.",
    twitterCard: "summary_large_image",
    twitterTitle: "T-Beams | Joric Builders Projects",
    twitterDescription: "Precast T-beams supplied and installed across Kenya.",
  },

  // 2 — Building Materials Supply
  {
    title: "Construction Materials Supply",
    slug: "building-materials-supply",
    categorySlug: "materials-supply",
    summary:
      "Reliable supply of cement, steel, aggregates, blocks, and finishing materials for building projects of any size.",
    excerpt:
      "Essential construction materials for strong, durable, and cost-effective structures.",
    description: `<p>Joric Builders operates as a trusted supplier of construction materials across Kenya — from bulk cement and reinforcement steel to blocks, roofing sheets, plumbing, and electrical accessories.</p><p>We maintain relationships with certified manufacturers and distributors, which lets us offer competitive pricing, consistent quality, and reliable delivery schedules. Whether you are a contractor running a large development or a homeowner building a single house, we can supply your full material list.</p><p>Our supply service includes quantity take-offs from your BOQ or drawings, quotations, delivery to site, and coordination with our own construction teams when you need a turnkey package.</p>`,
    clientName: "Contractors & Developers",
    projectStatus: "in_progress",
    projectDuration: "Ongoing",
    location: "Nairobi, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Nakuru", "Kenya"],
    isFeatured: false,
    sortOrder: 2,
    coverImage: img("building-materials-supplier", "building-materials-1.webp"),
    coverImageAlt: "Bags of cement and construction materials stacked for delivery",
    heroTitle: "Every Material Your Build Needs",
    heroSubtitle: "Construction Materials Supply & Delivery",
    heroDescription:
      "Cement, steel, blocks, roofing, and finishing materials — supplied on schedule to sites across Kenya.",
    heroMediaUrl: img("building-materials-supplier", "building-materials-1.webp"),
    heroMediaAlt: "Construction materials supply",
    heroCta: "Request a Quotation",
    heroCtaUrl: "/contact?project=building-materials-supply",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Need Materials for Your Site?",
    ctaUrl: "/contact?project=building-materials-supply",
    stats: [
      { label: "Material Lines", value: "150+", sortOrder: 1 },
      { label: "Delivery Fleet", value: "6", unit: "trucks", sortOrder: 2 },
      { label: "Coverage", value: "Central", unit: "Kenya", sortOrder: 3 },
      { label: "Quote Turnaround", value: "24", unit: "hrs", sortOrder: 4 },
    ],
    gallery: gallery("building-materials-supplier", [
      "building-materials-1.webp",
      "building-materials-2.webp",
      "building-materials-3.webp",
      "building-materials-4.webp",
    ], "Construction Materials Supply"),
    faqs: [
      { question: "What materials do you supply?", answer: "Cement, reinforcement steel, blocks, aggregates, roofing sheets, plumbing and electrical fittings, paints, and finishing materials — over 150 product lines.", sortOrder: 1 },
      { question: "Can you supply to sites outside Nairobi?", answer: "Yes. We deliver to sites across central Kenya, including Kiambu, Machakos, Nakuru, and Nyeri, with scheduled bulk deliveries.", sortOrder: 2 },
      { question: "Do you offer credit or staged payments for contractors?", answer: "We offer structured payment terms for registered contractors and developers — talk to our team about a supply account.", sortOrder: 3 },
      { question: "Can you supply based on my BOQ or drawings?", answer: "Yes. Send us your bill of quantities or plans and we will prepare a priced supply quotation, including delivery.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Product standards for cement, steel, and construction materials.", 1),
      LINK("Building Materials Supply Service", "/services/building-materials-supply", "Details of our materials supply and procurement service.", 2, false),
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Contractor registration and industry compliance.", 3),
    ],
    keywords: ["construction materials Kenya", "cement supplier Nairobi", "building materials delivery", "steel supplier Kenya"],
    metaTitle: "Construction Materials Supply Kenya | Joric Builders",
    metaDescription: "Cement, steel, blocks, roofing and finishing materials supplied and delivered across Kenya. Competitive pricing, reliable schedules.",
    ogTitle: "Materials Supply | Joric Builders Projects",
    ogDescription: "Trusted supply of construction materials to sites across Kenya.",
    twitterCard: "summary_large_image",
    twitterTitle: "Materials Supply | Joric Builders",
    twitterDescription: "Cement, steel, blocks and finishing materials delivered countrywide.",
  },

  // 3 — Cabros & Pavers
  {
    title: "Cabro & Paver Installation",
    slug: "cabros-and-pavers",
    categorySlug: "precast-concrete",
    summary:
      "Expert installation of coloured and grey cabros and pavers for driveways, walkways, patios, and commercial paving.",
    excerpt:
      "Expert installation of both colored and normal cabros.",
    description: `<p>Joric Builders installs interlocking cabros and pavers for driveways, parking yards, walkways, patios, and commercial aprons. We work with both coloured and standard grey units to create durable, attractive surfaces that handle heavy traffic.</p><p>Every installation starts with proper ground preparation — excavation, compaction, and a sand or cement-sand bedding layer — followed by precise laying patterns and edge restraint. Polymeric sand is swept into the joints to lock the units and resist weed growth.</p><p>Our teams handle residential compounds, apartment parking, office landscapes, and institutional paving, with finishes ranging from simple grey to full-colour decorative patterns.</p>`,
    clientName: "Homeowners & Commercial Clients",
    projectStatus: "completed",
    projectDuration: "3 Weeks",
    location: "Nairobi, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Kenya"],
    isFeatured: false,
    sortOrder: 3,
    coverImage: img("cabros-and-pavers", "Cabros-and-pavers-1.webp"),
    coverImageAlt: "Coloured cabros being laid for a driveway",
    heroTitle: "Cabros & Pavers That Last",
    heroSubtitle: "Interlocking Paving Specialists",
    heroDescription:
      "Coloured and grey cabros and pavers installed for driveways, walkways, and commercial paving.",
    heroMediaUrl: img("cabros-and-pavers", "Cabros-and-pavers-1.webp"),
    heroMediaAlt: "Cabro and paver installation",
    heroCta: "Get a Paving Quote",
    heroCtaUrl: "/contact?project=cabros-and-pavers",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Planning a Paved Area?",
    ctaUrl: "/contact?project=cabros-and-pavers",
    stats: [
      { label: "Area Paved", value: "18,000", unit: "sq ft", sortOrder: 1 },
      { label: "Patterns Offered", value: "12+", sortOrder: 2 },
      { label: "Colours", value: "8", sortOrder: 3 },
      { label: "Warranty", value: "5", unit: "years", sortOrder: 4 },
    ],
    gallery: gallery("cabros-and-pavers", [
      "Cabros-and-pavers-1.webp",
      "Cabros-and-pavers-2.webp",
      "Cabros-and-pavers-3.webp",
      "Cabros-and-pavers-4.webp",
      "Cabros-and-pavers-5.webp",
      "Cabros-and-pavers-6.webp",
      "Cabros-and-pavers-7.webp",
    ], "Cabro & Paver Installation"),
    faqs: [
      { question: "What is the difference between cabros and pavers?", answer: "Cabros are larger interlocking concrete units suited to driveways and heavy loads; pavers are smaller units used for walkways, patios, and decorative patterns.", sortOrder: 1 },
      { question: "How long does installation take?", answer: "A typical driveway or parking area takes 1–3 weeks depending on size, ground conditions, and pattern complexity.", sortOrder: 2 },
      { question: "Do you supply the cabros or only install them?", answer: "We can supply quality cabros and pavers and handle the full installation — excavation, bedding, laying, and jointing.", sortOrder: 3 },
      { question: "Will the paving handle car traffic?", answer: "Yes. When laid on a properly compacted base with edge restraint, our cabro installations handle regular vehicle traffic.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("Cabros & Pavers Service", "/services/cabros-and-pavers", "Full details of our paving installation service.", 1, false),
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Standards for concrete paving units.", 2),
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Contractor registration and compliance.", 3),
    ],
    keywords: ["cabros Kenya", "paver installation Nairobi", "driveway paving", "interlocking pavers contractor"],
    metaTitle: "Cabro & Paver Installation Kenya | Joric Builders",
    metaDescription: "Expert cabro and paver installation for driveways, walkways, and commercial paving across Kenya. Coloured and grey options.",
    ogTitle: "Cabro & Paver Installation | Joric Builders",
    ogDescription: "Durable interlocking paving for driveways, patios, and commercial aprons.",
    twitterCard: "summary_large_image",
    twitterTitle: "Cabros & Pavers | Joric Builders Projects",
    twitterDescription: "Professional cabro and paver installation across Kenya.",
  },

  // 4 — Prestressed Beams & Blocks
  {
    title: "Prestressed Beams & Blocks Slab System",
    slug: "prestressed-beams-and-blocks",
    categorySlug: "precast-concrete",
    summary:
      "A modern, efficient, and cost-saving slab system designed for fast construction and superior structural performance.",
    excerpt:
      "A modern, efficient, and cost-saving slab system designed for fast construction and superior structural performance.",
    description: `<p>Our prestressed beam and block slab system combines precast beams with infill blocks to create strong, flat floors with minimal materials and labour. It is one of the fastest and most cost-effective ways to build suspended floors in Kenya.</p><p>The system uses prestressed concrete beams spaced at regular centres, filled with lightweight or dense concrete blocks, then topped with a reinforced concrete screed. The result is a monolithic slab with excellent load capacity and minimal deflection.</p><p>Projects using this system go from beam delivery to finished floor in days rather than weeks. It is ideal for apartment blocks, maisonettes, shops, and warehouses where speed and economy matter.</p>`,
    clientName: "Apartment Developers",
    projectStatus: "completed",
    projectDuration: "8 Weeks",
    location: "Kiambu, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Nyeri", "Kenya"],
    isFeatured: true,
    sortOrder: 4,
    coverImage: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-1.webp"),
    coverImageAlt: "Prestressed beam and block slab under construction",
    heroTitle: "Floors Built Faster, Stronger, Cheaper",
    heroSubtitle: "Prestressed Beam & Block Slab System",
    heroDescription:
      "A cost-saving slab system for fast construction and superior structural performance.",
    heroMediaUrl: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-2.webp"),
    heroMediaAlt: "Prestressed beams and blocks slab",
    heroCta: "Get a Slab Quote",
    heroCtaUrl: "/contact?project=prestressed-beams-and-blocks",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Planning a Suspended Floor?",
    ctaUrl: "/contact?project=prestressed-beams-and-blocks",
    stats: [
      { label: "Slab Area", value: "24,000", unit: "sq ft", sortOrder: 1 },
      { label: "Construction Speed", value: "40", unit: "% faster", sortOrder: 2 },
      { label: "Cost Saving", value: "Up to", unit: "25%", sortOrder: 3 },
      { label: "Span", value: "Up to", unit: "6 m", sortOrder: 4 },
    ],
    gallery: gallery("prestressed-beams-and-blocks", [
      "PRESTRESSED-BEAMS-AND-BLOCKS-1.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-1-a.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-1-b.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-1-c.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-1-d.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-1-e.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-2.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-2-a.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-3.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-4.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-5.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-6.webp",
      "PRESTRESSED-BEAMS-AND-BLOCKS-7.webp",
    ], "Prestressed Beams & Blocks"),
    faqs: [
      { question: "How does the beam and block system work?", answer: "Precast prestressed beams are laid at regular centres, infill blocks are placed between them, and a reinforced concrete screed is cast on top to form a monolithic slab.", sortOrder: 1 },
      { question: "Is it cheaper than a solid concrete slab?", answer: "Yes — it typically saves 15–25% on materials and significantly reduces construction time because beams and blocks arrive ready to install.", sortOrder: 2 },
      { question: "What spans can it achieve?", answer: "Standard beams span up to 6 metres; deeper custom beams can achieve longer spans based on your structural design.", sortOrder: 3 },
      { question: "Is it suitable for apartments?", answer: "It is one of our most popular systems for apartment blocks and maisonettes because it is fast, strong, and economical.", sortOrder: 4 },
      { question: "Do you supply and install the full system?", answer: "Yes. We supply beams, blocks, and reinforcement, and our teams handle installation, screeding, and finishing.", sortOrder: 5 },
    ],
    usefulLinks: [
      LINK("Prestressed Beams & Blocks Service", "/services/prestressed-beams-and-blocks", "Details of our slab system and pricing.", 1, false),
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Standards for precast concrete elements.", 2),
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Contractor registration and compliance.", 3),
    ],
    keywords: ["prestressed beams Kenya", "beam and block slab", "precast slab system Nairobi", "fast floor construction"],
    metaTitle: "Prestressed Beams & Blocks Slab Kenya | Joric",
    metaDescription: "Fast, cost-saving prestressed beam and block slab system for apartments and commercial floors. Up to 25% cheaper, 40% faster.",
    ogTitle: "Prestressed Slab System | Joric Builders",
    ogDescription: "Modern beam-and-block floors built fast and built to last.",
    twitterCard: "summary_large_image",
    twitterTitle: "Prestressed Beams & Blocks | Joric Builders",
    twitterDescription: "Fast, economical slab construction across Kenya.",
  },

  // 5 — Concrete Fiber Mesh
  {
    title: "Concrete Fiber Mesh Reinforcement",
    slug: "concrete-fiber-mesh",
    categorySlug: "precast-concrete",
    summary:
      "High-performance concrete fiber mesh for stronger, crack-resistant slabs, floors, and hardstands.",
    excerpt:
      "Strong. Durable. Crack Resistant. High-performance concrete fiber mesh.",
    description: `<p>Concrete fiber mesh reinforcement adds millions of micro synthetic or steel fibers into concrete mixes, dramatically improving tensile strength, impact resistance, and crack control. It is a modern alternative or complement to traditional steel mesh and rebar in slabs and pavements.</p><p>We supply and apply fiber-reinforced concrete for ground floors, warehouse slabs, driveways, industrial hardstands, and shotcrete applications. The fibers distribute loads evenly and hold the slab together even after minor cracking begins.</p><p>Compared to conventional mesh, fiber mesh reduces labour, eliminates corrosion risk from steel reinforcement near surfaces, and delivers a tougher, more durable finished slab.</p>`,
    clientName: "Industrial & Commercial Clients",
    projectStatus: "completed",
    projectDuration: "4 Weeks",
    location: "Nairobi, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Kenya"],
    isFeatured: false,
    sortOrder: 5,
    coverImage: img("concrete-fiber-mesh", "Concrete-fiber-mesh-1.webp"),
    coverImageAlt: "Fiber-reinforced concrete slab pour",
    heroTitle: "Concrete That Resists Cracks",
    heroSubtitle: "Fiber Mesh Reinforcement",
    heroDescription:
      "High-performance fiber mesh for stronger, crack-resistant slabs and hardstands.",
    heroMediaUrl: img("concrete-fiber-mesh", "Concrete-fiber-mesh-1.webp"),
    heroMediaAlt: "Concrete fiber mesh reinforcement",
    heroCta: "Discuss Your Slab",
    heroCtaUrl: "/contact?project=concrete-fiber-mesh",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Need a Tougher Slab?",
    ctaUrl: "/contact?project=concrete-fiber-mesh",
    stats: [
      { label: "Slab Area", value: "15,000", unit: "sq ft", sortOrder: 1 },
      { label: "Crack Reduction", value: "Up to", unit: "70%", sortOrder: 2 },
      { label: "Fiber Type", value: "Steel /", unit: "Synthetic", sortOrder: 3 },
      { label: "Compressive Strength", value: "C", unit: "30+", sortOrder: 4 },
    ],
    gallery: gallery("concrete-fiber-mesh", [
      "Concrete-fiber-mesh-1.webp",
      "Concrete-fiber-mesh-2.webp",
      "Concrete-fiber-mesh-3.webp",
    ], "Concrete Fiber Mesh"),
    faqs: [
      { question: "What is concrete fiber mesh?", answer: "It is a reinforcement system where millions of small steel or synthetic fibers are mixed throughout the concrete, improving tensile strength and crack resistance.", sortOrder: 1 },
      { question: "Is it better than steel mesh?", answer: "For many slabs it is stronger and more durable because fibers work in three dimensions throughout the slab rather than in two planes at fixed depth.", sortOrder: 2 },
      { question: "Where is it used?", answer: "Ground floors, warehouse and industrial slabs, driveways, hardstands, pavements, and shotcrete applications.", sortOrder: 3 },
      { question: "Does it replace rebar?", answer: "For slab-on-grade and paving it can replace mesh; structural elements still require engineered rebar design as specified.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("Concrete Fiber Mesh Service", "/services/concrete-fiber-mesh", "Details of our fiber mesh reinforcement service.", 1, false),
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Standards for concrete and reinforcement.", 2),
      LINK("ACI Concrete Standards", "https://www.concrete.org", "American Concrete Institute guidelines on fiber-reinforced concrete.", 3),
    ],
    keywords: ["concrete fiber mesh Kenya", "fiber reinforced concrete", "crack resistant slabs", "industrial flooring Kenya"],
    metaTitle: "Concrete Fiber Mesh Kenya | Joric Builders",
    metaDescription: "Fiber mesh reinforcement for stronger, crack-resistant slabs, floors, and hardstands across Kenya.",
    ogTitle: "Fiber Mesh Reinforcement | Joric Builders",
    ogDescription: "Stronger, crack-resistant concrete for slabs and industrial floors.",
    twitterCard: "summary_large_image",
    twitterTitle: "Concrete Fiber Mesh | Joric Builders",
    twitterDescription: "High-performance fiber-reinforced concrete across Kenya.",
  },

  // 6 — Luxury Mansionette
  {
    title: "Luxury Mansionette Design & Build",
    slug: "luxury-mansionette-design-build",
    categorySlug: "design-build",
    summary:
      "Turnkey design and construction of luxury mansionettes — from architectural concept to final finishes.",
    excerpt:
      "Luxurious mansionettes designed and built by Joric Builders.",
    description: `<p>Our luxury mansionette projects combine bespoke architectural design with full construction management. Each home is tailored to the client's lifestyle — open-plan living, premium finishes, smart layouts, and generous outdoor space.</p><p>We handle everything in-house or through trusted partners: architectural drawings, structural engineering, county approvals, foundation works, superstructure, MEP installations, and final finishing. The client gets one point of contact and a fixed milestone schedule.</p><p>Recent mansionette projects have ranged from 4-bedroom family homes to executive townhouses with staff quarters, home offices, and entertainment terraces — all delivered on time and within budget.</p>`,
    clientName: "Private Homeowners",
    projectStatus: "completed",
    projectDuration: "14 Months",
    location: "Karen, Nairobi",
    areasServed: ["Nairobi", "Kiambu", "Karen", "Runda", "Limuru"],
    isFeatured: true,
    sortOrder: 6,
    coverImage: img("mansionnate-design", "mansionnate-design-1.webp"),
    coverImageAlt: "Luxury mansionette exterior designed and built by Joric Builders",
    heroTitle: "Luxury Living, Built to Last",
    heroSubtitle: "Mansionette Design & Construction",
    heroDescription:
      "Bespoke mansionettes designed and built by Joric Builders — concept to handover.",
    heroMediaUrl: img("mansionnate-design", "mansionnate-design-2.webp"),
    heroMediaAlt: "Luxury mansionette construction",
    heroCta: "Start Your Mansionette",
    heroCtaUrl: "/contact?project=luxury-mansionette-design-build",
    heroCtaSecondary: "View Designs",
    heroCtaSecondaryUrl: "/services/mansion-design",
    ctaText: "Dreaming of a Custom Home?",
    ctaUrl: "/contact?project=luxury-mansionette-design-build",
    stats: [
      { label: "Bedrooms", value: "5", sortOrder: 1 },
      { label: "Built-up Area", value: "6,500", unit: "sq ft", sortOrder: 2 },
      { label: "Build Time", value: "14", unit: "months", sortOrder: 3 },
      { label: "Finishes", value: "Premium", sortOrder: 4 },
    ],
    gallery: gallery("mansionnate-design", [
      "mansionnate-design-1.webp",
      "mansionnate-design-2.webp",
      "mansionnate-design-3.webp",
      "mansionnate-design-4.webp",
      "mansionnate-design-5.webp",
    ], "Luxury Mansionette Design & Build"),
    faqs: [
      { question: "Do you handle design and construction together?", answer: "Yes — we offer a turnkey design-and-build service, managing architecture, engineering, approvals, and construction under one contract.", sortOrder: 1 },
      { question: "Can we customize the floor plan?", answer: "Absolutely. Every mansionette is bespoke — you review and approve the design before construction begins.", sortOrder: 2 },
      { question: "Do you handle county approvals?", answer: "Yes. We prepare certified drawings and manage the approval process with the relevant county government.", sortOrder: 3 },
      { question: "What is the typical cost range?", answer: "Costs depend on size, finishes, and location. Contact us for a detailed quotation based on your requirements.", sortOrder: 4 },
      { question: "How long does a mansionette take to build?", answer: "A typical 4–5 bedroom mansionette takes 12–18 months from design approval to handover.", sortOrder: 5 },
    ],
    usefulLinks: [
      LINK("Mansion Design Service", "/services/mansion-design", "Details of our luxury home design service.", 1, false),
      LINK("UIA — Architectural Registration", "https://www.uia.or.ke", "Union of Architects Kenya professional standards.", 2),
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Contractor registration and compliance.", 3),
    ],
    keywords: ["mansionette Kenya", "luxury home construction Nairobi", "design and build contractor", "Karen house builder"],
    metaTitle: "Luxury Mansionette Design & Build Kenya | Joric",
    metaDescription: "Turnkey mansionette design and construction in Nairobi and Kiambu. Bespoke homes, fixed timelines, premium finishes.",
    ogTitle: "Luxury Mansionette Design & Build | Joric Builders",
    ogDescription: "Bespoke luxury homes designed and built by Joric Builders.",
    twitterCard: "summary_large_image",
    twitterTitle: "Luxury Mansionettes | Joric Builders",
    twitterDescription: "Design-and-build luxury homes across Nairobi.",
  },

  // 7 — Roofing
  {
    title: "Roofing Installation & Replacement",
    slug: "roofing",
    categorySlug: "building-envelope",
    summary:
      "Modern, durable, and weather-resistant roofing systems designed to protect and impress.",
    excerpt:
      "Modern, durable, and weather-resistant roofs designed to protect and impress.",
    description: `<p>Joric Builders designs and installs roofing systems for residential, commercial, and industrial buildings. We work with aluminium, stone-coated, tile, and corrugated steel roofing, matched to the building design and Kenyan climate.</p><p>Every roofing project includes proper timber or steel truss design, underlay and insulation, guttering, and flashing. Our teams handle new installations, re-roofing, repairs, and leak remediation.</p><p>We back our work with workmanship warranties and use materials from reputable manufacturers, so your roof performs for decades with minimal maintenance.</p>`,
    clientName: "Homeowners & Businesses",
    projectStatus: "completed",
    projectDuration: "5 Weeks",
    location: "Nairobi, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Nakuru", "Kenya"],
    isFeatured: false,
    sortOrder: 7,
    coverImage: img("roofing", "roofing-1.webp"),
    coverImageAlt: "New roof installation on a residential building",
    heroTitle: "Roofs That Protect for Decades",
    heroSubtitle: "Roofing Installation & Replacement",
    heroDescription:
      "Durable, weather-resistant roofing systems for homes and commercial buildings.",
    heroMediaUrl: img("roofing", "roofing-2.webp"),
    heroMediaAlt: "Roofing project completed by Joric Builders",
    heroCta: "Get a Roofing Quote",
    heroCtaUrl: "/contact?project=roofing",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Need a New Roof?",
    ctaUrl: "/contact?project=roofing",
    stats: [
      { label: "Roofs Installed", value: "120+", sortOrder: 1 },
      { label: "Roof Types", value: "6", sortOrder: 2 },
      { label: "Warranty", value: "10", unit: "years", sortOrder: 3 },
      { label: "Avg. Install Time", value: "2–4", unit: "weeks", sortOrder: 4 },
    ],
    gallery: gallery("roofing", [
      "roofing-1.webp",
      "roofing-2.webp",
      "roofing-3.webp",
      "roofing-4.webp",
      "roofing-5.webp",
      "roofing-6.webp",
    ], "Roofing Installation"),
    faqs: [
      { question: "What roofing materials do you install?", answer: "Aluminium, stone-coated steel, concrete and clay tiles, and corrugated steel — we recommend based on your building, budget, and style.", sortOrder: 1 },
      { question: "Do you handle repairs or only new roofs?", answer: "Both. We do new installations, full replacements, repairs, and leak remediation.", sortOrder: 2 },
      { question: "How long does a roof installation take?", answer: "A typical residential roof takes 2–4 weeks depending on size, material, and roof complexity.", sortOrder: 3 },
      { question: "Do you provide a warranty?", answer: "Yes — we offer workmanship warranties on installation and can connect you with manufacturer warranties on materials.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("Roofing Service", "/services/roofing", "Details of our roofing installation service.", 1, false),
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Contractor registration and compliance.", 2),
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Standards for roofing materials.", 3),
    ],
    keywords: ["roofing Kenya", "roof installation Nairobi", "aluminium roofing", "roof repair contractor"],
    metaTitle: "Roofing Installation Kenya | Joric Builders",
    metaDescription: "Durable roofing installation and replacement for homes and commercial buildings across Kenya. 10-year workmanship warranty.",
    ogTitle: "Roofing Services | Joric Builders",
    ogDescription: "Weather-resistant roofs installed by certified contractors.",
    twitterCard: "summary_large_image",
    twitterTitle: "Roofing | Joric Builders Projects",
    twitterDescription: "Professional roofing installations across Kenya.",
  },

  // 8 — Terrazzo Floors
  {
    title: "Terrazzo Flooring Installation",
    slug: "terrazzo-floors",
    categorySlug: "finishing-works",
    summary:
      "Premium terrazzo floors that combine elegance, durability, and timeless style for homes and commercial spaces.",
    excerpt:
      "Premium terrazzo floors that combine elegance, durability, and timeless style.",
    description: `<p>Terrazzo is a composite flooring material made by pouring cement or epoxy resin mixed with marble, quartz, or glass chips, then grinding and polishing to a smooth, seamless finish. It has been used in prestige buildings for centuries and remains one of the most elegant flooring options.</p><p>We install both cement-based and epoxy terrazzo for homes, hotels, offices, restaurants, and retail spaces. Cement terrazzo offers a classic matte look at lower cost; epoxy terrazzo provides richer colours, higher stain resistance, and thinner applications.</p><p>Beyond beauty, terrazzo is extremely durable, low-maintenance, and can last for decades with proper care — making it a premium investment that pays off.</p>`,
    clientName: "Homeowners & Hospitality Clients",
    projectStatus: "completed",
    projectDuration: "6 Weeks",
    location: "Nairobi, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Kenya"],
    isFeatured: false,
    sortOrder: 8,
    coverImage: img("terrazzo-floors", "terrazzo-floors-1.webp"),
    coverImageAlt: "Polished terrazzo floor in a luxury interior",
    heroTitle: "Elegant Floors That Last Decades",
    heroSubtitle: "Terrazzo Flooring Installation",
    heroDescription:
      "Premium cement and epoxy terrazzo floors for homes, hotels, and commercial spaces.",
    heroMediaUrl: img("terrazzo-floors", "terrazzo-floors-1.webp"),
    heroMediaAlt: "Terrazzo flooring installation",
    heroCta: "Get a Flooring Quote",
    heroCtaUrl: "/contact?project=terrazzo-floors",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Want Terrazzo Floors?",
    ctaUrl: "/contact?project=terrazzo-floors",
    stats: [
      { label: "Floor Area", value: "8,500", unit: "sq ft", sortOrder: 1 },
      { label: "Finish Types", value: "Cement /", unit: "Epoxy", sortOrder: 2 },
      { label: "Aggregate Options", value: "20+", sortOrder: 3 },
      { label: "Lifespan", value: "50+", unit: "years", sortOrder: 4 },
    ],
    gallery: gallery("terrazzo-floors", [
      "terrazzo-floors-1.webp",
      "terrazzo-floors-2.webp",
    ], "Terrazzo Flooring Installation"),
    faqs: [
      { question: "What is terrazzo flooring?", answer: "Terrazzo is a composite of cement or epoxy mixed with marble, quartz, or glass chips, polished to a seamless, glossy finish.", sortOrder: 1 },
      { question: "Cement vs epoxy terrazzo — which is better?", answer: "Cement terrazzo is classic and cost-effective; epoxy terrazzo offers richer colour, thinner application, and better stain resistance for commercial use.", sortOrder: 2 },
      { question: "Is terrazzo durable?", answer: "Yes — properly installed and sealed terrazzo can last 50+ years and is resistant to scratches, stains, and heavy foot traffic.", sortOrder: 3 },
      { question: "Where is terrazzo best used?", answer: "Homes, hotels, restaurants, offices, retail spaces, and anywhere a seamless, elegant, low-maintenance floor is needed.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("Terrazzo Flooring Service", "/services/terrazzo-floors", "Details of our terrazzo installation service.", 1, false),
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Standards for flooring materials.", 2),
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Contractor registration and compliance.", 3),
    ],
    keywords: ["terrazzo floors Kenya", "epoxy terrazzo Nairobi", "cement terrazzo", "luxury flooring contractor"],
    metaTitle: "Terrazzo Flooring Installation Kenya | Joric",
    metaDescription: "Premium cement and epoxy terrazzo floors for homes and commercial spaces. Elegant, durable, 50+ year lifespan.",
    ogTitle: "Terrazzo Flooring | Joric Builders",
    ogDescription: "Timeless elegance meets durability in our terrazzo installations.",
    twitterCard: "summary_large_image",
    twitterTitle: "Terrazzo Floors | Joric Builders",
    twitterDescription: "Premium terrazzo flooring across Kenya.",
  },

  // 9 — Wall Panels
  {
    title: "Wall Panel Installation",
    slug: "wall-panels",
    categorySlug: "finishing-works",
    summary:
      "Modern and efficient wall panels offering a smart alternative to traditional masonry for fast, clean construction.",
    excerpt:
      "Modern and efficient wall panels offering a smart alternative to traditional masonry.",
    description: `<p>Wall panels — including AAC (autoclaved aerated concrete) and fibre-cement boards — provide a fast, lightweight alternative to traditional brick and block walls. They offer better thermal insulation, faster installation, and smoother finishes.</p><p>We install wall panel systems for residential extensions, commercial partitions, and industrial buildings. Panels are cut to size on site, fixed to a frame or adhesive, and finished with plaster or paint.</p><p>The result is a stronger, more energy-efficient wall built in days rather than weeks — with less material waste and lower labour cost.</p>`,
    clientName: "Homeowners & Developers",
    projectStatus: "completed",
    projectDuration: "3 Weeks",
    location: "Nairobi, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Kenya"],
    isFeatured: false,
    sortOrder: 9,
    coverImage: img("wall-panels", "wall-panels-1.webp"),
    coverImageAlt: "Wall panel installation on a building",
    heroTitle: "Walls Built Faster and Better",
    heroSubtitle: "Wall Panel Construction",
    heroDescription:
      "Modern wall panel systems for fast, efficient, and well-insulated construction.",
    heroMediaUrl: img("wall-panels", "wall-panels-1.webp"),
    heroMediaAlt: "Wall panels being installed",
    heroCta: "Get a Wall Quote",
    heroCtaUrl: "/contact?project=wall-panels",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Planning Partitions or Extensions?",
    ctaUrl: "/contact?project=wall-panels",
    stats: [
      { label: "Wall Area", value: "12,000", unit: "sq ft", sortOrder: 1 },
      { label: "Install Speed", value: "3×", unit: "faster", sortOrder: 2 },
      { label: "Panel Types", value: "AAC /", unit: "Fibre-cement", sortOrder: 3 },
      { label: "Insulation", value: "Better", unit: "thermal", sortOrder: 4 },
    ],
    gallery: gallery("wall-panels", [
      "wall-panels-1.webp",
      "wall-panels-2.webp",
      "wall-panels-3.webp",
      "wall-panels-4.webp",
      "wall-panels-5.webp",
    ], "Wall Panel Installation"),
    faqs: [
      { question: "What are wall panels?", answer: "Precast panels — typically AAC or fibre-cement — used to build walls faster and with better insulation than traditional brick or block.", sortOrder: 1 },
      { question: "Are wall panels stronger than brick?", answer: "AAC panels offer comparable or better compressive strength with significantly better thermal insulation and faster installation.", sortOrder: 2 },
      { question: "Can panels be used for external walls?", answer: "Yes — weather-rated AAC and fibre-cement panels are suitable for external walls when correctly finished and sealed.", sortOrder: 3 },
      { question: "How much faster is installation?", answer: "Wall panels typically install 2–3× faster than masonry because they arrive precast and need no curing time.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("Wall Panels Service", "/services/wall-panels", "Details of our wall panel installation service.", 1, false),
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Standards for building panels and boards.", 2),
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Contractor registration and compliance.", 3),
    ],
    keywords: ["wall panels Kenya", "AAC blocks Nairobi", "fibre cement boards", "fast wall construction"],
    metaTitle: "Wall Panel Installation Kenya | Joric Builders",
    metaDescription: "Modern wall panel systems for fast, insulated, and cost-effective construction across Kenya.",
    ogTitle: "Wall Panels | Joric Builders",
    ogDescription: "Faster, better-insulated walls with modern panel systems.",
    twitterCard: "summary_large_image",
    twitterTitle: "Wall Panels | Joric Builders Projects",
    twitterDescription: "Efficient wall panel installation across Kenya.",
  },

  // 10 — Modern Apartments
  {
    title: "Modern Apartment Design & Construction",
    slug: "modern-apartment-design",
    categorySlug: "design-build",
    summary:
      "Beautiful, strong, and modern apartment designs delivered from concept to construction.",
    excerpt:
      "Beautiful, strong, and modern apartment designs from concept to construction.",
    description: `<p>We design and build modern apartment buildings — from boutique 4-unit blocks to larger rental and commercial developments. Our approach combines efficient layouts, quality materials, and contemporary finishes that tenants and buyers expect.</p><p>Each project is managed end-to-end: architectural design, structural engineering, approvals, foundation and superstructure, MEP services, finishes, and handover. We use precast systems where appropriate to keep timelines tight and costs controlled.</p><p>Recent apartment projects have delivered 8–24 units per development, with features like open-plan living, balconies, secure parking, and landscaped communal areas.</p>`,
    clientName: "Property Developers",
    projectStatus: "in_progress",
    projectDuration: "18 Months",
    location: "Thika Road, Nairobi",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Kenya"],
    isFeatured: true,
    sortOrder: 10,
    coverImage: img("modern-apartment-design", "modern-apartment-design-1.webp"),
    coverImageAlt: "Modern apartment building under construction",
    heroTitle: "Modern Apartments, Built Right",
    heroSubtitle: "Apartment Design & Construction",
    heroDescription:
      "Contemporary apartment buildings designed and built for investors and tenants.",
    heroMediaUrl: img("modern-apartment-design", "modern-apartment-design-1.webp"),
    heroMediaAlt: "Modern apartment construction",
    heroCta: "Discuss Your Development",
    heroCtaUrl: "/contact?project=modern-apartment-design",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Planning an Apartment Block?",
    ctaUrl: "/contact?project=modern-apartment-design",
    stats: [
      { label: "Units", value: "16", sortOrder: 1 },
      { label: "Floors", value: "4", sortOrder: 2 },
      { label: "Unit Mix", value: "1–3", unit: "bedrooms", sortOrder: 3 },
      { label: "Parking", value: "24", unit: "spaces", sortOrder: 4 },
    ],
    gallery: gallery("modern-apartment-design", [
      "modern-apartment-design-1.webp",
      "modern-apartment-design-2.webp",
      "modern-apartment-design-3.webp",
      "modern-apartment-design-4.webp",
    ], "Modern Apartment Design & Construction"),
    faqs: [
      { question: "Do you build apartments for sale or rent?", answer: "Both — we design and build for investors, developers, and landlords, whether units are for sale or long-term rental.", sortOrder: 1 },
      { question: "What size developments do you handle?", answer: "We handle boutique blocks of 4–8 units up to larger developments of 20+ units, depending on budget and timeline.", sortOrder: 2 },
      { question: "Can you manage the full project?", answer: "Yes — we offer turnkey design-and-build, handling architecture, approvals, construction, and handover.", sortOrder: 3 },
      { question: "How long does an apartment block take?", answer: "A typical 4-storey block takes 12–18 months from design approval to handover.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("Modern Apartment Design Service", "/services/modern-apartment-design", "Details of our apartment design service.", 1, false),
      LINK("UIA — Architectural Registration", "https://www.uia.or.ke", "Professional architectural standards.", 2),
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Contractor registration and compliance.", 3),
    ],
    keywords: ["apartment construction Kenya", "flats for sale Nairobi", "apartment developers Kenya", "rental apartments builder"],
    metaTitle: "Modern Apartment Construction Kenya | Joric",
    metaDescription: "Design and build modern apartment blocks across Nairobi and Kiambu. Turnkey service from concept to handover.",
    ogTitle: "Apartment Design & Construction | Joric Builders",
    ogDescription: "Modern apartment buildings built for investors and tenants.",
    twitterCard: "summary_large_image",
    twitterTitle: "Apartment Construction | Joric Builders",
    twitterDescription: "Modern apartments built across Kenya.",
  },

  // 11 — Pools, Septics & Boreholes
  {
    title: "Swimming Pools, Septic Tanks & Boreholes",
    slug: "swimming-pools-septics-boreholes",
    categorySlug: "specialty-structures",
    summary:
      "Expert construction of swimming pools, septic tanks, and boreholes — the essential water and waste infrastructure for Kenyan properties.",
    excerpt:
      "Expert construction of swimming pools, septic tanks, and boreholes.",
    description: `<p>Joric Builders constructs the three essential site infrastructures for Kenyan homes and institutions: swimming pools, septic tanks, and boreholes. Each is engineered for local conditions — soil types, water tables, and usage patterns.</p><p>Swimming pools are built with reinforced concrete shells, quality finishes (tiles, pebble, or plaster), and proper circulation and filtration systems. Septic tanks are sized to occupancy and soil perviousness, with soak-away or trench disposal designed to county standards. Boreholes are drilled, cased, and equipped with pumps sized to your water needs.</p><p>We handle design, approvals where required, excavation, construction, and commissioning — plus ongoing maintenance advice.</p>`,
    clientName: "Homeowners & Institutions",
    projectStatus: "completed",
    projectDuration: "8 Weeks",
    location: "Kiambu, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Murang'a", "Kenya"],
    isFeatured: false,
    sortOrder: 11,
    coverImage: img("swimming-pools", "swimming-pools-1.webp"),
    coverImageAlt: "Completed swimming pool and septic tank installation",
    heroTitle: "Water & Waste Systems Done Right",
    heroSubtitle: "Pools, Septics & Boreholes",
    heroDescription:
      "Swimming pools, septic tanks, and boreholes engineered for Kenyan sites.",
    heroMediaUrl: img("swimming-pools", "swimming-pools-1.webp"),
    heroMediaAlt: "Swimming pool construction",
    heroCta: "Plan Your System",
    heroCtaUrl: "/contact?project=swimming-pools-septics-boreholes",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Need a Pool, Septic, or Borehole?",
    ctaUrl: "/contact?project=swimming-pools-septics-boreholes",
    stats: [
      { label: "Pools Built", value: "35+", sortOrder: 1 },
      { label: "Septic Systems", value: "80+", sortOrder: 2 },
      { label: "Boreholes Drilled", value: "25+", sortOrder: 3 },
      { label: "Avg. Pool Size", value: "Up to", unit: "20 m", sortOrder: 4 },
    ],
    gallery: gallery("swimming-pools", [
      "swimming-pools-1.webp",
      "swimming-pools-2.webp",
      "swimming-pools-3.webp",
      "swimming-pools-4.webp",
    ], "Swimming Pools, Septic Tanks & Boreholes"),
    faqs: [
      { question: "How long does a swimming pool take to build?", answer: "A typical residential pool takes 6–10 weeks from excavation to filling, depending on size, finish, and equipment.", sortOrder: 1 },
      { question: "How do you size a septic tank?", answer: "We size tanks based on occupancy and daily wastewater flow per county and WHO guidelines, with soak-away design matched to soil conditions.", sortOrder: 2 },
      { question: "Do you drill boreholes?", answer: "Yes — we drill, case, develop, and equip boreholes with pumps sized to your household or institutional water demand.", sortOrder: 3 },
      { question: "Do you handle approvals?", answer: "Where county approvals are required for septics or pools, we prepare the necessary submissions and coordinate the process.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("Swimming Pools Service", "/services/swimming-pools", "Details of our pool, septic, and borehole services.", 1, false),
      LINK("WASREB — Water Services", "https://www.wasreb.go.ke", "Kenya's water services regulatory board.", 2),
      LINK("WHO Sanitation Guidelines", "https://www.who.int", "Guidelines for septic tank and sanitation design.", 3),
    ],
    keywords: ["swimming pool construction Kenya", "septic tank installation Nairobi", "borehole drilling Kenya", "water systems contractor"],
    metaTitle: "Pools, Septics & Boreholes Kenya | Joric",
    metaDescription: "Swimming pools, septic tanks, and boreholes built to Kenyan standards. Design, approvals, construction, commissioning.",
    ogTitle: "Pools, Septics & Boreholes | Joric Builders",
    ogDescription: "Essential water and waste infrastructure for Kenyan properties.",
    twitterCard: "summary_large_image",
    twitterTitle: "Pools & Boreholes | Joric Builders",
    twitterDescription: "Swimming pools, septics, and boreholes across Kenya.",
  },

  // 12 — Bio Digesters
  {
    title: "Bio Digester Construction",
    slug: "bio-digesters",
    categorySlug: "specialty-structures",
    summary:
      "Modern bio digester systems that convert waste into biogas and fertilizer — efficient, hygienic, and space-saving.",
    excerpt:
      "Modern bio digester construction to utilize your space efficiently.",
    description: `<p>A bio digester is a sealed tank that breaks down organic waste — kitchen scraps, toilet waste, and animal manure — into biogas for cooking and slurry fertilizer for your garden. It replaces traditional septic systems with a cleaner, more productive solution.</p><p>We design and construct bio digesters for homes, schools, restaurants, hotels, and farms. Sizes range from small household units to institutional systems serving hundreds of users. Each system is sized to your waste volume and available space.</p><p>Beyond waste treatment, bio digesters produce free biogas that can offset cooking fuel costs and nutrient-rich fertilizer — making them a practical investment, not just an environmental choice.</p>`,
    clientName: "Homeowners, Schools & Farms",
    projectStatus: "completed",
    projectDuration: "3 Weeks",
    location: "Thika, Kiambu",
    areasServed: ["Nairobi", "Kiambu", "Murang'a", "Nyeri", "Kenya"],
    isFeatured: false,
    sortOrder: 12,
    coverImage: img("bio-digesta", "bio-digesta-1.webp"),
    coverImageAlt: "Bio digester tank installed on a property",
    heroTitle: "Waste to Energy, Right on Your Plot",
    heroSubtitle: "Bio Digester Construction",
    heroDescription:
      "Modern bio digesters that convert waste into biogas and fertilizer — efficiently.",
    heroMediaUrl: img("bio-digesta", "bio-digesta-1.webp"),
    heroMediaAlt: "Bio digester construction",
    heroCta: "Get a Digester Quote",
    heroCtaUrl: "/contact?project=bio-digesters",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Want a Bio Digester?",
    ctaUrl: "/contact?project=bio-digesters",
    stats: [
      { label: "Digesters Built", value: "60+", sortOrder: 1 },
      { label: "Household Sizes", value: "1–20", unit: "users", sortOrder: 2 },
      { label: "Biogas Output", value: "Free", unit: "cooking fuel", sortOrder: 3 },
      { label: "Byproduct", value: "Fertilizer", sortOrder: 4 },
    ],
    gallery: gallery("bio-digesta", [
      "bio-digesta-1.webp",
      "bio-digesta-2.webp",
      "bio-digesta-3.webp",
      "bio-digesta-4.webp",
    ], "Bio Digester Construction"),
    faqs: [
      { question: "How does a bio digester work?", answer: "Bacteria inside the sealed tank break down organic waste anaerobically, producing biogas (methane) for cooking and a nutrient-rich slurry used as fertilizer.", sortOrder: 1 },
      { question: "What size do I need?", answer: "We size digesters by number of users and daily waste volume — from small household units to institutional systems for schools and hotels.", sortOrder: 2 },
      { question: "Does it replace a septic tank?", answer: "Yes — a bio digester treats waste on-site and produces usable byproducts, making it a more productive alternative to a conventional septic system.", sortOrder: 3 },
      { question: "How much biogas does it produce?", answer: "Output depends on waste input and digester size. Household systems typically provide several hours of cooking gas per day.", sortOrder: 4 },
      { question: "What maintenance is required?", answer: "Minimal — occasional removal of excess slurry as fertilizer and keeping the inlet clear. No chemicals or electricity needed.", sortOrder: 5 },
    ],
    usefulLinks: [
      LINK("Bio Digester Service", "/services/bio-digesters", "Details of our bio digester construction service.", 1, false),
      LINK("WHO Sanitation Guidelines", "https://www.who.int", "Guidelines for sanitation and waste treatment.", 2),
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Standards for sanitation systems.", 3),
    ],
    keywords: ["bio digester Kenya", "biogas digester Nairobi", "septic alternative", "waste to energy Kenya"],
    metaTitle: "Bio Digester Construction Kenya | Joric Builders",
    metaDescription: "Modern bio digesters for homes, schools, and farms. Convert waste to biogas and fertilizer. Efficient, hygienic, space-saving.",
    ogTitle: "Bio Digesters | Joric Builders",
    ogDescription: "Waste-to-energy bio digesters built across Kenya.",
    twitterCard: "summary_large_image",
    twitterTitle: "Bio Digesters | Joric Builders",
    twitterDescription: "Biogas and fertilizer from your waste.",
  },

  // 13 — Interior Finishing
  {
    title: "Interior Finishing Services",
    slug: "interior-finishing",
    categorySlug: "finishing-works",
    summary:
      "Professional interior finishing services — plastering, screeding, tiling, painting, and joinery — to elevate your spaces.",
    excerpt:
      "Professional interior finishing services to elevate your spaces.",
    description: `<p>Interior finishing is where a building becomes a home or workspace. Our finishing crews handle plastering, screeding, tiling, painting, false ceilings, skirting, and joinery installation with precision and clean workmanship.</p><p>We work on new builds and renovations — residential homes, apartments, offices, shops, and hospitality spaces. Every project gets a dedicated foreman, quality checkpoints at each stage, and a final snag list before handover.</p><p>We use premium materials from trusted brands and match finishes to your design — from minimalist modern to classic luxury — so the final result looks as good as it performs.</p>`,
    clientName: "Homeowners & Businesses",
    projectStatus: "completed",
    projectDuration: "6 Weeks",
    location: "Nairobi, Kenya",
    areasServed: ["Nairobi", "Kiambu", "Machakos", "Kenya"],
    isFeatured: false,
    sortOrder: 13,
    coverImage: img("interior-finishing", "interior-finishing-1.webp"),
    coverImageAlt: "Interior finishing work — plastering and painting",
    heroTitle: "Finishes That Elevate Every Space",
    heroSubtitle: "Interior Finishing Services",
    heroDescription:
      "Professional plastering, tiling, painting, and joinery for homes and businesses.",
    heroMediaUrl: img("interior-finishing", "interior-finishing-1.webp"),
    heroMediaAlt: "Interior finishing project",
    heroCta: "Get a Finishing Quote",
    heroCtaUrl: "/contact?project=interior-finishing",
    heroCtaSecondary: "View Services",
    heroCtaSecondaryUrl: "/services",
    ctaText: "Ready to Finish Your Space?",
    ctaUrl: "/contact?project=interior-finishing",
    stats: [
      { label: "Projects Completed", value: "150+", sortOrder: 1 },
      { label: "Services Offered", value: "12", sortOrder: 2 },
      { label: "Avg. Duration", value: "4–8", unit: "weeks", sortOrder: 3 },
      { label: "Snag-Free Handover", value: "Guaranteed", sortOrder: 4 },
    ],
    gallery: gallery("interior-finishing", [
      "interior-finishing-1.webp",
      "interior-finishing-2.webp",
      "interior-finishing-3.webp",
      "interior-finishing-4.webp",
      "interior-finishing-5.webp",
    ], "Interior Finishing Services"),
    faqs: [
      { question: "What finishing services do you offer?", answer: "Plastering, screeding, tiling, painting, false ceilings, skirting, cornices, and joinery installation — for new builds and renovations.", sortOrder: 1 },
      { question: "Do you work on renovations or only new builds?", answer: "Both. We handle full interior finishing for new constructions and refurbishment of existing spaces.", sortOrder: 2 },
      { question: "Can you match a specific design style?", answer: "Yes — we work to your design drawings or can recommend finishes that suit your space and budget.", sortOrder: 3 },
      { question: "How do you ensure quality?", answer: "Every project has a dedicated foreman, stage-by-stage quality checks, and a final snag inspection before handover.", sortOrder: 4 },
    ],
    usefulLinks: [
      LINK("Interior Finishing Service", "/services/interior-finishing", "Details of our interior finishing service.", 1, false),
      LINK("National Construction Authority (NCA)", "https://www.nca.go.ke", "Contractor registration and compliance.", 2),
      LINK("Kenya Bureau of Standards (KEBS)", "https://www.kebs.org", "Standards for finishes and materials.", 3),
    ],
    keywords: ["interior finishing Kenya", "plastering contractor Nairobi", "painting services", "home finishing contractor"],
    metaTitle: "Interior Finishing Services Kenya | Joric",
    metaDescription: "Professional interior finishing — plastering, tiling, painting, ceilings, and joinery for homes and businesses.",
    ogTitle: "Interior Finishing | Joric Builders",
    ogDescription: "Premium finishing services that elevate every space.",
    twitterCard: "summary_large_image",
    twitterTitle: "Interior Finishing | Joric Builders",
    twitterDescription: "Professional finishing services across Kenya.",
  },
];

// ---------------------------------------------------------------------------
// JSON-LD generator — mirrors the admin form's project generator so seeded
// projects ship with complete structured data.
// ---------------------------------------------------------------------------

const stripHtml = (html: string) =>
  html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const abs = (u?: string) =>
  u ? (u.startsWith("http") ? u : `${SITE_URL}${u.startsWith("/") ? "" : "/"}${u}`) : undefined;

export function buildProjectJsonLd(
  p: SeedProject,
  allProjects: { title: string; slug: string }[]
): string {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description:
      "Premier commercial and residential construction, architectural designs, and project consultancy.",
    slogan: "Engineered Excellence in Construction & Architectural Design",
    email: "info@joricbuilders.com",
    telephone: "+254 700 000 000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Joric Tower, Suite 400, Construction Way",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+254 700 000 000",
      email: "info@joricbuilders.com",
      contactType: "customer service",
      areaServed: "KE",
      availableLanguage: ["English", "Swahili"],
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const pageUrl = `${SITE_URL}/projects/${p.slug}`;
  const creativeWork: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${pageUrl}#project`,
    name: p.title,
    description: p.summary,
    url: pageUrl,
    image: abs(p.coverImage),
    keywords: p.keywords.join(", "),
    creator: { "@id": `${SITE_URL}/#organization` },
    provider: { "@id": `${SITE_URL}/#organization` },
    contentLocation: p.areasServed.map((name) => ({ "@type": "Place", name })),
    areaServed: p.areasServed.map((name) => ({ "@type": "Place", name })),
  };
  if (p.clientName && p.clientName !== "Private Homeowners") {
    creativeWork.about = { "@type": "Organization", name: p.clientName };
  }
  if (p.projectValue) {
    creativeWork.offers = {
      "@type": "Offer",
      price: p.projectValue,
      priceCurrency: p.currency || "KES",
    };
  }

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: p.metaTitle || p.title,
    description: p.metaDescription || p.summary,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${pageUrl}#project` },
    primaryImageOfPage: abs(p.coverImage),
  };

  const blocks: Record<string, unknown>[] = [org, website, creativeWork, webPage];

  if (allProjects.length) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${SITE_URL}/projects#itemlist`,
      name: "Joric Builders Projects",
      itemListElement: allProjects.map((proj, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: proj.title,
        url: `${SITE_URL}/projects/${proj.slug}`,
      })),
    });
  }

  if (p.faqs.length) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: stripHtml(f.answer) },
      })),
    });
  }

  blocks.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${SITE_URL}/projects`,
      },
      { "@type": "ListItem", position: 3, name: p.title, item: pageUrl },
    ],
  });

  return JSON.stringify(blocks, null, 2);
}
