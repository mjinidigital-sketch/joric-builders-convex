// convex/seedServicesData.ts
// Seed content for all Joric Builders services.
// Sources: NCA (Kenya), KEBS, ISO, ACI, ASTM, PCI/PTI, NRCA, NTMA, WASREB, UIA/RIBA/BRAQ.

export const SITE_URL = "https://joricbuilders.co.ke";
export const SITE_NAME = "Joric Builders";
export const CURRENCY = "KES";

export type SeedCategory = {
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
};

export type SeedService = {
  title: string;
  slug: string;
  categorySlug: string;
  summary: string;
  excerpt: string;
  description: string; // HTML
  coverImage: string;
  coverImageAlt: string;
  sortOrder: number;
  isFeatured?: boolean;
  pricingNote: string;
  startingPrice: number;
  currency: string;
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
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  structuredDataJson: string;
  gallery: { mediaUrl: string; mediaType: "image"; caption: string; altText: string; sortOrder: number }[];
  faqs: { question: string; answer: string; sortOrder: number }[];
  usefulLinks: { label: string; url: string; description: string; isExternal: boolean; sortOrder: number }[];
  features: { title: string; description: string; sortOrder: number }[];
};

const img = (dir: string, file: string) => `/images/services/${dir}/${file}`;

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    name: "Design & Architecture",
    slug: "design-architecture",
    description: "Architectural design, 3D visualization, and building plans for residential and commercial projects.",
    sortOrder: 1,
  },
  {
    name: "Precast & Concrete Works",
    slug: "precast-concrete-works",
    description: "Precast concrete products including beams, blocks, poles, cabros, and fiber-reinforced concrete.",
    sortOrder: 2,
  },
  {
    name: "Building Finishing",
    slug: "building-finishing",
    description: "Interior finishing, wall panels, terrazzo flooring, and surface treatments.",
    sortOrder: 3,
  },
  {
    name: "Roofing & Building Envelope",
    slug: "roofing-building-envelope",
    description: "Roofing systems and weatherproofing for residential and commercial buildings.",
    sortOrder: 4,
  },
  {
    name: "Specialty Structures",
    slug: "specialty-structures",
    description: "Swimming pools, bio-digesters, and other specialty structures.",
    sortOrder: 5,
  },
  {
    name: "Supply & Trade",
    slug: "supply-trade",
    description: "Supply and distribution of certified construction materials.",
    sortOrder: 6,
  },
];

export const SEED_SERVICES: SeedService[] = [
  // ─────────────────────────────────────────────
  // 1. BIO-DIGESTERS
  // ─────────────────────────────────────────────
  {
    title: "Bio-Digester Construction",
    slug: "bio-digesters",
    categorySlug: "specialty-structures",
    summary: "Fixed-dome, balloon, and tubular bio-digesters that treat sewage onsite and produce biogas and fertiliser.",
    excerpt: "Onsite sewage treatment that converts waste into usable biogas and organic fertiliser.",
    pricingNote: "Fixed quote after site survey. Price depends on capacity (litres), number of users, and site conditions.",
    startingPrice: 85000,
    currency: CURRENCY,
    heroTitle: "Bio-Digester Construction in Kenya",
    heroSubtitle: "Onsite sewage treatment, done right",
    heroDescription: "We design, excavate, and build fixed-dome and balloon bio-digesters sized to your household or institution. Every unit is watertight, vented correctly, and built to last decades.",
    heroMediaUrl: img("bio-digesta", "bio-digesta-1.webp"),
    heroMediaAlt: "Finished fixed-dome bio-digester installation by Joric Builders",
    heroCta: "Get a free site assessment",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "View our projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Book a free site survey today",
    ctaUrl: "/contact",
    coverImage: img("bio-digesta", "bio-digesta-1.webp"),
    coverImageAlt: "Bio-digester chamber under construction",
    sortOrder: 1,
    isFeatured: true,
    metaTitle: "Bio-Digester Construction Kenya | Fixed Dome & Balloon Digesters | Joric Builders",
    metaDescription: "Professional bio-digester installation in Kenya. Fixed-dome and balloon digesters for homes, schools and institutions. Biogas, fertiliser, zero pollution. Free site assessment.",
    keywords: ["bio digester Kenya", "fixed dome digester", "balloon digester", "septic tank alternative Kenya", "bio digester construction", "anaerobic digestion Kenya", "BIOLOX digester"],
    ogTitle: "Bio-Digester Construction | Joric Builders Kenya",
    ogDescription: "Onsite sewage treatment that turns waste into biogas and fertiliser. Fixed-dome and balloon digesters built to last.",
    twitterCard: "summary_large_image",
    twitterTitle: "Bio-Digester Construction | Joric Builders Kenya",
    twitterDescription: "Onsite sewage treatment that turns waste into biogas and fertiliser. Fixed-dome and balloon digesters built to last.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Bio-Digester Construction",
      areaServed: "Kenya",
    }),
    description: `
<h2>What Is a Bio-Digester?</h2>
<p>A bio-digester is a sealed tank that breaks down human waste, kitchen waste, and animal manure without oxygen. Bacteria inside the tank convert the waste into biogas (methane) and a nutrient-rich slurry that can be used as fertiliser. Unlike a conventional septic tank, a well-built digester produces almost no sludge and needs little or no emptying.</p>
<p>Anaerobic digestion is a proven wastewater treatment method recognised by the <a href="https://www.who.int/" rel="noopener">World Health Organization</a> and used worldwide for decentralised sanitation.</p>
<h2>Our Bio-Digester Services</h2>
<ul>
<li><strong>Fixed-dome digesters</strong> — a brick or stone dome built underground with a gas outlet. Durable, low maintenance, and the most common choice for homes and institutions.</li>
<li><strong>Balloon digesters</strong> — prefabricated PVC or HDPE bags installed in a trench. Fast to install and easy to relocate.</li>
<li><strong>Tubular / plug-flow digesters</strong> — long horizontal tanks for farms, schools, and commercial sites with higher organic loads.</li>
<li><strong>Retrofit and repair</strong> — fixing failed septic tanks, leaking digesters, and upgrading old systems to modern sealed designs.</li>
</ul>
<h2>Why Choose a Bio-Digester Over a Septic Tank?</h2>
<p>A septic tank only stores waste and relies on soak pits to dispose of it. In many parts of Kenya, soak pits fail when the water table is high or the soil does not drain. A bio-digester treats the waste inside the tank, so there is nothing to soak away — which makes it the safer choice for waterlogged sites and areas near rivers and boreholes.</p>
<p>Key benefits:</p>
<ul>
<li>Produces biogas you can use for cooking and lighting.</li>
<li>Produces fertiliser slurry for your farm or garden.</li>
<li>Zero smell and no flies when vented correctly.</li>
<li>Lasts 20+ years with correct construction.</li>
<li>Complies with environmental and public health requirements.</li>
</ul>
<h2>Our Process</h2>
<ol>
<li><strong>Free site survey</strong> — we check soil, water table, and daily waste load.</li>
<li><strong>Sizing</strong> — we calculate the correct capacity for your number of users.</li>
<li><strong>Excavation</strong> — careful digging to protect foundations and utilities.</li>
<li><strong>Construction</strong> — brick, stone, or PVC per design, with proper inlet, outlet, and gas venting.</li>
<li><strong>Commissioning</strong> — we seed the digester with starter bacteria and explain operation.</li>
</ol>
<h2>Standards We Follow</h2>
<p>Our designs follow accepted anaerobic digestion practice and <a href="https://www.who.int/" rel="noopener">WHO</a> sanitation guidance. Materials are checked against <a href="https://www.kebs.org" rel="noopener">Kenya Bureau of Standards (KEBS)</a> requirements where applicable.</p>
`,
    gallery: [
      { mediaUrl: img("bio-digesta", "bio-digesta-1.webp"), mediaType: "image", caption: "Fixed-dome digester excavation and lining", altText: "Bio-digester chamber construction", sortOrder: 1 },
      { mediaUrl: img("bio-digesta", "bio-digesta-2.webp"), mediaType: "image", caption: "Reinforced dome construction", altText: "Reinforced bio-digester dome under construction", sortOrder: 2 },
      { mediaUrl: img("bio-digesta", "bio-digesta-3.webp"), mediaType: "image", caption: "Gas outlet and venting detail", altText: "Bio-digester gas vent and outlet pipe", sortOrder: 3 },
      { mediaUrl: img("bio-digesta", "bio-digesta-4.webp"), mediaType: "image", caption: "Completed digester cover and access", altText: "Finished bio-digester installation", sortOrder: 4 },
    ],
    faqs: [
      { question: "How much does a bio-digester cost in Kenya?", answer: "A typical household fixed-dome digester starts around KES 85,000 depending on capacity and site conditions. Larger institutional systems are quoted after a site survey.", sortOrder: 1 },
      { question: "Do bio-digesters need emptying?", answer: "No. Unlike septic tanks, a healthy digester breaks down waste continuously. You may need to remove a small amount of sludge every few years depending on usage.", sortOrder: 2 },
      { question: "Can I use the biogas for cooking?", answer: "Yes. The gas can be piped to a kitchen stove. Output depends on the amount and type of waste fed into the digester.", sortOrder: 3 },
      { question: "How long does construction take?", answer: "Most household digesters take 1–2 weeks from excavation to commissioning, weather permitting.", sortOrder: 4 },
      { question: "Is a bio-digester better than a septic tank?", answer: "In most Kenyan conditions, yes — it treats waste onsite, works on high water tables, produces no foul smell, and gives you biogas and fertiliser.", sortOrder: 5 },
      { question: "What size digester do I need?", answer: "Sizing depends on the number of users and daily waste volume. A free site survey lets us calculate the correct capacity.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Kenya's construction regulator — checks contractor registration and site standards.", isExternal: true, sortOrder: 1 },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "National standards body for materials and products used in construction.", isExternal: true, sortOrder: 2 },
      { label: "World Health Organization — Sanitation", url: "https://www.who.int/health-topics/sanitation", description: "Guidelines on onsite sanitation and anaerobic digestion.", isExternal: true, sortOrder: 3 },
      { label: "Sanivation — Bio-digester Technology", url: "https://sanivation.org", description: "Non-profit research on bio-digester design and implementation in East Africa.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Free site assessment", description: "We survey soil, water table, and waste load before quoting.", sortOrder: 1 },
      { title: "Fixed-dome and balloon options", description: "Choose the design that fits your budget and site.", sortOrder: 2 },
      { title: "Biogas-ready piping", description: "Correct gas outlet and venting built into every digester.", sortOrder: 3 },
      { title: "20+ year lifespan", description: "Properly built digesters last decades with minimal maintenance.", sortOrder: 4 },
      { title: "NCA-registered crews", description: "Work carried out by trained, registered construction teams.", sortOrder: 5 },
      { title: "After-care support", description: "Commissioning, bacteria seeding, and user training included.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 2. BUILDING MATERIALS SUPPLIER
  // ─────────────────────────────────────────────
  {
    title: "Building Materials Supply",
    slug: "building-materials-supply",
    categorySlug: "supply-trade",
    summary: "Supply of cement, steel, blocks, roofing sheets, timber, and finishing materials sourced from certified manufacturers.",
    excerpt: "Certified building materials delivered to your site, sourced from trusted Kenyan manufacturers.",
    pricingNote: "Prices vary by material, brand, and quantity. Request a quote for your bill of quantities.",
    startingPrice: 5000,
    currency: CURRENCY,
    heroTitle: "Building Materials Supply in Kenya",
    heroSubtitle: "Certified materials, delivered on time",
    heroDescription: "We supply cement, reinforcement steel, blocks, roofing, timber, and finishing materials from KEBS-certified manufacturers. One order, one delivery, one point of accountability.",
    heroMediaUrl: img("building-materials-supplier", "building-materials-1.webp"),
    heroMediaAlt: "Stacked building materials ready for delivery",
    heroCta: "Request a materials quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "Talk to our team",
    heroCtaSecondaryUrl: "/contact",
    ctaText: "Get a materials quotation today",
    ctaUrl: "/contact",
    coverImage: img("building-materials-supplier", "building-materials-1.webp"),
    coverImageAlt: "Building materials supplier warehouse",
    sortOrder: 2,
    metaTitle: "Building Materials Supplier Kenya | Cement, Steel, Blocks & More | Joric Builders",
    metaDescription: "Buy building materials in Kenya from certified suppliers. Cement, steel, blocks, roofing sheets and finishing materials delivered countrywide. Get a quote today.",
    keywords: ["building materials Kenya", "buy cement Kenya", "steel reinforcement supplier", "blocks supplier Nairobi", "construction materials delivery", "KEBS certified materials"],
    ogTitle: "Building Materials Supply | Joric Builders Kenya",
    ogDescription: "Certified building materials delivered to your site. Cement, steel, blocks, roofing and more.",
    twitterCard: "summary_large_image",
    twitterTitle: "Building Materials Supply | Joric Builders Kenya",
    twitterDescription: "Certified building materials delivered to your site. Cement, steel, blocks, roofing and more.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Building Materials Supply",
      areaServed: "Kenya",
    }),
    description: `
<h2>Building Materials Supply You Can Trust</h2>
<p>Substandard materials are the leading cause of premature building failure in Kenya — cracking walls, corroding steel, and leaking roofs. We supply only materials from manufacturers certified by the <a href="https://www.kebs.org" rel="noopener">Kenya Bureau of Standards (KEBS)</a>, so what reaches your site meets national standards.</p>
<h2>What We Supply</h2>
<ul>
<li><strong>Cement and concrete products</strong> — Portland cement, ready-mix concrete, and precast elements.</li>
<li><strong>Steel and reinforcement</strong> — ribbed bars, mesh, and fabrication-grade reinforcement steel.</li>
<li><strong>Masonry</strong> — concrete blocks, bricks, and stone.</li>
<li><strong>Roofing</strong> — iron sheets, tiles, gutters, and accessories.</li>
<li><strong>Timber and formwork</strong> — treated timber, plywood, and formwork systems.</li>
<li><strong>Finishing materials</strong> — paints, tiles, sanitary ware, and ceiling systems.</li>
</ul>
<h2>Why Buy Through Joric Builders?</h2>
<ul>
<li><strong>Verified quality</strong> — we check manufacturer certifications before stocking a product.</li>
<li><strong>Bulk pricing</strong> — better rates on large orders, with flexible payment terms for contractors.</li>
<li><strong>Nationwide delivery</strong> — we deliver to sites across Kenya.</li>
<li><strong>One supplier</strong> — consolidate your bill of quantities with one accountable supplier.</li>
<li><strong>Technical advice</strong> — our team helps you choose the right spec for your project.</li>
</ul>
<h2>How Ordering Works</h2>
<ol>
<li>Send us your bill of quantities or a list of required materials.</li>
<li>We confirm availability, brand options, and pricing.</li>
<li>We schedule delivery to your site at a convenient time.</li>
<li>You receive an invoice with delivery documentation.</li>
</ol>
<p>All materials are supplied in accordance with <a href="https://www.kebs.org" rel="noopener">KEBS</a> standards. For large projects, we can align deliveries with your construction schedule to avoid site congestion.</p>
`,
    gallery: [
      { mediaUrl: img("building-materials-supplier", "building-materials-1.webp"), mediaType: "image", caption: "Materials yard and stock", altText: "Building materials yard", sortOrder: 1 },
      { mediaUrl: img("building-materials-supplier", "building-materials-2.webp"), mediaType: "image", caption: "Cement and masonry supply", altText: "Cement bags and blocks supply", sortOrder: 2 },
      { mediaUrl: img("building-materials-supplier", "building-materials-3.webp"), mediaType: "image", caption: "Steel reinforcement delivery", altText: "Steel reinforcement bars for delivery", sortOrder: 3 },
      { mediaUrl: img("building-materials-supplier", "building-materials-4.webp"), mediaType: "image", caption: "Loading for site delivery", altText: "Loading building materials for delivery", sortOrder: 4 },
    ],
    faqs: [
      { question: "Do you deliver outside Nairobi?", answer: "Yes. We deliver to sites countrywide. Delivery cost depends on quantity and destination.", sortOrder: 1 },
      { question: "Are your materials KEBS certified?", answer: "We supply materials from KEBS-certified manufacturers and can provide certification details on request.", sortOrder: 2 },
      { question: "Can I get a discount on bulk orders?", answer: "Yes. Contractors and large projects receive volume pricing. Send your bill of quantities for a quote.", sortOrder: 3 },
      { question: "Do you supply to individuals or only contractors?", answer: "Both. We supply homeowners, contractors, and institutions.", sortOrder: 4 },
      { question: "How do I get a quotation?", answer: "Send your material list or bill of quantities via our contact page and we will respond with pricing and availability.", sortOrder: 5 },
    ],
    usefulLinks: [
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "National standards for cement, steel, blocks, and other construction materials.", isExternal: true, sortOrder: 1 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Regulator ensuring compliant construction materials and contractors.", isExternal: true, sortOrder: 2 },
      { label: "Bamburi Cement", url: "https://www.bamburi.co.ke", description: "One of Kenya's leading cement manufacturers.", isExternal: true, sortOrder: 3 },
      { label: "National Environment Management Authority", url: "https://www.nema.go.ke", description: "Environmental compliance for construction materials and waste.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "KEBS-certified stock", description: "Materials sourced only from certified manufacturers.", sortOrder: 1 },
      { title: "Countrywide delivery", description: "Deliveries to sites across Kenya.", sortOrder: 2 },
      { title: "Bulk pricing", description: "Volume discounts for contractors and large projects.", sortOrder: 3 },
      { title: "Full material range", description: "Cement, steel, blocks, roofing, timber, and finishing materials.", sortOrder: 4 },
      { title: "Technical guidance", description: "Help choosing the right spec for your project.", sortOrder: 5 },
      { title: "One accountable supplier", description: "Consolidate your procurement with one point of contact.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 3. CABROS AND PAVERS
  // ─────────────────────────────────────────────
  {
    title: "Cabros (Plinth Beams) & Pavers",
    slug: "cabros-and-pavers",
    categorySlug: "precast-concrete-works",
    summary: "Precast cabros (plinth beams) for foundation tying and interlocking pavers for driveways, walkways, and commercial paving.",
    excerpt: "Precast plinth beams and interlocking pavers for strong foundations and durable paving.",
    pricingNote: "Quoted per piece or per square metre depending on size, reinforcement, and finish.",
    startingPrice: 350,
    currency: CURRENCY,
    heroTitle: "Cabros & Pavers — Strong Foundations, Durable Surfaces",
    heroSubtitle: "Precast concrete, made to last",
    heroDescription: "Cabros (plinth beams) tie your foundation walls together and stop cracking. Our interlocking pavers give you driveways, walkways, and yards that handle Kenyan sun and rain.",
    heroMediaUrl: img("cabros-and-pavers", "Cabros-and-pavers-1.webp"),
    heroMediaAlt: "Precast cabros and pavers stacked at the yard",
    heroCta: "Request a quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "See projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Get cabro and paver pricing today",
    ctaUrl: "/contact",
    coverImage: img("cabros-and-pavers", "Cabros-and-pavers-1.webp"),
    coverImageAlt: "Precast cabros and pavers",
    sortOrder: 3,
    metaTitle: "Cabros & Pavers Kenya | Precast Plinth Beams & Interlocking Pavers | Joric Builders",
    metaDescription: "Buy precast cabros (plinth beams) and interlocking pavers in Kenya. Durable concrete products for foundations and paving. Get a quote from Joric Builders.",
    keywords: ["cabros Kenya", "plinth beams", "interlocking pavers Kenya", "precast concrete beams", "pavers for driveway", "foundation beams Kenya"],
    ogTitle: "Cabros & Pavers | Joric Builders Kenya",
    ogDescription: "Precast plinth beams and interlocking pavers for strong foundations and durable paving.",
    twitterCard: "summary_large_image",
    twitterTitle: "Cabros & Pavers | Joric Builders Kenya",
    twitterDescription: "Precast plinth beams and interlocking pavers for strong foundations and durable paving.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Precast Cabros & Pavers",
      areaServed: "Kenya",
    }),
    description: `
<h2>What Are Cabros?</h2>
<p>In Kenyan construction, <em>cabros</em> are precast plinth beams — also called ground beams or foundation ties. They run along the top of your foundation walls and lock the walls together so the building acts as one unit. Without cabros, walls can spread or crack under load.</p>
<h2>What We Offer</h2>
<ul>
<li><strong>Precast cabros</strong> — standard and custom lengths, with reinforcement for load-bearing walls.</li>
<li><strong>Interlocking pavers</strong> — concrete pavers for driveways, parking yards, walkways, and commercial paving.</li>
<li><strong>Custom precast</strong> — beams and pavers made to your dimensions and finish.</li>
</ul>
<h2>Why Cabros Matter</h2>
<p>Foundation walls carry the load of the entire building. Cabros distribute that load evenly and resist the lateral forces that cause walls to lean or crack. Precast cabros are cured under controlled conditions, so they are stronger and more consistent than cast-in-place beams.</p>
<h2>Why Choose Our Pavers?</h2>
<ul>
<li>High compressive strength concrete — resists cracking under vehicle loads.</li>
<li>Interlocking design — no mortar needed, easy to repair individual units.</li>
<li>UV and rain resistant — colour stays true through Kenyan weather.</li>
<li>Permeable jointing options — reduces surface water pooling.</li>
</ul>
<h2>Quality Standards</h2>
<p>Our precast products are manufactured to consistent strength grades and checked against <a href="https://www.kebs.org" rel="noopener">KEBS</a> requirements for concrete products. Pavers meet dimensional and strength tolerances used in interlocking pavement systems (see <a href="https://www.astm.org/c936" rel="noopener">ASTM C936</a> for paver specifications).</p>
`,
    gallery: [
      { mediaUrl: img("cabros-and-pavers", "Cabros-and-pavers-1.webp"), mediaType: "image", caption: "Precast cabros stacked in yard", altText: "Precast plinth beams (cabros)", sortOrder: 1 },
      { mediaUrl: img("cabros-and-pavers", "Cabros-and-pavers-2.webp"), mediaType: "image", caption: "Cabro reinforcement detail", altText: "Reinforced cabro beam", sortOrder: 2 },
      { mediaUrl: img("cabros-and-pavers", "Cabros-and-pavers-3.webp"), mediaType: "image", caption: "Interlocking pavers in multiple colours", altText: "Concrete interlocking pavers", sortOrder: 3 },
      { mediaUrl: img("cabros-and-pavers", "Cabros-and-pavers-4.webp"), mediaType: "image", caption: "Paver installation pattern", altText: "Pavers laid in herringbone pattern", sortOrder: 4 },
      { mediaUrl: img("cabros-and-pavers", "Cabros-and-pavers-5.webp"), mediaType: "image", caption: "Driveway paving project", altText: "Completed driveway with interlocking pavers", sortOrder: 5 },
      { mediaUrl: img("cabros-and-pavers", "Cabros-and-pavers-6.webp"), mediaType: "image", caption: "Commercial paving area", altText: "Commercial area paved with interlocking pavers", sortOrder: 6 },
      { mediaUrl: img("cabros-and-pavers", "Cabros-and-pavers-7.webp"), mediaType: "image", caption: "Yard and stock view", altText: "Precast cabros and pavers in storage yard", sortOrder: 7 },
    ],
    faqs: [
      { question: "What are cabros in construction?", answer: "Cabros are precast plinth beams (also called ground beams) that tie foundation walls together and distribute building loads.", sortOrder: 1 },
      { question: "What size cabros do I need?", answer: "Size depends on wall thickness, building height, and load. We size cabros from your structural drawings or site measurements.", sortOrder: 2 },
      { question: "How much do pavers cost?", answer: "Pavers are priced per square metre or per piece depending on size and finish. Send your area measurements for a quote.", sortOrder: 3 },
      { question: "Do pavers need mortar?", answer: "No. Interlocking pavers are laid on a sand or gravel bed and locked together — no mortar required.", sortOrder: 4 },
      { question: "Can I install pavers myself?", answer: "Yes, with basic site preparation. For large areas we can also supply and install.", sortOrder: 5 },
      { question: "Do you deliver?", answer: "Yes, we deliver cabros and pavers to sites across Kenya.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for concrete products and construction materials.", isExternal: true, sortOrder: 1 },
      { label: "ASTM C936 — Pavers", url: "https://www.astm.org/c936", description: "Standard specification for solid concrete interlocking paving units.", isExternal: true, sortOrder: 2 },
      { label: "American Concrete Institute (ACI)", url: "https://www.concrete.org", description: "Technical resources on concrete design and construction.", isExternal: true, sortOrder: 3 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Contractor registration and construction regulation in Kenya.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Precast quality", description: "Cured under controlled conditions for consistent strength.", sortOrder: 1 },
      { title: "Custom sizes", description: "Cabros and pavers made to your dimensions.", sortOrder: 2 },
      { title: "Reinforced options", description: "Steel-reinforced cabros for load-bearing walls.", sortOrder: 3 },
      { title: "Multiple paver colours", description: "Grey, red, charcoal, and other finishes.", sortOrder: 4 },
      { title: "Bulk supply", description: "Volume pricing for contractors and large projects.", sortOrder: 5 },
      { title: "Nationwide delivery", description: "Delivery to sites across Kenya.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 4. CONCRETE FIBER MESH
  // ─────────────────────────────────────────────
  {
    title: "Concrete Fiber Mesh",
    slug: "concrete-fiber-mesh",
    categorySlug: "precast-concrete-works",
    summary: "Steel and synthetic fiber mesh reinforcement for slabs, floors, driveways, and industrial concrete floors.",
    excerpt: "Fiber mesh reinforcement that controls cracking and replaces traditional steel mesh in many slabs.",
    pricingNote: "Priced per square metre or per roll depending on fiber type, dosage, and area.",
    startingPrice: 120,
    currency: CURRENCY,
    heroTitle: "Concrete Fiber Mesh Reinforcement",
    heroSubtitle: "Crack control without the steel",
    heroDescription: "Distribute fiber mesh through your concrete to control cracking, improve toughness, and reduce labour. We supply and advise on the right fiber type for your slab.",
    heroMediaUrl: img("concrete-fiber-mesh", "Concrete-fiber-mesh-1.webp"),
    heroMediaAlt: "Concrete fiber mesh reinforcement being placed",
    heroCta: "Get a quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "Ask a question",
    heroCtaSecondaryUrl: "/contact",
    ctaText: "Request fiber mesh pricing",
    ctaUrl: "/contact",
    coverImage: img("concrete-fiber-mesh", "Concrete-fiber-mesh-1.webp"),
    coverImageAlt: "Concrete fiber mesh product",
    sortOrder: 4,
    metaTitle: "Concrete Fiber Mesh Kenya | Slab Reinforcement | Joric Builders",
    metaDescription: "Concrete fiber mesh for slabs, floors, and driveways in Kenya. Crack control and toughness without steel mesh. Supply and advice from Joric Builders.",
    keywords: ["concrete fiber mesh Kenya", "fiber reinforced concrete", "slab reinforcement Kenya", "concrete crack control", "steel fiber mesh", "synthetic fiber concrete"],
    ogTitle: "Concrete Fiber Mesh | Joric Builders Kenya",
    ogDescription: "Fiber mesh reinforcement that controls cracking and improves concrete toughness.",
    twitterCard: "summary_large_image",
    twitterTitle: "Concrete Fiber Mesh | Joric Builders Kenya",
    twitterDescription: "Fiber mesh reinforcement that controls cracking and improves concrete toughness.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Concrete Fiber Mesh Supply",
      areaServed: "Kenya",
    }),
    description: `
<h2>What Is Concrete Fiber Mesh?</h2>
<p>Fiber mesh is a reinforcement made of thousands of small steel or synthetic fibers mixed through concrete. It controls early-age cracking, improves toughness, and in many slabs can replace traditional steel mesh (BRC) — saving labour and reducing the risk of mesh being placed too low or missing cover.</p>
<p>Fiber-reinforced concrete is recognised under <a href="https://www.astm.org/c1116" rel="noopener">ASTM C1116</a> and similar international standards.</p>
<h2>Steel Fiber vs Synthetic Fiber</h2>
<table>
<tr><th></th><th>Steel Fiber</th><th>Synthetic Fiber</th></tr>
<tr><td>Best for</td><td>Industrial floors, heavy loads, abrasion</td><td>Plaster, screeds, shrinkage control</td></tr>
<tr><td>Strength</td><td>High post-crack performance</td><td>Moderate, mainly crack control</td></tr>
<tr><td>Corrosion</td><td>Needs cover in exposed work</td><td>Non-corrosive</td></tr>
</table>
<h2>Where We Use It</h2>
<ul>
<li>Ground floors and suspended slabs</li>
<li>Driveways, parking yards, and aprons</li>
<li>Industrial and warehouse floors</li>
<li>Shotcrete and repair works</li>
<li>Screeds and levelling beds</li>
</ul>
<h2>Benefits</h2>
<ul>
<li>Controls plastic-shrinkage and drying cracks.</li>
<li>Replaces or supplements steel mesh — less labour.</li>
<li>Improves impact and abrasion resistance.</li>
<li>Distributes through the whole pour, not just one plane.</li>
<li>Available in different lengths and dosages per cubic metre.</li>
</ul>
<h2>Dosage Guidance</h2>
<p>Dosage depends on the application — typically 15–60 kg of steel fiber or 0.6–0.9 kg of synthetic fiber per cubic metre of concrete. We recommend the right dosage based on your slab thickness and expected loads. Our recommendations align with <a href="https://www.concrete.org" rel="noopener">ACI</a> practice for fiber-reinforced concrete.</p>
`,
    gallery: [
      { mediaUrl: img("concrete-fiber-mesh", "Concrete-fiber-mesh-1.webp"), mediaType: "image", caption: "Fiber mesh being placed in slab", altText: "Concrete fiber mesh reinforcement", sortOrder: 1 },
      { mediaUrl: img("concrete-fiber-mesh", "Concrete-fiber-mesh-2.webp"), mediaType: "image", caption: "Fiber-dosed concrete pour", altText: "Concrete with fiber reinforcement being poured", sortOrder: 2 },
      { mediaUrl: img("concrete-fiber-mesh", "Concrete-fiber-mesh-3.webp"), mediaType: "image", caption: "Finished industrial floor", altText: "Finished fiber-reinforced concrete floor", sortOrder: 3 },
    ],
    faqs: [
      { question: "Can fiber mesh replace steel mesh?", answer: "For many slabs yes, especially ground floors and industrial slabs. Structural slabs may still need designed steel — we advise per project.", sortOrder: 1 },
      { question: "How much fiber do I need?", answer: "Typical dosage is 15–60 kg steel fiber or 0.6–0.9 kg synthetic fiber per cubic metre. We confirm based on your slab spec.", sortOrder: 2 },
      { question: "Does fiber mesh rust?", answer: "Steel fiber can corrode if cover is insufficient in exposed work. Synthetic fiber is non-corrosive and better for thin or exposed sections.", sortOrder: 3 },
      { question: "Will it stop all cracks?", answer: "It greatly reduces cracking but cannot eliminate it entirely. Proper curing and jointing still matter.", sortOrder: 4 },
      { question: "Do you supply or install?", answer: "Both — we supply fiber mesh and can advise on batching and placement for your pour.", sortOrder: 5 },
    ],
    usefulLinks: [
      { label: "ASTM C1116 — Fiber-Reinforced Concrete", url: "https://www.astm.org/c1116", description: "Standard specification for fiber-reinforced concrete.", isExternal: true, sortOrder: 1 },
      { label: "American Concrete Institute", url: "https://www.concrete.org", description: "ACI guides on fiber-reinforced concrete design and construction.", isExternal: true, sortOrder: 2 },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for concrete and construction materials.", isExternal: true, sortOrder: 3 },
      { label: "The Concrete Centre", url: "https://www.concretecentre.com", description: "Technical guidance on concrete floors and reinforcement.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Steel and synthetic options", description: "Choose the fiber type for your application.", sortOrder: 1 },
      { title: "Crack control", description: "Reduces plastic-shrinkage and drying cracks.", sortOrder: 2 },
      { title: "Labour saving", description: "Can replace steel mesh in many slabs.", sortOrder: 3 },
      { title: "Dosage advice", description: "We recommend the right dosage per cubic metre.", sortOrder: 4 },
      { title: "Supply and placement", description: "We supply and can support your pour.", sortOrder: 5 },
      { title: "KEBS-aligned specs", description: "Materials meet Kenyan construction standards.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 5. CONCRETE POLES
  // ─────────────────────────────────────────────
  {
    title: "Precast Concrete Poles",
    slug: "concrete-poles",
    categorySlug: "precast-concrete-works",
    summary: "Precast and prestressed concrete poles for electricity, telecom, and street lighting, made to order in standard lengths and classes.",
    excerpt: "Durable concrete poles for power lines, telecom, and street lighting — made to order.",
    pricingNote: "Quoted per pole based on length, class (strength), and quantity. Bulk orders priced lower per unit.",
    startingPrice: 25000,
    currency: CURRENCY,
    heroTitle: "Precast Concrete Poles",
    heroSubtitle: "Strong, durable, made to order",
    heroDescription: "We manufacture concrete poles for electricity distribution, telecom lines, and street lighting. Standard and custom lengths, reinforced for Kenyan wind and load conditions.",
    heroMediaUrl: img("concrete-poles", "concrete-poles-1.webp"),
    heroMediaAlt: "Precast concrete poles in storage",
    heroCta: "Request a quotation",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "View projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Get pole pricing today",
    ctaUrl: "/contact",
    coverImage: img("concrete-poles", "concrete-poles-1.webp"),
    coverImageAlt: "Precast concrete pole",
    sortOrder: 5,
    metaTitle: "Concrete Poles Kenya | Precast Power & Telecom Poles | Joric Builders",
    metaDescription: "Precast and prestressed concrete poles for electricity, telecom, and lighting in Kenya. Custom lengths and classes. Get a quote from Joric Builders.",
    keywords: ["concrete poles Kenya", "precast poles", "power poles supplier", "telecom poles Kenya", "street lighting poles", "prestressed concrete pole"],
    ogTitle: "Concrete Poles | Joric Builders Kenya",
    ogDescription: "Precast concrete poles for power, telecom, and lighting — made to order.",
    twitterCard: "summary_large_image",
    twitterTitle: "Concrete Poles | Joric Builders Kenya",
    twitterDescription: "Precast concrete poles for power, telecom, and lighting — made to order.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Precast Concrete Poles",
      areaServed: "Kenya",
    }),
    description: `
<h2>Why Concrete Poles?</h2>
<p>Concrete poles outlast timber and steel in Kenyan conditions. They do not rot, do not need creosote treatment, resist termites and corrosion, and maintain their strength for decades. Precast concrete poles are the standard choice for rural electrification, telecom distribution, and street lighting.</p>
<h2>What We Manufacture</h2>
<ul>
<li><strong>Distribution poles</strong> — for overhead power lines in standard classes and lengths.</li>
<li><strong>Transmission poles</strong> — heavier-duty poles for higher loads.</li>
<li><strong>Telecom poles</strong> — for aerial fibre and wireless equipment.</li>
<li><strong>Street lighting poles</strong> — with mounting provisions for luminaires.</li>
<li><strong>Custom poles</strong> — made to your length, taper, and class requirements.</li>
</ul>
<h2>How Poles Are Made</h2>
<ol>
<li><strong>Steel cage fabrication</strong> — longitudinal bars and spiral reinforcement tied to spec.</li>
<li><strong>Moulding</strong> — concrete placed in steel moulds with correct cover.</li>
<li><strong>Prestressing (where applicable)</strong> — high-tensile strands tensioned for higher strength classes.</li>
<li><strong>Curing</strong> — steam or water curing for controlled strength gain.</li>
<li><strong>Testing</strong> — strength and dimensional checks before release.</li>
</ol>
<h2>Standards</h2>
<p>Our poles are designed to carry the loads specified by the <a href="https://www.nesc.org" rel="noopener">NESC</a> (National Electrical Safety Code) and utility requirements. Manufacturing follows <a href="https://www.pci.org" rel="noopener">PCI</a> (Precast/Prestressed Concrete Institute) practice and is verified against <a href="https://www.kebs.org" rel="noopener">KEBS</a> requirements.</p>
`,
    gallery: [
      { mediaUrl: img("concrete-poles", "concrete-poles-1.webp"), mediaType: "image", caption: "Precast concrete poles ready for dispatch", altText: "Concrete poles in storage yard", sortOrder: 1 },
      { mediaUrl: img("concrete-poles", "concrete-poles-2.webp"), mediaType: "image", caption: "Pole reinforcement cage", altText: "Steel reinforcement cage for concrete pole", sortOrder: 2 },
      { mediaUrl: img("concrete-poles", "concrete-poles-3.webp"), mediaType: "image", caption: "Erected power pole", altText: "Installed concrete pole carrying power lines", sortOrder: 3 },
    ],
    faqs: [
      { question: "What lengths and classes are available?", answer: "Standard lengths from 8m to 18m in various strength classes. We also make custom sizes — tell us your requirements.", sortOrder: 1 },
      { question: "Are the poles prestressed?", answer: "Higher class poles are prestressed for greater strength. Standard class poles use reinforced concrete.", sortOrder: 2 },
      { question: "How long do concrete poles last?", answer: "A properly made concrete pole lasts 30–50 years with minimal maintenance.", sortOrder: 3 },
      { question: "Do you install poles?", answer: "We primarily manufacture and supply. Installation is done by qualified line contractors — we can recommend partners.", sortOrder: 4 },
      { question: "What is the minimum order?", answer: "There is no strict minimum, but bulk orders are priced lower per pole. Contact us for a quote.", sortOrder: 5 },
    ],
    usefulLinks: [
      { label: "Precast/Prestressed Concrete Institute (PCI)", url: "https://www.pci.org", description: "Standards and resources for precast concrete products.", isExternal: true, sortOrder: 1 },
      { label: "National Electrical Safety Code (NESC)", url: "https://www.nesc.org", description: "Safety requirements for overhead utility construction.", isExternal: true, sortOrder: 2 },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for concrete products used in Kenya.", isExternal: true, sortOrder: 3 },
      { label: "Kenya Power", url: "https://www.kplc.co.ke", description: "Utility requirements for distribution and transmission poles.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Custom lengths and classes", description: "Made to your pole specification.", sortOrder: 1 },
      { title: "Prestressed options", description: "Higher strength classes for heavy loads.", sortOrder: 2 },
      { title: "Long lifespan", description: "30–50 year service life with low maintenance.", sortOrder: 3 },
      { title: "No rot or corrosion", description: "Unlike timber or steel, concrete does not deteriorate.", sortOrder: 4 },
      { title: "Bulk pricing", description: "Lower unit cost on large orders.", sortOrder: 5 },
      { title: "NESC-compliant design", description: "Designed to utility load requirements.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 6. INTERIOR FINISHING
  // ─────────────────────────────────────────────
  {
    title: "Interior Finishing",
    slug: "interior-finishing",
    categorySlug: "building-finishing",
    summary: "Partitions, suspended ceilings, plastering, screeding, tiling, and painting for homes and commercial spaces.",
    excerpt: "Complete interior finishing — partitions, ceilings, tiling, and painting done to a high standard.",
    pricingNote: "Quoted per square metre per trade. Combined packages available for whole interiors.",
    startingPrice: 850,
    currency: CURRENCY,
    heroTitle: "Interior Finishing Services",
    heroSubtitle: "Clean lines, quality surfaces",
    heroDescription: "From partitions and suspended ceilings to tiling and painting — we finish interiors to a standard that lasts. Residential and commercial.",
    heroMediaUrl: img("interior-finishing", "interior-finishing-1.webp"),
    heroMediaAlt: "Finished interior with partitions and ceiling",
    heroCta: "Get a finishing quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "View projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Request an interior finishing quote",
    ctaUrl: "/contact",
    coverImage: img("interior-finishing", "interior-finishing-1.webp"),
    coverImageAlt: "Interior finishing work",
    sortOrder: 6,
    isFeatured: true,
    metaTitle: "Interior Finishing Kenya | Partitions, Ceilings, Tiling & Painting | Joric Builders",
    metaDescription: "Professional interior finishing in Kenya. Partitions, suspended ceilings, plastering, tiling, and painting for homes and offices. Get a quote.",
    keywords: ["interior finishing Kenya", "partitions Nairobi", "suspended ceiling", "plastering services", "tiling Kenya", "painting contractors Nairobi", "fit out services"],
    ogTitle: "Interior Finishing | Joric Builders Kenya",
    ogDescription: "Partitions, ceilings, tiling, and painting — finished to a standard that lasts.",
    twitterCard: "summary_large_image",
    twitterTitle: "Interior Finishing | Joric Builders Kenya",
    twitterDescription: "Partitions, ceilings, tiling, and painting — finished to a standard that lasts.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Interior Finishing",
      areaServed: "Kenya",
    }),
    description: `
<h2>Interior Finishing, Done Properly</h2>
<p>The difference between a good building and a great interior is in the finishing. We handle every surface inside your building — walls, ceilings, floors — with careful workmanship and quality materials.</p>
<h2>Our Interior Finishing Trades</h2>
<ul>
<li><strong>Partitions</strong> — stud walls, drywall, and block partitions for homes and offices.</li>
<li><strong>Suspended ceilings</strong> — gypsum board, mineral fibre, and aluminium grid systems.</li>
<li><strong>Plastering and screeding</strong> — smooth walls and level floors ready for decoration.</li>
<li><strong>Tiling</strong> — wall and floor tiles for kitchens, bathrooms, and commercial areas.</li>
<li><strong>Painting</strong> — emulsion, oil-based, and specialty coatings.</li>
<li><strong>Joinery and fit-out</strong> — built-in cupboards, reception desks, and counters.</li>
</ul>
<h2>Residential Finishing</h2>
<p>We finish houses to handover standard — smooth plastered walls, level screeds, fitted ceilings, tiled wet areas, and painted surfaces ready for furniture. We work from architectural drawings or your own specifications.</p>
<h2>Commercial Fit-Out</h2>
<p>For offices, shops, restaurants, and clinics we provide full fit-out: partitions, ceilings, flooring, tiling, and painting — delivered on programme with minimal disruption.</p>
<h2>Materials and Standards</h2>
<p>We use quality materials from reputable suppliers and apply finishes to <a href="https://www.kebs.org" rel="noopener">KEBS</a>-aligned specifications. Paints and coatings are selected for the Kenyan climate — humidity-resistant in wet areas, UV-stable on exterior-adjacent walls.</p>
`,
    gallery: [
      { mediaUrl: img("interior-finishing", "interior-finishing-1.webp"), mediaType: "image", caption: "Completed interior fit-out", altText: "Finished interior with ceiling and partitions", sortOrder: 1 },
      { mediaUrl: img("interior-finishing", "interior-finishing-2.webp"), mediaType: "image", caption: "Partition installation", altText: "Interior partition under construction", sortOrder: 2 },
      { mediaUrl: img("interior-finishing", "interior-finishing-3.webp"), mediaType: "image", caption: "Tiling work in progress", altText: "Wall tiling being installed", sortOrder: 3 },
      { mediaUrl: img("interior-finishing", "interior-finishing-4.webp"), mediaType: "image", caption: "Suspended ceiling grid", altText: "Suspended ceiling installation", sortOrder: 4 },
      { mediaUrl: img("interior-finishing", "interior-finishing-5.webp"), mediaType: "image", caption: "Finished painted interior", altText: "Completed painted interior space", sortOrder: 5 },
    ],
    faqs: [
      { question: "How much does interior finishing cost?", answer: "Finishing is priced per square metre per trade. A full interior package is quoted after measuring your space.", sortOrder: 1 },
      { question: "Do you do plastering and painting?", answer: "Yes. We handle plastering, screeding, tiling, painting, partitions, and ceilings — or individual trades.", sortOrder: 2 },
      { question: "Can you work from my own drawings?", answer: "Yes. We work from architectural drawings, your specifications, or we can advise on finishes.", sortOrder: 3 },
      { question: "How long does finishing take?", answer: "Depends on area and scope. A typical 3-bedroom house finishes in 3–6 weeks.", sortOrder: 4 },
      { question: "Do you supply materials?", answer: "We can supply materials or work with materials you provide — whichever you prefer.", sortOrder: 5 },
      { question: "Do you finish commercial spaces?", answer: "Yes, we do offices, shops, restaurants, and clinics — full fit-out available.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for paints, tiles, and finishing materials.", isExternal: true, sortOrder: 1 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Registered contractors for compliant construction work.", isExternal: true, sortOrder: 2 },
      { label: "Board of Registration of Architects (BORA)", url: "https://www.bora.go.ke", description: "Regulates architects and building design professionals in Kenya.", isExternal: true, sortOrder: 3 },
      { label: "ASTM International", url: "https://www.astm.org", description: "Standards for construction materials and finishes.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Full finishing package", description: "Partitions, ceilings, tiling, painting — one contractor.", sortOrder: 1 },
      { title: "Residential and commercial", description: "Homes, offices, shops, and institutions.", sortOrder: 2 },
      { title: "Quality materials", description: "Reputable brands suited to the Kenyan climate.", sortOrder: 3 },
      { title: "On-programme delivery", description: "Commercial fit-outs delivered to schedule.", sortOrder: 4 },
      { title: "Workmanship warranty", description: "We stand behind our finishing work.", sortOrder: 5 },
      { title: "Minimal disruption", description: "Clean site practices throughout the project.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 7. MANSION DESIGN (mansionnate-design)
  // ─────────────────────────────────────────────
  {
    title: "Mansion & Luxury Home Design",
    slug: "mansion-design",
    categorySlug: "design-architecture",
    summary: "Architectural design for luxury homes and mansions — concept, 3D visualization, construction drawings, and approvals.",
    excerpt: "Bespoke architectural design for luxury homes and mansions, from concept to approved drawings.",
    pricingNote: "Design fees quoted per project based on size, complexity, and deliverables (plans, 3D, approvals).",
    startingPrice: 150000,
    currency: CURRENCY,
    heroTitle: "Mansion & Luxury Home Design",
    heroSubtitle: "Architecture that makes a statement",
    heroDescription: "We design luxury homes and mansions that balance beauty, function, and buildability — from first sketch to approved construction drawings.",
    heroMediaUrl: img("mansionnate-design", "mansionnate-design-1.webp"),
    heroMediaAlt: "Luxury mansion architectural design render",
    heroCta: "Start your design",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "See our work",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Commission a mansion design",
    ctaUrl: "/contact",
    coverImage: img("mansionnate-design", "mansionnate-design-1.webp"),
    coverImageAlt: "Mansion design project",
    sortOrder: 7,
    isFeatured: true,
    metaTitle: "Mansion Design Kenya | Luxury Home Architecture | Joric Builders",
    metaDescription: "Luxury mansion and home design in Kenya. Architectural concept, 3D visualization, and construction drawings. Get a design quote from Joric Builders.",
    keywords: ["mansion design Kenya", "luxury home design", "architectural design Nairobi", "home design Kenya", "3D house design", "building plans Kenya"],
    ogTitle: "Mansion & Luxury Home Design | Joric Builders Kenya",
    ogDescription: "Bespoke architectural design for luxury homes — concept to approved drawings.",
    twitterCard: "summary_large_image",
    twitterTitle: "Mansion & Luxury Home Design | Joric Builders Kenya",
    twitterDescription: "Bespoke architectural design for luxury homes — concept to approved drawings.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Architectural Design",
      areaServed: "Kenya",
    }),
    description: `
<h2>Designing Homes That Stand Out</h2>
<p>A mansion is more than a large house — it is a statement of lifestyle, status, and personal taste. Our design team creates luxury homes that are architecturally striking yet practical to build and live in.</p>
<h2>Our Design Process</h2>
<ol>
<li><strong>Brief</strong> — we listen to your vision, lifestyle, and budget.</li>
<li><strong>Concept</strong> — initial layouts and exterior concepts.</li>
<li><strong>3D visualization</strong> — realistic renders so you can see the design before building.</li>
<li><strong>Construction drawings</strong> — detailed plans for approval and building.</li>
<li><strong>Approvals</strong> — we prepare and submit drawings to the relevant authorities.</li>
<li><strong>Site support</strong> — we remain available during construction for queries.</li>
</ol>
<h2>What Is Included</h2>
<ul>
<li>Architectural floor plans (all levels)</li>
<li>Elevations and sections</li>
<li>3D exterior and interior visualizations</li>
<li>Construction drawings for contractors</li>
<li>Approval submission support</li>
<li>Optional interior design coordination</li>
</ul>
<h2>Design Styles We Specialise In</h2>
<ul>
<li>Modern contemporary</li>
<li>Classic colonial</li>
<li>Mediterranean and coastal</li>
<li>Minimalist</li>
<li>Bespoke custom designs</li>
</ul>
<h2>Regulatory Compliance</h2>
<p>Our designs comply with Kenyan building regulations and the requirements of the <a href="https://www.bora.go.ke" rel="noopener">Board of Registration of Architects and Quantity Surveyors (BORA)</a>. We prepare drawings to the standard required for county approvals.</p>
`,
    gallery: [
      { mediaUrl: img("mansionnate-design", "mansionnate-design-1.webp"), mediaType: "image", caption: "Mansion exterior concept", altText: "Luxury mansion architectural render", sortOrder: 1 },
      { mediaUrl: img("mansionnate-design", "mansionnate-design-2.webp"), mediaType: "image", caption: "Interior design concept", altText: "Luxury interior design render", sortOrder: 2 },
      { mediaUrl: img("mansionnate-design", "mansionnate-design-3.webp"), mediaType: "image", caption: "Floor plan layout", altText: "Mansion floor plan", sortOrder: 3 },
      { mediaUrl: img("mansionnate-design", "mansionnate-design-4.webp"), mediaType: "image", caption: "Detail elevation", altText: "Architectural elevation detail", sortOrder: 4 },
      { mediaUrl: img("mansionnate-design", "mansionnate-design-5.webp"), mediaType: "image", caption: "Completed mansion project", altText: "Completed luxury mansion", sortOrder: 5 },
    ],
    faqs: [
      { question: "How much does mansion design cost?", answer: "Design fees depend on size, complexity, and deliverables. We quote per project after an initial brief.", sortOrder: 1 },
      { question: "Do you provide 3D renders?", answer: "Yes. We provide realistic 3D visualizations of exterior and interior spaces.", sortOrder: 2 },
      { question: "Can you handle building approvals?", answer: "We prepare drawings to approval standard and can submit to the relevant authorities.", sortOrder: 3 },
      { question: "What design styles do you work in?", answer: "Modern, classic, Mediterranean, minimalist — or fully custom designs.", sortOrder: 4 },
      { question: "Do you only design or also build?", answer: "We are primarily a design and construction company. We can design and then build your project.", sortOrder: 5 },
      { question: "How long does the design process take?", answer: "Typically 4–8 weeks from brief to approved drawings, depending on complexity.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "Board of Registration of Architects (BORA)", url: "https://www.bora.go.ke", description: "Regulates architects and building professionals in Kenya.", isExternal: true, sortOrder: 1 },
      { label: "International Union of Architects (UIA)", url: "https://www.uia-architectes.org", description: "Global body for architectural excellence.", isExternal: true, sortOrder: 2 },
      { label: "Royal Institute of British Architects (RIBA)", url: "https://www.architecture.com", description: "Standards and resources for architectural practice.", isExternal: true, sortOrder: 3 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Construction regulation and contractor registration.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Bespoke designs", description: "Custom architecture tailored to your vision.", sortOrder: 1 },
      { title: "3D visualization", description: "See your home before it is built.", sortOrder: 2 },
      { title: "Construction drawings", description: "Detailed plans ready for builders and approvals.", sortOrder: 3 },
      { title: "Approval support", description: "We prepare and submit to authorities.", sortOrder: 4 },
      { title: "BORA-compliant", description: "Designs by registered architectural professionals.", sortOrder: 5 },
      { title: "Build or just design", description: "Flexible engagement — design only or design and build.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 8. MODERN APARTMENT DESIGN
  // ─────────────────────────────────────────────
  {
    title: "Modern Apartment & Commercial Design",
    slug: "modern-apartment-design",
    categorySlug: "design-architecture",
    summary: "Contemporary architectural design for apartments, office blocks, retail spaces, and mixed-use developments.",
    excerpt: "Contemporary design for apartments, offices, and commercial developments.",
    pricingNote: "Design fees quoted per project based on scale, complexity, and deliverables.",
    startingPrice: 200000,
    currency: CURRENCY,
    heroTitle: "Modern Apartment & Commercial Design",
    heroSubtitle: "Contemporary spaces, intelligently planned",
    heroDescription: "We design modern apartments, office blocks, and commercial developments that maximise space, light, and function — built for Kenyan urban living.",
    heroMediaUrl: img("modern-apartment-design", "modern-apartment-design-1.webp"),
    heroMediaAlt: "Modern apartment building design render",
    heroCta: "Start your project",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "See our work",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Commission a commercial design",
    ctaUrl: "/contact",
    coverImage: img("modern-apartment-design", "modern-apartment-design-1.webp"),
    coverImageAlt: "Modern apartment design",
    sortOrder: 8,
    metaTitle: "Apartment & Commercial Design Kenya | Modern Architecture | Joric Builders",
    metaDescription: "Modern architectural design for apartments, offices, and commercial buildings in Kenya. Space-efficient, approval-ready drawings. Get a quote.",
    keywords: ["apartment design Kenya", "commercial building design", "office design Nairobi", "modern architecture Kenya", "mixed use development design", "building design services"],
    ogTitle: "Modern Apartment & Commercial Design | Joric Builders Kenya",
    ogDescription: "Contemporary design for apartments, offices, and commercial developments.",
    twitterCard: "summary_large_image",
    twitterTitle: "Modern Apartment & Commercial Design | Joric Builders Kenya",
    twitterDescription: "Contemporary design for apartments, offices, and commercial developments.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Architectural Design",
      areaServed: "Kenya",
    }),
    description: `
<h2>Designing for Urban Kenya</h2>
<p>Kenya's cities are growing fast. Apartments, office blocks, and mixed-use developments need smart design — spaces that are efficient to build, comfortable to live or work in, and attractive to buyers or tenants.</p>
<h2>What We Design</h2>
<ul>
<li><strong>Apartment buildings</strong> — 1–4 bedroom units optimised for space and natural light.</li>
<li><strong>Office blocks</strong> — efficient floor plates, good circulation, and natural ventilation.</li>
<li><strong>Retail and mixed-use</strong> — shops, restaurants, and residential above commercial.</li>
<li><strong>Hostels and student accommodation</strong> — high-density, low-cost designs.</li>
<li><strong>Warehouses and industrial</strong> — functional spaces designed for operations.</li>
</ul>
<h2>Our Approach</h2>
<ul>
<li><strong>Space efficiency</strong> — every square metre earns its place.</li>
<li><strong>Natural light and ventilation</strong> — designed for Kenya's climate.</li>
<li><strong>Buildability</strong> — designs that contractors can build efficiently.</li>
<li><strong>Cost awareness</strong> — we design within your budget without sacrificing quality.</li>
<li><strong>Approval-ready</strong> — drawings prepared to county approval standards.</li>
</ul>
<h2>Deliverables</h2>
<ul>
<li>Architectural floor plans for all units and common areas</li>
<li>Elevations and sections</li>
<li>3D exterior and interior visualizations</li>
<li>Construction drawings</li>
<li>Approval submission support</li>
<li>Coordination with engineers (structural, electrical, plumbing)</li>
</ul>
<p>All designs comply with <a href="https://www.bora.go.ke" rel="noopener">BORA</a> standards and Kenyan building regulations.</p>
`,
    gallery: [
      { mediaUrl: img("modern-apartment-design", "modern-apartment-design-1.webp"), mediaType: "image", caption: "Apartment building concept", altText: "Modern apartment building design", sortOrder: 1 },
      { mediaUrl: img("modern-apartment-design", "modern-apartment-design-2.webp"), mediaType: "image", caption: "Office floor layout", altText: "Modern office floor plan", sortOrder: 2 },
      { mediaUrl: img("modern-apartment-design", "modern-apartment-design-3.webp"), mediaType: "image", caption: "Mixed-use development", altText: "Mixed-use building design", sortOrder: 3 },
      { mediaUrl: img("modern-apartment-design", "modern-apartment-design-4.webp"), mediaType: "image", caption: "Interior unit design", altText: "Apartment interior design", sortOrder: 4 },
    ],
    faqs: [
      { question: "What types of buildings do you design?", answer: "Apartments, office blocks, retail spaces, mixed-use developments, hostels, and warehouses.", sortOrder: 1 },
      { question: "Do you design for approvals?", answer: "Yes. We prepare drawings to the standard required for county building approvals.", sortOrder: 2 },
      { question: "Can you work within a budget?", answer: "Yes. We design to your budget and advise on cost-effective alternatives.", sortOrder: 3 },
      { question: "Do you provide 3D renders?", answer: "Yes. We provide realistic 3D visualizations for client presentations.", sortOrder: 4 },
      { question: "Do you coordinate with engineers?", answer: "Yes. We coordinate with structural, electrical, and plumbing engineers for complete designs.", sortOrder: 5 },
      { question: "How long does design take?", answer: "Typically 6–12 weeks depending on project scale and complexity.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "Board of Registration of Architects (BORA)", url: "https://www.bora.go.ke", description: "Regulates architectural professionals in Kenya.", isExternal: true, sortOrder: 1 },
      { label: "International Union of Architects (UIA)", url: "https://www.uia-architectes.org", description: "Global architectural standards and resources.", isExternal: true, sortOrder: 2 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Construction regulation in Kenya.", isExternal: true, sortOrder: 3 },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Building material and design standards.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Space-efficient design", description: "Maximise usable area within your budget.", sortOrder: 1 },
      { title: "Climate-responsive", description: "Designed for Kenya's sun, rain, and ventilation needs.", sortOrder: 2 },
      { title: "Approval-ready drawings", description: "Prepared to county submission standards.", sortOrder: 3 },
      { title: "3D visualization", description: "See the building before construction starts.", sortOrder: 4 },
      { title: "Multi-disciplinary coordination", description: "We work with engineers for complete designs.", sortOrder: 5 },
      { title: "Buildable designs", description: "Practical designs that contractors can execute efficiently.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 9. PRESTRESSED BEAMS AND BLOCKS
  // ─────────────────────────────────────────────
  {
    title: "Prestressed Beams & Blocks",
    slug: "prestressed-beams-and-blocks",
    categorySlug: "precast-concrete-works",
    summary: "Precast prestressed concrete beams and hollow blocks for floors, roofs, and walls — strong, light, and fast to install.",
    excerpt: "Precast prestressed beams and blocks for faster, stronger construction.",
    pricingNote: "Quoted per piece based on size, strength, and quantity.",
    startingPrice: 450,
    currency: CURRENCY,
    heroTitle: "Prestressed Beams & Blocks",
    heroSubtitle: "Strong floors, fast builds",
    heroDescription: "Precast prestressed beams and hollow blocks reduce construction time and improve structural performance. Made to order for your project.",
    heroMediaUrl: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-1.webp"),
    heroMediaAlt: "Prestressed concrete beams and blocks",
    heroCta: "Request a quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "View projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Get beam and block pricing",
    ctaUrl: "/contact",
    coverImage: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-1.webp"),
    coverImageAlt: "Prestressed beams and blocks",
    sortOrder: 9,
    metaTitle: "Prestressed Beams & Blocks Kenya | Precast Concrete | Joric Builders",
    metaDescription: "Precast prestressed beams and hollow blocks for floors and walls in Kenya. Faster construction, stronger structures. Get a quote from Joric Builders.",
    keywords: ["prestressed beams Kenya", "hollow blocks Kenya", "precast concrete beams", "floor beams Kenya", "inverted T beams", "hollowcore slabs"],
    ogTitle: "Prestressed Beams & Blocks | Joric Builders Kenya",
    ogDescription: "Precast prestressed beams and blocks for faster, stronger construction.",
    twitterCard: "summary_large_image",
    twitterTitle: "Prestressed Beams & Blocks | Joric Builders Kenya",
    twitterDescription: "Precast prestressed beams and blocks for faster, stronger construction.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Prestressed Beams & Blocks",
      areaServed: "Kenya",
    }),
    description: `
<h2>What Are Prestressed Beams and Blocks?</h2>
<p>Prestressed concrete is concrete that has been pre-compressed before loading. This makes beams stronger, stiffer, and able to span longer distances with less material. Hollow blocks are lightweight masonry units with voids that reduce weight while maintaining strength.</p>
<p>Prestressed concrete follows <a href="https://www.pti.org" rel="noopener">PTI</a> (Post-Tensioning Institute) and <a href="https://www.pci.org" rel="noopener">PCI</a> practice.</p>
<h2>Products We Manufacture</h2>
<ul>
<li><strong>Inverted T beams</strong> — for floor systems, spanning between walls or columns.</li>
<li><strong>Hollowcore slabs</strong> — pre-cast floor units for quick installation.</li>
<li><strong>Rectangular beams</strong> — for lintels, ring beams, and floor support.</li>
<li><strong>Hollow blocks</strong> — for walls, available in standard and custom sizes.</li>
<li><strong>Lintels</strong> — precast concrete lintels for doors and windows.</li>
</ul>
<h2>Advantages Over Cast-in-Place</h2>
<ul>
<li><strong>Faster construction</strong> — precast units arrive ready to install.</li>
<li><strong>Higher strength</strong> — prestressing allows longer spans and thinner sections.</li>
<li><strong>Less material</strong> — hollow sections use less concrete and steel.</li>
<li><strong>Quality control</strong> — factory curing produces consistent strength.</li>
<li><strong>Less labour</strong> — no on-site formwork or curing delays.</li>
</ul>
<h2>Applications</h2>
<ul>
<li>Floor systems for residential and commercial buildings</li>
<li>Roof structures</li>
<li>Boundary walls and partitions</li>
<li>Retaining structures</li>
<li>Industrial buildings</li>
</ul>
`,
    gallery: [
      { mediaUrl: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-1.webp"), mediaType: "image", caption: "Prestressed beams in production", altText: "Prestressed concrete beams", sortOrder: 1 },
      { mediaUrl: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-1-a.webp"), mediaType: "image", caption: "Beam moulding detail", altText: "Prestressed beam in mould", sortOrder: 2 },
      { mediaUrl: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-1-c.webp"), mediaType: "image", caption: "Hollow block production", altText: "Hollow concrete blocks", sortOrder: 3 },
      { mediaUrl: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-1-d.webp"), mediaType: "image", caption: "Beam curing", altText: "Prestressed beams curing", sortOrder: 4 },
      { mediaUrl: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-1-e.webp"), mediaType: "image", caption: "Finished beams ready for delivery", altText: "Finished prestressed beams", sortOrder: 5 },
      { mediaUrl: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-2.webp"), mediaType: "image", caption: "Hollow blocks stacked", altText: "Stacked hollow concrete blocks", sortOrder: 6 },
      { mediaUrl: img("prestressed-beams-and-blocks", "PRESTRESSED-BEAMS-AND-BLOCKS-2-a.webp"), mediaType: "image", caption: "Block wall construction", altText: "Wall built with hollow blocks", sortOrder: 7 },
    ],
    faqs: [
      { question: "What is prestressed concrete?", answer: "Concrete that has been pre-compressed with steel tendons before loading, making it stronger and able to span longer distances.", sortOrder: 1 },
      { question: "What sizes are available?", answer: "Standard sizes for beams and blocks, plus custom sizes made to your drawings.", sortOrder: 2 },
      { question: "Are hollow blocks load-bearing?", answer: "Yes, when designed and installed correctly. We provide the strength class for your application.", sortOrder: 3 },
      { question: "How do beams get installed?", answer: "Beams are delivered ready to place on supports. We can advise on installation or provide installation services.", sortOrder: 4 },
      { question: "What is the minimum order?", answer: "There is no strict minimum. Bulk orders are priced lower per piece.", sortOrder: 5 },
      { question: "Do you deliver?", answer: "Yes, we deliver to sites across Kenya.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "Precast/Prestressed Concrete Institute (PCI)", url: "https://www.pci.org", description: "Standards for precast and prestressed concrete.", isExternal: true, sortOrder: 1 },
      { label: "Post-Tensioning Institute (PTI)", url: "https://www.pti.org", description: "Resources on prestressed concrete technology.", isExternal: true, sortOrder: 2 },
      { label: "American Concrete Institute (ACI)", url: "https://www.concrete.org", description: "Concrete design and construction standards.", isExternal: true, sortOrder: 3 },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for concrete blocks and beams.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Prestressed strength", description: "Higher strength-to-weight ratio than conventional concrete.", sortOrder: 1 },
      { title: "Longer spans", description: "Beams span further with less material.", sortOrder: 2 },
      { title: "Faster installation", description: "Precast units arrive ready to place.", sortOrder: 3 },
      { title: "Factory quality", description: "Controlled curing for consistent strength.", sortOrder: 4 },
      { title: "Multiple product types", description: "Beams, blocks, slabs, and lintels.", sortOrder: 5 },
      { title: "Custom sizes", description: "Made to your specifications.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 10. ROOFING
  // ─────────────────────────────────────────────
  {
    title: "Roofing Solutions",
    slug: "roofing",
    categorySlug: "roofing-building-envelope",
    summary: "Roof installation and repair — iron sheets, tiles, waterproofing, gutters, and insulation for homes and commercial buildings.",
    excerpt: "Complete roofing — installation, repair, waterproofing, and insulation.",
    pricingNote: "Quoted per square metre based on roofing material, pitch, and complexity.",
    startingPrice: 1200,
    currency: CURRENCY,
    heroTitle: "Roofing Solutions in Kenya",
    heroSubtitle: "Built to shed rain, not leaks",
    heroDescription: "We install and repair all types of roofing — iron sheets, tiles, waterproofing, gutters, and insulation. Workmanship backed by quality materials.",
    heroMediaUrl: img("roofing", "roofing-1.webp"),
    heroMediaAlt: "Roof installation in progress",
    heroCta: "Get a roofing quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "View projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Request a roofing quotation",
    ctaUrl: "/contact",
    coverImage: img("roofing", "roofing-1.webp"),
    coverImageAlt: "Roofing work",
    sortOrder: 10,
    isFeatured: true,
    metaTitle: "Roofing Services Kenya | Installation & Repair | Joric Builders",
    metaDescription: "Professional roofing in Kenya. Iron sheets, tiles, waterproofing, gutters, and insulation. Installation and repair. Get a quote from Joric Builders.",
    keywords: ["roofing Kenya", "roof repair Nairobi", "iron sheet roofing", "roof waterproofing", "roof tiles Kenya", "gutter installation", "roof insulation"],
    ogTitle: "Roofing Solutions | Joric Builders Kenya",
    ogDescription: "Installation and repair for all roofing types — iron sheets, tiles, waterproofing, and insulation.",
    twitterCard: "summary_large_image",
    twitterTitle: "Roofing Solutions | Joric Builders Kenya",
    twitterDescription: "Installation and repair for all roofing types — iron sheets, tiles, waterproofing, and insulation.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Roofing",
      areaServed: "Kenya",
    }),
    description: `
<h2>Roofing That Lasts</h2>
<p>A good roof protects your building from rain, sun, and wind for decades. We install and repair all types of roofing with proper underlayment, flashing, and ventilation — the details that prevent leaks.</p>
<h2>Roofing Services</h2>
<ul>
<li><strong>Iron sheet roofing</strong> — aluminium, galvalume, and stone-coated steel sheets.</li>
<li><strong>Roof tiles</strong> — concrete and clay tiles for residential and commercial buildings.</li>
<li><strong>Waterproofing</strong> — membrane and coating systems for flat and low-pitch roofs.</li>
<li><strong>Gutters and downpipes</strong> — PVC, aluminium, and steel drainage systems.</li>
<li><strong>Insulation</strong> — thermal and acoustic insulation for ceilings and roofs.</li>
<li><strong>Repairs</strong> — leak repairs, sheet replacement, and structural fixes.</li>
</ul>
<h2>Why Roofs Leak (And How We Prevent It)</h2>
<p>Most roof leaks come from poor installation — inadequate overlap, missing flashing, or blocked gutters. We follow correct fixing patterns, use quality underlayment, and ensure proper drainage. Our work complies with <a href="https://www.kebs.org" rel="noopener">KEBS</a> requirements for roofing materials.</p>
<h2>Roofing Materials We Use</h2>
<ul>
<li>Aluminium and galvalume sheets — corrosion resistant, lightweight.</li>
<li>Stone-coated steel tiles — durable, attractive, low maintenance.</li>
<li>Concrete and clay tiles — traditional, long-lasting.</li>
<li>Waterproofing membranes — for flat roofs and balconies.</li>
</ul>
<h2>Commercial Roofing</h2>
<p>We also handle large commercial roofs — warehouses, schools, and industrial buildings — with proper safety systems and durable materials.</p>
`,
    gallery: [
      { mediaUrl: img("roofing", "roofing-1.webp"), mediaType: "image", caption: "Roof sheet installation", altText: "Roofing sheets being installed", sortOrder: 1 },
      { mediaUrl: img("roofing", "roofing-2.webp"), mediaType: "image", caption: "Roof structure detail", altText: "Roof structure and trusses", sortOrder: 2 },
      { mediaUrl: img("roofing", "roofing-3.webp"), mediaType: "image", caption: "Waterproofing membrane", altText: "Roof waterproofing membrane application", sortOrder: 3 },
      { mediaUrl: img("roofing", "roofing-4.webp"), mediaType: "image", caption: "Gutter and downpipe installation", altText: "Gutter and downpipe installation", sortOrder: 4 },
      { mediaUrl: img("roofing", "roofing-5.webp"), mediaType: "image", caption: "Completed roof", altText: "Completed roof installation", sortOrder: 5 },
      { mediaUrl: img("roofing", "roofing-6.webp"), mediaType: "image", caption: "Tile roofing project", altText: "Roof tile installation", sortOrder: 6 },
    ],
    faqs: [
      { question: "How much does roofing cost?", answer: "Roofing is priced per square metre based on material, pitch, and complexity. Get a quote for your specific roof.", sortOrder: 1 },
      { question: "How long does a roof last?", answer: "Quality iron sheet roofing lasts 20–30 years. Tiles can last 50+ years with proper maintenance.", sortOrder: 2 },
      { question: "Do you repair leaks?", answer: "Yes. We diagnose and repair leaks, replace damaged sheets, and fix flashing issues.", sortOrder: 3 },
      { question: "What roofing material is best?", answer: "It depends on your budget and climate. We advise on the best option for your building.", sortOrder: 4 },
      { question: "Do you install gutters?", answer: "Yes. We install PVC, aluminium, and steel gutters and downpipes.", sortOrder: 5 },
      { question: "Do you do flat roof waterproofing?", answer: "Yes. We apply waterproofing membranes and coatings for flat and low-pitch roofs.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "National Roofing Contractors Association (NRCA)", url: "https://www.nrca.net", description: "Standards and best practices for roofing.", isExternal: true, sortOrder: 1 },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for roofing materials.", isExternal: true, sortOrder: 2 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Registered contractors for roofing work.", isExternal: true, sortOrder: 3 },
      { label: "ASTM International", url: "https://www.astm.org", description: "Standards for roofing materials and systems.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "All roofing types", description: "Iron sheets, tiles, waterproofing, and more.", sortOrder: 1 },
      { title: "Installation and repair", description: "New roofs or fixing existing leaks.", sortOrder: 2 },
      { title: "Quality materials", description: "KEBS-compliant roofing products.", sortOrder: 3 },
      { title: "Proper ventilation", description: "Designed to prevent condensation and heat buildup.", sortOrder: 4 },
      { title: "Gutter systems", description: "Complete drainage solutions.", sortOrder: 5 },
      { title: "Commercial experience", description: "Warehouses, schools, and industrial roofs.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 11. SWIMMING POOLS
  // ─────────────────────────────────────────────
  {
    title: "Swimming Pool Construction",
    slug: "swimming-pools",
    categorySlug: "specialty-structures",
    summary: "In-ground and above-ground swimming pools — design, excavation, plumbing, and finishing for homes and resorts.",
    excerpt: "Custom swimming pool construction — design, build, and finish.",
    pricingNote: "Quoted per project based on size, finish, and equipment. Free site assessment available.",
    startingPrice: 450000,
    currency: CURRENCY,
    heroTitle: "Swimming Pool Construction",
    heroSubtitle: "Your own private oasis",
    heroDescription: "We design and build in-ground and above-ground swimming pools — from compact plunge pools to large resort pools. Quality construction that lasts.",
    heroMediaUrl: img("swimming-pools", "swimming-pools-1.webp"),
    heroMediaAlt: "Swimming pool under construction",
    heroCta: "Get a pool quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "View projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Request a pool quotation",
    ctaUrl: "/contact",
    coverImage: img("swimming-pools", "swimming-pools-1.webp"),
    coverImageAlt: "Swimming pool construction",
    sortOrder: 11,
    metaTitle: "Swimming Pool Construction Kenya | In-Ground & Above-Ground | Joric Builders",
    metaDescription: "Custom swimming pool construction in Kenya. In-ground and above-ground pools designed and built to last. Get a free quote from Joric Builders.",
    keywords: ["swimming pool Kenya", "pool construction Nairobi", "in ground pool Kenya", "above ground pool", "pool builder Kenya", "resort pool construction"],
    ogTitle: "Swimming Pool Construction | Joric Builders Kenya",
    ogDescription: "Custom swimming pools — design, build, and finish for homes and resorts.",
    twitterCard: "summary_large_image",
    twitterTitle: "Swimming Pool Construction | Joric Builders Kenya",
    twitterDescription: "Custom swimming pools — design, build, and finish for homes and resorts.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Swimming Pool Construction",
      areaServed: "Kenya",
    }),
    description: `
<h2>Pool Construction Done Right</h2>
<p>A swimming pool is a major investment. We build pools that are structurally sound, properly waterproofed, and finished to a standard that lasts — whether it is a compact plunge pool for a home or a large resort pool.</p>
<h2>Types of Pools We Build</h2>
<ul>
<li><strong>In-ground concrete pools</strong> — shotcrete or cast-in-place for permanent installations.</li>
<li><strong>Above-ground pools</strong> — steel or aluminium frame pools for quicker installation.</li>
<li><strong>Plunge pools</strong> — compact pools for small spaces.</li>
<li><strong>Infinity and vanishing edge pools</strong> — for luxury homes and resorts.</li>
<li><strong>Lap pools</strong> — long, narrow pools for exercise.</li>
</ul>
<h2>Our Construction Process</h2>
<ol>
<li><strong>Design</strong> — we help you choose size, shape, and finish.</li>
<li><strong>Excavation</strong> — careful digging to exact dimensions.</li>
<li><strong>Structure</strong> — reinforced steel cage and concrete shell.</li>
<li><strong>Waterproofing</strong> — proper membrane or plaster system.</li>
<li><strong>Finishing</strong> — tiles, pebble, or plaster interior finish.</li>
<li><strong>Equipment</strong> — pumps, filters, and heating systems.</li>
<li><strong>Commissioning</strong> — filling, testing, and handover.</li>
</ol>
<h2>Finishes and Features</h2>
<ul>
<li>Glass mosaic tiles</li>
<li>Pebble and aggregate finishes</li>
<li>Plaster and paint</li>
<li>LED lighting</li>
<li>Heating systems</li>
<li>Automated cleaning systems</li>
</ul>
<p>Pool construction follows <a href="https://www.phtia.org" rel="noopener">PHTA</a> (Pool & Hot Tub Alliance) best practices and <a href="https://www.kebs.org" rel="noopener">KEBS</a> requirements for materials.</p>
`,
    gallery: [
      { mediaUrl: img("swimming-pools", "swimming-pools-1.webp"), mediaType: "image", caption: "Pool excavation and shell", altText: "Swimming pool shell under construction", sortOrder: 1 },
      { mediaUrl: img("swimming-pools", "swimming-pools-2.webp"), mediaType: "image", caption: "Pool tiling", altText: "Swimming pool tile installation", sortOrder: 2 },
      { mediaUrl: img("swimming-pools", "swimming-pools-3.webp"), mediaType: "image", caption: "Finished pool interior", altText: "Finished swimming pool interior", sortOrder: 3 },
      { mediaUrl: img("swimming-pools", "swimming-pools-4.webp"), mediaType: "image", caption: "Pool equipment installation", altText: "Pool pump and filter installation", sortOrder: 4 },
    ],
    faqs: [
      { question: "How much does a swimming pool cost?", answer: "Pools start around KES 450,000 depending on size, finish, and equipment. Get a quote for your specific project.", sortOrder: 1 },
      { question: "How long does construction take?", answer: "A typical in-ground pool takes 4–8 weeks from excavation to handover.", sortOrder: 2 },
      { question: "Do you build above-ground pools?", answer: "Yes. We build both in-ground and above-ground pools.", sortOrder: 3 },
      { question: "Can you add lighting and heating?", answer: "Yes. We install LED lighting, heating systems, and automated cleaning.", sortOrder: 4 },
      { question: "Do you handle permits?", answer: "We can advise on required permits and help with the approval process.", sortOrder: 5 },
      { question: "What finishes are available?", answer: "Glass mosaic tiles, pebble, plaster, and paint finishes.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "Pool & Hot Tub Alliance (PHTA)", url: "https://www.phtia.org", description: "Best practices for pool construction and maintenance.", isExternal: true, sortOrder: 1 },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for pool materials and equipment.", isExternal: true, sortOrder: 2 },
      { label: "Water Services Regulatory Board (WASREB)", url: "https://www.wasreb.go.ke", description: "Water and sanitation regulations in Kenya.", isExternal: true, sortOrder: 3 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Registered contractors for pool construction.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Custom design", description: "Pools designed to your space and budget.", sortOrder: 1 },
      { title: "In-ground and above-ground", description: "Both types available.", sortOrder: 2 },
      { title: "Quality construction", description: "Reinforced shell, proper waterproofing.", sortOrder: 3 },
      { title: "Multiple finishes", description: "Tiles, pebble, plaster, and paint.", sortOrder: 4 },
      { title: "Equipment installation", description: "Pumps, filters, heating, and lighting.", sortOrder: 5 },
      { title: "Permit guidance", description: "We help with the approval process.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 12. T-BEAMS & CONSTRUCTION MATERIALS
  // ─────────────────────────────────────────────
  {
    title: "T-Beams & Construction Materials",
    slug: "t-beams-and-materials",
    categorySlug: "precast-concrete-works",
    summary: "Precast T-beams for floor systems plus a full range of construction materials supplied to your site.",
    excerpt: "Precast T-beams and construction materials for faster, stronger builds.",
    pricingNote: "Beams priced per piece by size and quantity. Materials quoted per bill of quantities.",
    startingPrice: 500,
    currency: CURRENCY,
    heroTitle: "T-Beams & Construction Materials",
    heroSubtitle: "Precast strength, supplied materials",
    heroDescription: "Precast T-beams for efficient floor systems, plus the construction materials you need — cement, steel, blocks, and finishing products.",
    heroMediaUrl: img("t-beams", "T-beams-and-construction-materials-1.webp"),
    heroMediaAlt: "Precast T-beams and construction materials",
    heroCta: "Get a quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "See projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Request T-beam and materials pricing",
    ctaUrl: "/contact",
    coverImage: img("t-beams", "T-beams-and-construction-materials-1.webp"),
    coverImageAlt: "T-beams and construction materials",
    sortOrder: 12,
    metaTitle: "T-Beams & Construction Materials Kenya | Joric Builders",
    metaDescription: "Precast T-beams for floor systems and construction materials supply in Kenya. Get a quote from Joric Builders.",
    keywords: ["T beams Kenya", "precast T beams", "construction materials Kenya", "floor beams", "concrete beams supplier", "building materials"],
    ogTitle: "T-Beams & Construction Materials | Joric Builders Kenya",
    ogDescription: "Precast T-beams for floor systems plus full construction materials supply.",
    twitterCard: "summary_large_image",
    twitterTitle: "T-Beams & Construction Materials | Joric Builders Kenya",
    twitterDescription: "Precast T-beams for floor systems plus full construction materials supply.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Precast T-Beams & Materials Supply",
      areaServed: "Kenya",
    }),
    description: `
<h2>T-Beams for Efficient Floors</h2>
<p>T-beams are precast concrete beams with a flange (top) and web (bottom) that work together as a structural unit. They are the backbone of efficient floor systems — spanning between columns or walls while supporting floor slabs.</p>
<p>Our T-beams are prestressed for higher strength and longer spans. They follow <a href="https://www.pci.org" rel="noopener">PCI</a> practice for precast concrete.</p>
<h2>Why Use Precast T-Beams?</h2>
<ul>
<li><strong>Longer spans</strong> — prestressing allows beams to span further than cast-in-place.</li>
<li><strong>Less material</strong> — hollow sections use less concrete and steel.</li>
<li><strong>Faster construction</strong> — precast units arrive ready to install.</li>
<li><strong>Quality control</strong> — factory curing produces consistent strength.</li>
<li><strong>Less formwork</strong> — no on-site moulding or curing delays.</li>
</ul>
<h2>Construction Materials We Supply</h2>
<p>Alongside our precast products, we supply the materials your project needs:</p>
<ul>
<li>Cement and ready-mix concrete</li>
<li>Steel reinforcement</li>
<li>Concrete blocks and bricks</li>
<li>Roofing sheets and tiles</li>
<li>Timber and formwork</li>
<li>Finishing materials</li>
</ul>
<p>All materials are <a href="https://www.kebs.org" rel="noopener">KEBS</a>-certified and delivered to your site.</p>
<h2>Applications</h2>
<ul>
<li>Floor systems for residential and commercial buildings</li>
<li>Roof structures</li>
<li>Industrial buildings</li>
<li>Warehouses and workshops</li>
</ul>
`,
    gallery: [
      { mediaUrl: img("t-beams", "T-beams-and-construction-materials-1.webp"), mediaType: "image", caption: "Precast T-beams ready for delivery", altText: "Precast T-beams", sortOrder: 1 },
      { mediaUrl: img("t-beams", "T-beams-and-construction-materials-2.webp"), mediaType: "image", caption: "T-beam moulding", altText: "T-beam in production mould", sortOrder: 2 },
      { mediaUrl: img("t-beams", "T-beams-and-construction-materials-3.webp"), mediaType: "image", caption: "Construction materials stock", altText: "Construction materials in yard", sortOrder: 3 },
      { mediaUrl: img("t-beams", "T-beams-and-construction-materials-4.webp"), mediaType: "image", caption: "Materials delivery", altText: "Building materials delivered to site", sortOrder: 4 },
    ],
    faqs: [
      { question: "What are T-beams used for?", answer: "T-beams are used in floor and roof systems, spanning between columns or walls to support slabs.", sortOrder: 1 },
      { question: "Are your T-beams prestressed?", answer: "Yes. Our T-beams are prestressed for higher strength and longer spans.", sortOrder: 2 },
      { question: "What sizes are available?", answer: "Standard sizes plus custom sizes made to your structural drawings.", sortOrder: 3 },
      { question: "Do you supply construction materials too?", answer: "Yes. We supply cement, steel, blocks, roofing, timber, and finishing materials.", sortOrder: 4 },
      { question: "How do I get a quote?", answer: "Send us your beam schedule or bill of quantities for a quotation.", sortOrder: 5 },
      { question: "Do you deliver?", answer: "Yes, we deliver to sites across Kenya.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "Precast/Prestressed Concrete Institute (PCI)", url: "https://www.pci.org", description: "Standards for precast concrete products.", isExternal: true, sortOrder: 1 },
      { label: "American Concrete Institute (ACI)", url: "https://www.concrete.org", description: "Concrete design and construction standards.", isExternal: true, sortOrder: 2 },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for concrete products and materials.", isExternal: true, sortOrder: 3 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Contractor registration and regulation.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Prestressed T-beams", description: "Strong, light, and able to span long distances.", sortOrder: 1 },
      { title: "Custom sizes", description: "Made to your structural drawings.", sortOrder: 2 },
      { title: "Materials supply", description: "Full range of construction materials.", sortOrder: 3 },
      { title: "KEBS-certified", description: "Materials meet Kenyan standards.", sortOrder: 4 },
      { title: "Bulk pricing", description: "Volume discounts for large orders.", sortOrder: 5 },
      { title: "Nationwide delivery", description: "Delivery to sites across Kenya.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 13. TERRAZZO FLOORS
  // ─────────────────────────────────────────────
  {
    title: "Terrazzo Flooring",
    slug: "terrazzo-floors",
    categorySlug: "building-finishing",
    summary: "Seamless terrazzo flooring — cement or epoxy-based with marble, granite, or glass aggregate for homes and commercial spaces.",
    excerpt: "Seamless, durable terrazzo floors — beautiful and built to last.",
    pricingNote: "Quoted per square metre based on aggregate type, base (cement/epoxy), and complexity.",
    startingPrice: 2500,
    currency: CURRENCY,
    heroTitle: "Terrazzo Flooring",
    heroSubtitle: "Seamless beauty, built to last",
    heroDescription: "Terrazzo floors combine stone aggregate with cement or epoxy for a seamless, durable surface that lasts for decades — perfect for homes, hotels, and commercial spaces.",
    heroMediaUrl: img("terrazzo-floors", "terrazzo-floors-1.webp"),
    heroMediaAlt: "Terrazzo floor installation",
    heroCta: "Get a quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "View projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Request a terrazzo quote",
    ctaUrl: "/contact",
    coverImage: img("terrazzo-floors", "terrazzo-floors-1.webp"),
    coverImageAlt: "Terrazzo flooring",
    sortOrder: 13,
    metaTitle: "Terrazzo Flooring Kenya | Cement & Epoxy Terrazzo | Joric Builders",
    metaDescription: "Professional terrazzo flooring in Kenya. Cement and epoxy terrazzo with marble, granite, and glass aggregate. Get a quote from Joric Builders.",
    keywords: ["terrazzo floors Kenya", "terrazzo flooring Nairobi", "epoxy terrazzo", "cement terrazzo", "polished concrete floors", "decorative flooring Kenya"],
    ogTitle: "Terrazzo Flooring | Joric Builders Kenya",
    ogDescription: "Seamless, durable terrazzo floors for homes and commercial spaces.",
    twitterCard: "summary_large_image",
    twitterTitle: "Terrazzo Flooring | Joric Builders Kenya",
    twitterDescription: "Seamless, durable terrazzo floors for homes and commercial spaces.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Terrazzo Flooring",
      areaServed: "Kenya",
    }),
    description: `
<h2>What Is Terrazzo?</h2>
<p>Terrazzo is a composite material made by embedding stone aggregate (marble, granite, quartz, or glass) in a cement or epoxy binder, then polishing to a smooth, seamless finish. It is one of the most durable flooring options available — used in buildings for over a century.</p>
<p>Terrazzo is recognised under <a href="https://www.terrazzo.org" rel="noopener">NTMA</a> (National Terrazzo & Mosaic Association) standards.</p>
<h2>Cement Terrazzo vs Epoxy Terrazzo</h2>
<table>
<tr><th></th><th>Cement Terrazzo</th><th>Epoxy Terrazzo</th></tr>
<tr><td>Base</td><td>Cement binder</td><td>Epoxy resin binder</td></tr>
<tr><td>Thickness</td><td>Typically 40–50mm</td><td>Typically 6–12mm</td></tr>
<tr><td>Best for</td><td>New construction, structural slabs</td><td>Renovations, thinner floors</td></tr>
<tr><td>Durability</td><td>Excellent, lasts decades</td><td>Excellent, stain resistant</td></tr>
<tr><td>Cost</td><td>Lower material cost</td><td>Higher material cost</td></tr>
</table>
<h2>Where Terrazzo Works</h2>
<ul>
<li>Hotel lobbies and corridors</li>
<li>Hospital and clinic floors</li>
<li>School and university buildings</li>
<li>Office buildings</li>
<li>Luxury homes</li>
<li>Museums and galleries</li>
</ul>
<h2>Our Process</h2>
<ol>
<li><strong>Design</strong> — we help you choose aggregate, colour, and pattern.</li>
<li><strong>Preparation</strong> — substrate preparation and moisture testing.</li>
<li><strong>Pouring</strong> — aggregate mixed with binder and poured to thickness.</li>
<li><strong>Curing</strong> — controlled curing for strength.</li>
<li><strong>Polishing</strong> — grinding and polishing to a smooth, reflective finish.</li>
<li><strong>Sealing</strong> — protective sealant for stain resistance.</li>
</ol>
<h2>Benefits</h2>
<ul>
<li>Seamless surface — no grout lines to clean.</li>
<li>Extremely durable — lasts 50+ years.</li>
<li>Stain and scratch resistant.</li>
<li>Low maintenance — just sweep and mop.</li>
<li>Customisable — endless colour and aggregate options.</li>
<li>Hygienic — non-porous when sealed.</li>
</ul>
`,
    gallery: [
      { mediaUrl: img("terrazzo-floors", "terrazzo-floors-1.webp"), mediaType: "image", caption: "Terrazzo floor being poured", altText: "Terrazzo floor installation", sortOrder: 1 },
      { mediaUrl: img("terrazzo-floors", "terrazzo-floors-2.webp"), mediaType: "image", caption: "Finished polished terrazzo", altText: "Polished terrazzo floor", sortOrder: 2 },
    ],
    faqs: [
      { question: "How long does terrazzo last?", answer: "A properly installed terrazzo floor lasts 50+ years with normal use.", sortOrder: 1 },
      { question: "What is the difference between cement and epoxy terrazzo?", answer: "Cement terrazzo is thicker and traditional; epoxy terrazzo is thinner and more stain resistant. We recommend based on your project.", sortOrder: 2 },
      { question: "Can terrazzo be used in homes?", answer: "Yes. Terrazzo works in homes, especially living areas, kitchens, and bathrooms.", sortOrder: 3 },
      { question: "How is terrazzo maintained?", answer: "Sweep and mop regularly. Re-seal every few years depending on traffic.", sortOrder: 4 },
      { question: "Can I customise the colours?", answer: "Yes. Terrazzo is fully customisable with different aggregates and colours.", sortOrder: 5 },
      { question: "How much does it cost?", answer: "Terrazzo is priced per square metre based on aggregate type, base, and complexity. Get a quote for your project.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "National Terrazzo & Mosaic Association (NTMA)", url: "https://www.terrazzo.org", description: "Standards and resources for terrazzo flooring.", isExternal: true, sortOrder: 1 },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for flooring materials.", isExternal: true, sortOrder: 2 },
      { label: "American Concrete Institute (ACI)", url: "https://www.concrete.org", description: "Concrete and terrazzo technical resources.", isExternal: true, sortOrder: 3 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Registered contractors for flooring work.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Cement and epoxy options", description: "Choose the base that fits your project.", sortOrder: 1 },
      { title: "Custom aggregates", description: "Marble, granite, quartz, or glass.", sortOrder: 2 },
      { title: "Seamless finish", description: "No grout lines — smooth, continuous surface.", sortOrder: 3 },
      { title: "50+ year lifespan", description: "One of the most durable flooring options.", sortOrder: 4 },
      { title: "Stain resistant", description: "Sealed surface resists stains and scratches.", sortOrder: 5 },
      { title: "Low maintenance", description: "Just sweep and mop — no special care needed.", sortOrder: 6 },
    ],
  },

  // ─────────────────────────────────────────────
  // 14. WALL PANELS
  // ─────────────────────────────────────────────
  {
    title: "Wall Panels & Cladding",
    slug: "wall-panels",
    categorySlug: "building-finishing",
    summary: "Wall panels and cladding systems — aluminium composite, PVC, fibre cement, and decorative panels for interiors and exteriors.",
    excerpt: "Wall panels and cladding for modern interiors and protected exteriors.",
    pricingNote: "Quoted per square metre based on panel type, finish, and installation complexity.",
    startingPrice: 1800,
    currency: CURRENCY,
    heroTitle: "Wall Panels & Cladding",
    heroSubtitle: "Modern finishes, protected surfaces",
    heroDescription: "We supply and install wall panels and cladding systems — aluminium composite, PVC, fibre cement, and decorative panels for interiors and exteriors.",
    heroMediaUrl: img("wall-panels", "wall-panels-1.webp"),
    heroMediaAlt: "Wall panel installation",
    heroCta: "Get a quote",
    heroCtaUrl: "/contact",
    heroCtaSecondary: "View projects",
    heroCtaSecondaryUrl: "/projects",
    ctaText: "Request a wall panel quote",
    ctaUrl: "/contact",
    coverImage: img("wall-panels", "wall-panels-1.webp"),
    coverImageAlt: "Wall panels",
    sortOrder: 14,
    metaTitle: "Wall Panels Kenya | Cladding & Decorative Panels | Joric Builders",
    metaDescription: "Wall panels and cladding in Kenya. Aluminium composite, PVC, fibre cement, and decorative panels for interiors and exteriors. Get a quote.",
    keywords: ["wall panels Kenya", "cladding Nairobi", "aluminium composite panels", "PVC wall panels", "fibre cement boards", "decorative wall panels", "ACP panels"],
    ogTitle: "Wall Panels & Cladding | Joric Builders Kenya",
    ogDescription: "Wall panels and cladding systems for interiors and exteriors.",
    twitterCard: "summary_large_image",
    twitterTitle: "Wall Panels & Cladding | Joric Builders Kenya",
    twitterDescription: "Wall panels and cladding systems for interiors and exteriors.",
    structuredDataJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      serviceType: "Wall Panels & Cladding",
      areaServed: "Kenya",
    }),
    description: `
<h2>Wall Panels for Modern Buildings</h2>
<p>Wall panels and cladding systems give buildings a modern look while protecting them from weather. We supply and install multiple panel types for interiors and exteriors.</p>
<h2>Panel Types We Install</h2>
<ul>
<li><strong>Aluminium Composite Panels (ACP)</strong> — lightweight, weatherproof, wide colour range.</li>
<li><strong>PVC wall panels</strong> — moisture resistant, ideal for bathrooms and wet areas.</li>
<li><strong>Fibre cement boards</strong> — durable, fire resistant, for exterior cladding.</li>
<li><strong>Decorative panels</strong> — wood-look, stone-look, and 3D textured panels.</li>
<li><strong>Metal cladding</strong> — aluminium and steel profiles for modern facades.</li>
</ul>
<h2>Interior Applications</h2>
<ul>
<li>Feature walls and accent panels</li>
<li>Bathroom and kitchen cladding</li>
<li>Ceiling panels</li>
<li>Office partitions</li>
</ul>
<h2>Exterior Applications</h2>
<ul>
<li>Building facades</li>
<li>Canopies and awnings</li>
<li>Boundary walls</li>
<li>Commercial signage backgrounds</li>
</ul>
<h2>Benefits</h2>
<ul>
<li>Weather protection — rain, sun, and wind resistant.</li>
<li>Low maintenance — most panels just need occasional washing.</li>
<li>Fast installation — lighter than traditional materials.</li>
<li>Design flexibility — hundreds of colours and finishes.</li>
<li>Fire rated options — for commercial buildings.</li>
</ul>
<p>We install panels to <a href="https://www.kebs.org" rel="noopener">KEBS</a> requirements and manufacturer specifications.</p>
`,
    gallery: [
      { mediaUrl: img("wall-panels", "wall-panels-1.webp"), mediaType: "image", caption: "Wall panel installation", altText: "Wall panels being installed", sortOrder: 1 },
      { mediaUrl: img("wall-panels", "wall-panels-2.webp"), mediaType: "image", caption: "ACP panel facade", altText: "Aluminium composite panel facade", sortOrder: 2 },
      { mediaUrl: img("wall-panels", "wall-panels-3.webp"), mediaType: "image", caption: "Interior wall panels", altText: "Interior decorative wall panels", sortOrder: 3 },
      { mediaUrl: img("wall-panels", "wall-panels-4.webp"), mediaType: "image", caption: "PVC bathroom cladding", altText: "PVC wall cladding in bathroom", sortOrder: 4 },
      { mediaUrl: img("wall-panels", "wall-panels-5.webp"), mediaType: "image", caption: "Completed cladding project", altText: "Completed wall cladding project", sortOrder: 5 },
    ],
    faqs: [
      { question: "What types of wall panels do you install?", answer: "Aluminium composite, PVC, fibre cement, decorative, and metal cladding panels.", sortOrder: 1 },
      { question: "Are wall panels waterproof?", answer: "Yes. Most exterior panels are weatherproof. PVC panels are ideal for wet areas.", sortOrder: 2 },
      { question: "Can panels be used indoors and outdoors?", answer: "Yes. We install panels for both interior and exterior applications.", sortOrder: 3 },
      { question: "How long do wall panels last?", answer: "Quality panels last 15–30 years depending on type and exposure.", sortOrder: 4 },
      { question: "Do you supply or just install?", answer: "Both. We supply panels and provide installation services.", sortOrder: 5 },
      { question: "How much does it cost?", answer: "Priced per square metre based on panel type, finish, and installation complexity. Get a quote for your project.", sortOrder: 6 },
    ],
    usefulLinks: [
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org", description: "Standards for construction materials and panels.", isExternal: true, sortOrder: 1 },
      { label: "Aluminium Association", url: "https://www.aluminium.org", description: "Resources on aluminium composite panels.", isExternal: true, sortOrder: 2 },
      { label: "National Construction Authority (NCA)", url: "https://www.nca.go.ke", description: "Registered contractors for cladding work.", isExternal: true, sortOrder: 3 },
      { label: "ASTM International", url: "https://www.astm.org", description: "Standards for building materials and finishes.", isExternal: true, sortOrder: 4 },
    ],
    features: [
      { title: "Multiple panel types", description: "ACP, PVC, fibre cement, decorative, and metal.", sortOrder: 1 },
      { title: "Interior and exterior", description: "For facades, feature walls, and wet areas.", sortOrder: 2 },
      { title: "Weatherproof", description: "Rain, sun, and wind resistant.", sortOrder: 3 },
      { title: "Low maintenance", description: "Most panels need only occasional cleaning.", sortOrder: 4 },
      { title: "Fast installation", description: "Lighter and quicker than traditional materials.", sortOrder: 5 },
      { title: "Design flexibility", description: "Hundreds of colours and finishes available.", sortOrder: 6 },
    ],
  },
];
