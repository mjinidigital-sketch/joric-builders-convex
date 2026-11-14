// convex/seedArticlesData.ts
// Seed data for Joric Builders articles (blog), categories and comments.

const SITE_URL = "https://joricbuilders.co.ke";
const SITE_NAME = "Joric Builders";

export const SEED_ARTICLE_CATEGORIES = [
  {
    name: "Construction Tips",
    slug: "construction-tips",
    description: "Practical advice for planning, building and maintaining Kenyan homes and commercial properties.",
    sortOrder: 1,
  },
  {
    name: "Materials & Technology",
    slug: "materials-technology",
    description: "Deep dives into construction materials, methods and the technology behind durable buildings.",
    sortOrder: 2,
  },
  {
    name: "Design & Architecture",
    slug: "design-architecture",
    description: "Architectural concepts, space planning and design thinking for Kenyan buildings.",
    sortOrder: 3,
  },
  {
    name: "Project Stories",
    slug: "project-stories",
    description: "Case studies and behind-the-scenes looks at real Joric Builders projects.",
    sortOrder: 4,
  },
  {
    name: "Regulations & Standards",
    slug: "regulations-standards",
    description: "Building codes, certifications and compliance explained in plain language.",
    sortOrder: 5,
  },
  {
    name: "Industry News",
    slug: "industry-news",
    description: "Market trends, policy updates and news shaping Kenya's construction sector.",
    sortOrder: 6,
  },
];

type SeedGalleryImage = {
  mediaUrl: string;
  mediaType: "image";
  caption?: string;
  altText?: string;
  sortOrder?: number;
};

const img = (
  dir: string,
  file: string,
  caption: string,
  alt: string,
  order: number
): SeedGalleryImage => ({
  mediaUrl: `/images/services/${dir}/${file}`,
  mediaType: "image",
  caption,
  altText: alt,
  sortOrder: order,
});

function seoFor(title: string, slug: string, keywords: string[], summary: string) {
  const metaTitle = `${title} | ${SITE_NAME} Insights`.slice(0, 70);
  return {
    keywords,
    metaTitle,
    metaDescription: summary.slice(0, 160),
    ogTitle: metaTitle,
    ogDescription: summary.slice(0, 200),
    twitterCard: "summary_large_image" as const,
    twitterTitle: metaTitle,
    twitterDescription: summary.slice(0, 200),
    canonicalUrl: `${SITE_URL}/articles/${slug}`,
  };
}

export type SeedArticle = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  excerpt: string;
  readingTime: number;
  categorySlug: string;
  serviceSlug?: string;
  isFeatured?: boolean;
  authorName: string;
  coverImage: string;
  coverImageAlt: string;
  heroTitle?: string;
  heroSubtitle?: string;
  gallery: SeedGalleryImage[];
  usefulLinks: { label: string; url: string; description?: string; isExternal?: boolean; sortOrder?: number }[];
  seo: ReturnType<typeof seoFor>;
};

export const SEED_ARTICLES: SeedArticle[] = [
  {
    title: "Bio Digesters in Kenya: How They Work and Why Your Property Needs One",
    slug: "bio-digesters-kenya-guide",
    summary:
      "A practical guide to bio digesters — how they treat waste on-site, what they cost to run, and when a septic tank or soak-away is still the better choice.",
    excerpt:
      "Bio digesters turn organic waste into water-safe effluent using bacteria — no chemicals, no emptying truck. Here is how they work and when to install one.",
    readingTime: 7,
    categorySlug: "construction-tips",
    serviceSlug: "bio-digesters",
    isFeatured: true,
    authorName: "Joric Builders Team",
    coverImage: "/images/services/bio-digesta/bio-digesta-1.webp",
    coverImageAlt: "Finished bio digester installation at a Kenyan residential plot",
    heroTitle: "Bio Digesters: Modern Wastewater Treatment for Kenyan Homes",
    heroSubtitle: "Cleaner, cheaper and greener sanitation — explained by the team that installs them.",
    gallery: [
      img("bio-digesta", "bio-digesta-1.webp", "Completed bio digester chamber", "Completed bio digester chamber at a residential site", 1),
      img("bio-digesta", "bio-digesta-2.webp", "Digester interior with bacteria media", "Bio digester interior showing decomposition chamber", 2),
      img("bio-digesta", "bio-digesta-3.webp", "Outlet and soak-away connection", "Bio digester outlet connected to soak-away", 3),
      img("bio-digesta", "bio-digesta-4.webp", "Finished and landscaped installation", "Finished bio digester installation", 4),
    ],
    usefulLinks: [
      { label: "WHO Guidelines on Sanitation and Health", url: "https://www.who.int/publications/i/item/9789241512410", description: "WHO guidance on safe sanitation systems", isExternal: true, sortOrder: 1 },
      { label: "NEMA Effluent Discharge Guidelines", url: "https://www.nema.go.ke/", description: "Kenya's environmental standards for wastewater", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Bio Digester Service", url: "/services/bio-digesters", description: "Our bio digester design and installation service", sortOrder: 3 },
    ],
    seo: seoFor(
      "Bio Digesters in Kenya: How They Work and Why Your Property Needs One",
      "bio-digesters-kenya-guide",
      ["bio digester Kenya", "bio digester cost", "septic tank alternative Kenya", "wastewater treatment home", "bio digester installation Nairobi"],
      "Bio digesters treat wastewater on-site using bacteria — no chemicals, no emptying. Learn how they work, what they cost, and when they beat a septic tank."
    ),
    description: `
      <p>A bio digester is a sealed tank that uses anaerobic bacteria to break down toilet and kitchen waste into water-safe effluent. Unlike a septic tank, it needs no chemicals and rarely needs emptying — the bacteria do the work continuously.</p>
      <h2>How a bio digester works</h2>
      <p>Waste enters the chamber and settles in layers. Bacteria digest the solids, producing biogas (which vents safely) and a clear effluent that flows to a soak-away. The process is the same one used in municipal treatment plants, scaled down for a single home or institution.</p>
      <h2>Bio digester vs septic tank</h2>
      <ul>
        <li><strong>Emptying:</strong> septic tanks need pumping every 1–2 years; digesters can go 5+ years.</li>
        <li><strong>Chemicals:</strong> digesters need none; septic systems often rely on additives.</li>
        <li><strong>Footprint:</strong> digesters are compact — ideal for small Nairobi plots.</li>
        <li><strong>Cost:</strong> digesters cost more upfront but less to run.</li>
      </ul>
      <p>The <a href="https://www.who.int/publications/i/item/9789241512410" target="_blank" rel="noopener noreferrer">WHO sanitation guidelines</a> and Kenya's <a href="https://www.nema.go.ke/" target="_blank" rel="noopener noreferrer">NEMA effluent standards</a> both support contained treatment where sewers are unavailable.</p>
      <h2>When to choose a digester</h2>
      <p>Choose a bio digester for new builds, homes on small plots, schools and apartments. Stick with a septic tank only where soil percolation is very poor and a larger soak-away is impossible.</p>
      <p>Joric Builders designs and installs bio digesters sized to your household or institution. See our <a href="/services/bio-digesters">bio digester service</a> for capacities and pricing.</p>
    `,
  },
  {
    title: "How to Source Quality Construction Materials in Kenya",
    slug: "sourcing-construction-materials-kenya",
    summary:
      "Cement, steel, timber and finishes — where to buy them, how to verify quality, and the certification marks that actually matter for your build.",
    excerpt:
      "Buying construction materials is not just price comparison. Here is how to verify cement, steel and finishes before they reach your site.",
    readingTime: 8,
    categorySlug: "materials-technology",
    serviceSlug: "building-materials-supply",
    authorName: "Joric Builders Team",
    coverImage: "/images/services/building-materials-supplier/building-materials-supplier-1.webp",
    coverImageAlt: "Stacked construction materials ready for delivery",
    gallery: [
      img("building-materials-supplier", "building-materials-supplier-1.webp", "Materials yard stock", "Construction materials stockyard", 1),
      img("building-materials-supplier", "building-materials-supplier-2.webp", "Cement and aggregates", "Cement bags and aggregates", 2),
      img("building-materials-supplier", "building-materials-supplier-3.webp", "Steel reinforcement delivery", "Steel reinforcement bars delivery", 3),
    ],
    usefulLinks: [
      { label: "KEBS Standards Portal", url: "https://www.kebs.org/", description: "Kenya Bureau of Standards product certifications", isExternal: true, sortOrder: 1 },
      { label: "NCA Contractor Registration", url: "https://www.nca.go.ke/", description: "Verify your contractor is NCA-registered", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Materials Supply", url: "/services/building-materials-supply", description: "Verified materials supply for your project", sortOrder: 3 },
    ],
    seo: seoFor(
      "How to Source Quality Construction Materials in Kenya",
      "sourcing-construction-materials-kenya",
      ["construction materials Kenya", "buy cement Kenya", "steel reinforcement Kenya", "KEBS certified materials", "building supplies Nairobi"],
      "How to source cement, steel, timber and finishes in Kenya — verify KEBS marks, compare prices, and avoid counterfeit materials on site."
    ),
    description: `
      <p>Materials are 60–70% of any construction budget. Buying the right ones — and verifying them — matters more than negotiating the last 5% off the price.</p>
      <h2>Cement: check the bag, check the date</h2>
      <p>Buy <a href="https://www.kebs.org/" target="_blank" rel="noopener noreferrer">KEBS-certified</a> cement and check the manufacturing date on every bag. Cement loses strength with age and moisture — reject bags older than 3 months or showing damp patches. Store bags off the ground on pallets.</p>
      <h2>Steel reinforcement</h2>
      <p>Rebar should carry mill certificates and match the specified grade (usually Y8/Y12 or 500-grade). Weigh a sample on site — undersized bars are a common shortcut. Never accept rebar with heavy surface rust that flakes off.</p>
      <h2>Aggregates and sand</h2>
      <p>Sharp, clean sand without clay or organic matter makes strong concrete. Run a quick hand test: good sand won't stain your palm and won't ball up when wet.</p>
      <h2>Finishes</h2>
      <p>For tiles, paint and sanitary ware, check batch numbers and buy from authorised dealers — counterfeit products fail within a year.</p>
      <p>Joric Builders supplies verified materials to sites across Kenya. See our <a href="/services/building-materials-supply">materials supply service</a> for sourcing and delivery.</p>
    `,
  },
  {
    title: "Cabros and Pavers: The Complete Guide to Durable Compound Walls",
    slug: "cabros-pavers-compound-wall-guide",
    summary:
      "Cabros, pavers and interlocking blocks compared — strength, cost per metre, drainage benefits and which wall system suits your boundary.",
    excerpt:
      "Cabros vs pavers vs standard blocks: which boundary wall lasts longest, drains best, and costs least per metre in Kenya?",
    readingTime: 7,
    categorySlug: "materials-technology",
    serviceSlug: "cabros-and-pavers",
    authorName: "Joric Builders Team",
    coverImage: "/images/services/cabros-and-pavers/cabros-and-pavers-1.webp",
    coverImageAlt: "Interlocking cabros and pavers installed as a compound wall",
    gallery: [
      img("cabros-and-pavers", "cabros-and-pavers-1.webp", "Installed cabro wall", "Cabro compound wall installation", 1),
      img("cabros-and-pavers", "cabros-and-pavers-2.webp", "Paver driveway finish", "Paver driveway with cabro edge", 2),
      img("cabros-and-pavers", "cabros-and-pavers-3.webp", "Wall coping detail", "Coping stones on cabro wall", 3),
    ],
    usefulLinks: [
      { label: "KEBS Masonry Unit Standards", url: "https://www.kebs.org/", description: " Kenyan standards for concrete masonry units", isExternal: true, sortOrder: 1 },
      { label: "NCA Standards for Boundary Walls", url: "https://www.nca.go.ke/", description: "Contractor standards for wall construction", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Cabros & Pavers", url: "/services/cabros-and-pavers", description: "Cabro and paver supply and installation", sortOrder: 3 },
    ],
    seo: seoFor(
      "Cabros and Pavers: The Complete Guide to Durable Compound Walls",
      "cabros-pavers-compound-wall-guide",
      ["cabros Kenya", "pavers price Kenya", "compound wall blocks", "interlocking blocks wall", "boundary wall Nairobi"],
      "Cabros vs pavers vs standard blocks — compare strength, drainage, cost per metre and looks for your Kenyan compound wall."
    ),
    description: `
      <p>Cabros (interlocking concrete blocks) and pavers have replaced standard masonry for most modern compound walls and driveways in Kenya. Both are stronger and faster to build with — but they suit different jobs.</p>
      <h2>Cabros for walls</h2>
      <p>Cabros interlock without mortar joints in some systems, or with thin joints in others. They give a clean, modern face and can be left exposed or plastered. A well-built cabro wall with a proper foundation lasts 30+ years.</p>
      <h2>Pavers for driveways and walkways</h2>
      <p>Pavers are smaller units laid on a compacted base with sand joints. They flex under load instead of cracking, handle vehicle traffic well, and can be lifted and relaid for repairs — a big advantage over concrete slabs.</p>
      <h2>What to check before you buy</h2>
      <ul>
        <li><strong>Compressive strength:</strong> ask for the manufacturer's spec — minimum 3.5–5 N/mm² for walls.</li>
        <li><strong>Dimensional consistency:</strong> uniform units lay faster and need less mortar.</li>
        <li><strong>Color and finish:</strong> quality units are consistent batch to batch.</li>
      </ul>
      <p>Reference standards for masonry units are maintained by <a href="https://www.kebs.org/" target="_blank" rel="noopener noreferrer">KEBS</a>; contractor workmanship falls under <a href="https://www.nca.go.ke/" target="_blank" rel="noopener noreferrer">NCA</a> guidelines.</p>
      <p>Joric Builders supplies and installs cabros and pavers for walls, driveways and compounds. See our <a href="/services/cabros-and-pavers">cabros and pavers service</a>.</p>
    `,
  },
  {
    title: "Concrete Fiber Mesh vs Steel Mesh: Which Should You Use?",
    slug: "concrete-fiber-mesh-vs-steel-mesh",
    summary:
      "Synthetic and steel fiber reinforcement compared — shrinkage control, crack resistance, cost and where each belongs in Kenyan construction.",
    excerpt:
      "Fiber mesh reduces plastic-shrinkage cracks and replaces light steel mesh in slabs. Here is when each option wins.",
    readingTime: 7,
    categorySlug: "materials-technology",
    serviceSlug: "concrete-fiber-mesh",
    authorName: "Joric Builders Engineering",
    coverImage: "/images/services/concrete-fiber-mesh/concrete-fiber-mesh-1.webp",
    coverImageAlt: "Concrete slab reinforced with fiber mesh",
    gallery: [
      img("concrete-fiber-mesh", "concrete-fiber-mesh-1.webp", "Fiber-reinforced slab pour", "Concrete pour with fiber mesh", 1),
      img("concrete-fiber-mesh", "concrete-fiber-mesh-2.webp", "Finished fiber mesh floor", "Finished fiber-reinforced floor", 2),
    ],
    usefulLinks: [
      { label: "ACI Concrete Standards", url: "https://www.concrete.org/", description: "American Concrete Institute guidance on fiber reinforcement", isExternal: true, sortOrder: 1 },
      { label: "ASTM Fiber Reinforcement Standards", url: "https://www.astm.org/", description: "ASTM specs for steel and synthetic fibers", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Fiber Mesh Service", url: "/services/concrete-fiber-mesh", description: "Fiber mesh supply and installation", sortOrder: 3 },
    ],
    seo: seoFor(
      "Concrete Fiber Mesh vs Steel Mesh: Which Should You Use?",
      "concrete-fiber-mesh-vs-steel-mesh",
      ["fiber mesh Kenya", "steel mesh vs fiber", "concrete crack control", "slab reinforcement", "synthetic fiber concrete"],
      "Compare concrete fiber mesh and steel mesh for slabs — crack control, cost per m², and which reinforcement fits your Kenyan build."
    ),
    description: `
      <p>Concrete cracks as it shrinks during curing. Fiber mesh — millions of tiny synthetic or steel fibers mixed through the concrete — controls these cracks far better than traditional mesh laid on top.</p>
      <h2>What fiber mesh does</h2>
      <p>Fibers bridge micro-cracks as they form, distributing stress through the whole slab depth. The result: fewer shrinkage cracks, better impact resistance, and no labor spent lifting and positioning mesh.</p>
      <h2>Fiber vs steel mesh</h2>
      <ul>
        <li><strong>Placement:</strong> fiber mixes in at the plant; mesh must be carried, lifted and tied on site.</li>
        <li><strong>Coverage:</strong> fibers reinforce the full depth; mesh only works where it's placed.</li>
        <li><strong>Crack control:</strong> fibers outperform mesh for plastic-shrinkage cracking.</li>
        <li><strong>Structural bending:</strong> heavy structural slabs still need designed steel — fibers complement, not replace, it.</li>
      </ul>
      <p>The <a href="https://www.concrete.org/" target="_blank" rel="noopener noreferrer">ACI</a> and <a href="https://www.astm.org/" target="_blank" rel="noopener noreferrer">ASTM</a> standards cover fiber types and dosages — typical synthetic dosage is 0.6–1.2 kg/m³.</p>
      <p>Joric Builders supplies and installs fiber-mesh concrete for slabs and hardstands. See our <a href="/services/concrete-fiber-mesh">fiber mesh service</a>.</p>
    `,
  },
  {
    title: "Concrete Poles vs Wooden Poles: Cost and Lifespan Compared",
    slug: "concrete-poles-vs-wooden-poles",
    summary:
      "For boundary and service poles, concrete outlasts timber — but costs more upfront. A straight comparison of lifespan, maintenance and total cost in Kenya.",
    excerpt:
      "Concrete poles last 30–40 years; wooden poles rot in 8–15. Here is the real total-cost comparison for Kenyan boundaries and service lines.",
    readingTime: 6,
    categorySlug: "materials-technology",
    serviceSlug: "concrete-poles",
    authorName: "Joric Builders Team",
    coverImage: "/images/services/concrete-poles/concrete-poles-1.webp",
    coverImageAlt: "Concrete utility poles installed along a boundary",
    gallery: [
      img("concrete-poles", "concrete-poles-1.webp", "Concrete pole line", "Installed concrete pole line", 1),
      img("concrete-poles", "concrete-poles-2.webp", "Pole foundation detail", "Concrete pole foundation", 2),
      img("concrete-poles", "concrete-poles-3.webp", "Pole with transformer mount", "Concrete pole with service mount", 3),
    ],
    usefulLinks: [
      { label: "KEBS Concrete Pole Standards", url: "https://www.kebs.org/", description: "Kenyan standards for precast concrete poles", isExternal: true, sortOrder: 1 },
      { label: "NEMA Electrical Safety Regulations", url: "https://www.nema.go.ke/", description: "Safety rules for overhead service lines", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Concrete Poles", url: "/services/concrete-poles", description: "Precast concrete pole supply", sortOrder: 3 },
    ],
    seo: seoFor(
      "Concrete Poles vs Wooden Poles: Cost and Lifespan Compared",
      "concrete-poles-vs-wooden-poles",
      ["concrete poles Kenya", "wooden poles vs concrete", "utility poles Nairobi", "precast poles price", "boundary wall poles"],
      "Concrete poles last 30–40 years with near-zero maintenance; wooden poles rot in 8–15. Compare total cost for Kenyan boundaries and service lines."
    ),
    description: `
      <p>Every compound wall, service line and boundary needs poles. Concrete and timber both work — the question is lifetime cost, not purchase price.</p>
      <h2>Lifespan</h2>
      <p>Quality precast concrete poles last 30–40 years with no treatment. Pressure-treated timber lasts 8–15 years before rot, termites or fire become risks — especially in Kenya's termite zones.</p>
      <h2>Total cost over 30 years</h2>
      <ul>
        <li><strong>Concrete:</strong> higher upfront price, near-zero maintenance, no replacement.</li>
        <li><strong>Wood:</strong> cheaper per pole, but 2–3 replacements plus preservative treatment and inspection.</li>
      </ul>
      <p>For permanent boundaries and service lines, concrete wins on lifecycle cost. For temporary fencing or sites under 3 years, timber may be cheaper.</p>
      <p>Our poles are manufactured to <a href="https://www.kebs.org/" target="_blank" rel="noopener noreferrer">KEBS</a> dimensions and installed to <a href="https://www.nema.go.ke/" target="_blank" rel="noopener noreferrer">NEMA</a> safety clearances. See <a href="/services/concrete-poles">concrete pole supply</a>.</p>
    `,
  },
  {
    title: "Interior Finishing: Plaster, Ceiling and Painting Done Right",
    slug: "interior-finishing-guide-kenya",
    summary:
      "The sequence that makes interior finishes last — wall preparation, plaster thickness, ceiling fixing and paint systems for Kenyan homes.",
    excerpt:
      "Most interior finish failures come from skipped prep. Here is the correct sequence for plaster, ceilings and paint that lasts.",
    readingTime: 7,
    categorySlug: "construction-tips",
    serviceSlug: "interior-finishing",
    authorName: "Joric Builders Team",
    coverImage: "/images/services/interior-finishing/interior-finishing-1.webp",
    coverImageAlt: "Finished interior with plastered walls and painted ceiling",
    gallery: [
      img("interior-finishing", "interior-finishing-1.webp", "Plastered and painted room", "Finished plastered and painted interior", 1),
      img("interior-finishing", "interior-finishing-2.webp", "Ceiling installation", "Ceiling board installation", 2),
      img("interior-finishing", "interior-finishing-3.webp", "Paint finishing detail", "Paint finish detail", 3),
      img("interior-finishing", "interior-finishing-4.webp", "Completed living space", "Completed interior finishing", 4),
      img("interior-finishing", "interior-finishing-5.webp", "Feature wall finish", "Decorative wall finish", 5),
    ],
    usefulLinks: [
      { label: "KEBS Paint Standards", url: "https://www.kebs.org/", description: "Kenyan standards for decorative paints", isExternal: true, sortOrder: 1 },
      { label: "NCA Finishing Works Guidelines", url: "https://www.nca.go.ke/", description: "Contractor standards for interior works", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Interior Finishing", url: "/services/interior-finishing", description: "Full interior finishing service", sortOrder: 3 },
    ],
    seo: seoFor(
      "Interior Finishing: Plaster, Ceiling and Painting Done Right",
      "interior-finishing-guide-kenya",
      ["interior finishing Kenya", "plastering walls Nairobi", "ceiling installation", "house painting Kenya", "interior design finish"],
      "The correct sequence for interior plaster, ceilings and paint — prep, thickness, curing and paint systems that last in Kenyan homes."
    ),
    description: `
      <p>Interior finishing is where a building becomes a home — and where shortcuts show fastest. The difference between a finish that lasts 2 years and one that lasts 15 is almost always preparation.</p>
      <h2>Wall plaster</h2>
      <p>Plaster should be 12–15mm thick, applied in two coats, and cured for at least 7 days before painting. Skipping curing traps moisture — the main cause of peeling paint and mould.</p>
      <h2>Ceilings</h2>
      <p>Gypsum or moisture-resistant board for wet areas, timber for dry rooms. Fix to a proper frame at 400mm centres — boards fixed too far apart sag within a year.</p>
      <h2>Paint systems</h3>
      <p>Primer, undercoat, two topcoats — never skip the primer on new plaster. For Kenyan conditions use mould-resistant formulations in bathrooms and kitchens, and UV-stable exterior-grade paint on feature walls that get sun.</p>
      <p>Materials should meet <a href="https://www.kebs.org/" target="_blank" rel="noopener noreferrer">KEBS</a> standards; workmanship follows <a href="https://www.nca.go.ke/" target="_blank" rel="noopener noreferrer">NCA</a> guidelines.</p>
      <p>Joric Builders handles complete interior finishing — plaster, ceilings, tiling and paint. See our <a href="/services/interior-finishing">interior finishing service</a>.</p>
    `,
  },
  {
    title: "Mansion Design in Kenya: What a Good Architectural Brief Includes",
    slug: "mansion-design-kenya-architectural-brief",
    summary:
      "Before you brief an architect for your mansion — site analysis, room schedules, structural assumptions and the documents that prevent costly changes.",
    excerpt:
      "A mansion design brief is more than a wish list. Here is what architects need from you before drawing begins.",
    readingTime: 8,
    categorySlug: "design-architecture",
    serviceSlug: "mansionnate-design",
    isFeatured: true,
    authorName: "Joric Builders Design Team",
    coverImage: "/images/services/mansionnate-design/mansionnate-design-1.webp",
    coverImageAlt: "Architectural design drawings for a luxury mansion",
    heroTitle: "Designing Your Mansion: The Brief That Gets It Right",
    heroSubtitle: "Rooms, flows, structure and budget — what to decide before the first drawing.",
    gallery: [
      img("mansionnate-design", "mansionnate-design-1.webp", "Mansion floor plan concept", "Mansion floor plan design concept", 1),
      img("mansionnate-design", "mansionnate-design-2.webp", "Elevation study", "Mansion elevation design study", 2),
      img("mansionnate-design", "mansionnate-design-3.webp", "Interior layout", "Mansion interior layout", 3),
      img("mansionnate-design", "mansionnate-design-4.webp", "3D exterior view", "Mansion exterior 3D view", 4),
      img("mansionnate-design", "mansionnate-design-5.webp", "Design presentation", "Mansion design presentation", 5),
    ],
    usefulLinks: [
      { label: "BORA Architectural Guidelines", url: "https://bora.go.ke/", description: "Kenya's Board of Registration of Architects standards", isExternal: true, sortOrder: 1 },
      { label: "NCA Building Regulations", url: "https://www.nca.go.ke/", description: "Kenyan building code requirements", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Mansion Design", url: "/services/mansionnate-design", description: "Architectural design for luxury homes", sortOrder: 3 },
    ],
    seo: seoFor(
      "Mansion Design in Kenya: What a Good Architectural Brief Includes",
      "mansion-design-kenya-architectural-brief",
      ["mansion design Kenya", "architectural design Nairobi", "luxury home design", "house plans Kenya", "BORA architect"],
      "What to include in a mansion design brief — site analysis, room schedules, structure and budget — before your architect draws."
    ),
    description: `
      <p>A mansion is a 10–20 year commitment. The design phase decides whether it functions beautifully or fights you daily — and most problems trace back to an incomplete brief.</p>
      <h2>What your brief must cover</h2>
      <ul>
        <li><strong>Site analysis:</strong> boundaries, orientation, views, drainage, access.</li>
        <li><strong>Room schedule:</strong> every room, its size, and who uses it.</li>
        <li><strong>Flow:</strong> how people and service move — kitchen to dining, garage to house, staff routes.</li>
        <li><strong>Structure:</strong> spans, columns and roof form — these drive cost more than finishes.</li>
        <li><strong>Budget band:</strong> design to a cost, not a dream — the architect needs your ceiling.</li>
      </ul>
      <h2>Documents you should receive</h2>
      <p>Concept designs, developed drawings, structural calculations, and approvals-ready submissions. Architects registered with <a href="https://bora.go.ke/" target="_blank" rel="noopener noreferrer">BORA</a> and contractors under <a href="https://www.nca.go.ke/" target="_blank" rel="noopener noreferrer">NCA</a> keep your project compliant.</p>
      <p>Joric Builders offers full architectural design for mansions and luxury homes. See our <a href="/services/mansionnate-design">mansion design service</a>.</p>
    `,
  },
  {
    title: "Modern Apartment Design: Maximizing Space in Nairobi Living",
    slug: "modern-apartment-design-nairobi",
    summary:
      "Open plans, built-in storage and multi-use spaces — the design moves that make small Nairobi apartments feel twice their size.",
    excerpt:
      "Small footprint, big living: the space-planning rules behind modern Nairobi apartment design.",
    readingTime: 6,
    categorySlug: "design-architecture",
    serviceSlug: "modern-apartment-design",
    authorName: "Joric Builders Design Team",
    coverImage: "/images/services/modern-apartment-design/modern-apartment-design-1.webp",
    coverImageAlt: "Modern apartment interior design",
    gallery: [
      img("modern-apartment-design", "modern-apartment-design-1.webp", "Open-plan living area", "Modern apartment open-plan living", 1),
      img("modern-apartment-design", "modern-apartment-design-2.webp", "Kitchen design", "Modern apartment kitchen", 2),
      img("modern-apartment-design", "modern-apartment-design-3.webp", "Bedroom layout", "Modern apartment bedroom", 3),
    ],
    usefulLinks: [
      { label: "BORA Architectural Guidelines", url: "https://bora.go.ke/", description: "Kenya's architecture registration body", isExternal: true, sortOrder: 1 },
      { label: "Nairobi County Building Standards", url: "https://www.nairobi.go.ke/", description: "County approvals and standards", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Apartment Design", url: "/services/modern-apartment-design", description: "Apartment design and construction", sortOrder: 3 },
    ],
    seo: seoFor(
      "Modern Apartment Design: Maximizing Space in Nairobi Living",
      "modern-apartment-design-nairobi",
      ["apartment design Nairobi", "small apartment ideas", "modern apartment plans", "space saving design Kenya", "Nairobi flats design"],
      "Space-planning rules for modern Nairobi apartments — open plans, built-ins and multi-use zones that double usable space."
    ),
    description: `
      <p>Nairobi apartments average 60–120m² — tight by mansion standards, generous by global ones. Good design makes them feel larger; bad design wastes every square metre.</p>
      <h2>The moves that work</h2>
      <ul>
        <li><strong>Open-plan living:</strong> merge lounge and dining — walls cost space and light.</li>
        <li><strong>Built-in storage:</strong> floor-to-ceiling units eliminate the need for wardrobes and shelving.</li>
        <li><strong>Multi-use zones:</strong> a study nook in the bedroom, a breakfast bar in the kitchen.</li>
        <li><strong>Light:</strong> light colours, large windows, and mirrors opposite openings.</li>
        <li><strong>Vertical space:</strong> high ceilings and tall units draw the eye up.</li>
      </ul>
      <h2>Layout principles</h2>
      <p>Place wet areas (kitchen, bathrooms) together to shorten plumbing runs. Give the principal bedroom the quiet side of the plan. Keep circulation under 15% of floor area — every hallway metre is wasted space.</p>
      <p>Joric Builders designs and builds modern apartments across Nairobi. See our <a href="/services/modern-apartment-design">apartment design service</a>.</p>
    `,
  },
  {
    title: "Prestressed Beams and Blocks: The Backbone of Modern Slabs",
    slug: "prestressed-beams-blocks-slab-guide",
    summary:
      "How prestressed beams and blocks slabs work, why they span further than conventional construction, and what to check during installation.",
    excerpt:
      "Prestressed slabs span up to 12m without columns — lighter, faster and cheaper per m² than conventional beams. Here's how they work.",
    readingTime: 8,
    categorySlug: "materials-technology",
    serviceSlug: "prestressed-beams-and-blocks",
    isFeatured: true,
    authorName: "Joric Builders Engineering",
    coverImage: "/images/services/prestressed-beams-and-blocks/prestressed-beams-and-blocks-1.webp",
    coverImageAlt: "Prestressed beam and block slab installation",
    gallery: [
      img("prestressed-beams-and-blocks", "prestressed-beams-and-blocks-1.webp", "Beam and block slab", "Prestressed beam and block slab", 1),
      img("prestressed-beams-and-blocks", "prestressed-beams-and-blocks-2.webp", "Beam placement", "Prestressed beams being placed", 2),
      img("prestressed-beams-and-blocks", "prestressed-beams-and-blocks-3.webp", "Completed slab deck", "Completed prestressed slab deck", 3),
    ],
    usefulLinks: [
      { label: "PCI Prestressed Standards", url: "https://www.pci.org/", description: "Precast/Prestressed Concrete Institute guidelines", isExternal: true, sortOrder: 1 },
      { label: "ACI Concrete Design", url: "https://www.concrete.org/", description: "ACI standards for concrete structures", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Prestressed Slabs", url: "/services/prestressed-beams-and-blocks", description: "Beam and block slab supply and install", sortOrder: 3 },
    ],
    seo: seoFor(
      "Prestressed Beams and Blocks: The Backbone of Modern Slabs",
      "prestressed-beams-blocks-slab-guide",
      ["prestressed beams Kenya", "beam and block slab", "precast slab Nairobi", "concrete slab construction", "prestressed concrete"],
      "Prestressed beam and block slabs span up to 12m, install faster and cost less per m². How they work and what to check on site."
    ),
    description: `
      <p>A beam and block slab replaces conventional in-situ beams and formwork with factory-made prestressed beams spanning between supports, filled with lightweight blocks and a thin concrete topping.</p>
      <h2>Why prestressed wins</h2>
      <ul>
        <li><strong>Span:</strong> up to 12m clear — no intermediate columns.</li>
        <li><strong>Speed:</strong> beams arrive ready; a slab deck can be complete in days.</li>
        <li><strong>Weight:</strong> 30–40% lighter than solid slabs — smaller foundations.</li>
        <li><strong>Cost:</strong> less formwork, less labour, less concrete per m².</li>
      </ul>
      <h2>What to check on site</h2>
      <p>Beam spacing and bearing lengths must match the engineer's layout — typical bearing is 75–100mm on masonry, 50–75mm on steel. Never cut or drill beams without engineer approval; the prestressing strands are under tension.</p>
      <p>Design follows <a href="https://www.pci.org/" target="_blank" rel="noopener noreferrer">PCI</a> and <a href="https://www.concrete.org/" target="_blank" rel="noopener noreferrer">ACI</a> practice. Joric Builders supplies and installs prestressed beam and block systems. See <a href="/services/prestressed-beams-and-blocks">our slab service</a>.</p>
    `,
  },
  {
    title: "Roofing Materials in Kenya: How to Choose the Right Cover",
    slug: "roofing-materials-kenya-guide",
    summary:
      "Iron sheets, tiles, stone-coated and membrane roofing compared — durability, cost per m², noise and which suits Kenyan weather zones.",
    excerpt:
      "From mabati to stone-coated tiles — roofing material comparison for Kenyan homes and commercial buildings.",
    readingTime: 7,
    categorySlug: "materials-technology",
    serviceSlug: "roofing",
    authorName: "Joric Builders Team",
    coverImage: "/images/services/roofing/roofing-1.webp",
    coverImageAlt: "Completed roofing installation on a residential building",
    gallery: [
      img("roofing", "roofing-1.webp", "Completed roof", "Completed roofing installation", 1),
      img("roofing", "roofing-2.webp", "Roof sheeting detail", "Roof sheeting installation detail", 2),
      img("roofing", "roofing-3.webp", "Guttering and flashing", "Roof guttering and flashing", 3),
      img("roofing", "roofing-4.webp", "Roof structure", "Roof structure and trusses", 4),
      img("roofing", "roofing-5.webp", "Finished roofline", "Finished roofline", 5),
      img("roofing", "roofing-6.webp", "Roof access detail", "Roof access and vent detail", 6),
    ],
    usefulLinks: [
      { label: "KEBS Roofing Sheet Standards", url: "https://www.kebs.org/", description: "Kenyan standards for metal roofing", isExternal: true, sortOrder: 1 },
      { label: "NCA Roofing Works Guidelines", url: "https://www.nca.go.ke/", description: "Contractor standards for roofing", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Roofing Service", url: "/services/roofing", description: "Roofing supply and installation", sortOrder: 3 },
    ],
    seo: seoFor(
      "Roofing Materials in Kenya: How to Choose the Right Cover",
      "roofing-materials-kenya-guide",
      ["roofing materials Kenya", "iron sheets Nairobi", "roof tiles Kenya", "mabati price", "roofing contractor Nairobi"],
      "Compare roofing materials for Kenyan buildings — iron sheets, tiles, stone-coated and membrane — on cost, durability and weather performance."
    ),
    description: `
      <p>Your roof is the building's first defence against Kenya's sun, rain and wind. The right material depends on budget, span, noise tolerance and aesthetics — not just price per sheet.</p>
      <h2>The main options</h2>
      <ul>
        <li><strong>Corrugated iron (mabati):</strong> cheapest, lightest, noisy in rain — best for budgets and long spans.</li>
        <li><strong>Stone-coated / asphalt tiles:</strong> heavier, quieter, 30–50 year life — premium residential choice.</li>
        <li><strong>Clay/concrete tiles:</strong> classic look, heavy — needs strong structure.</li>
        <li><strong>Membrane (flat roofs):</strong> seamless waterproofing for commercial decks.</li>
      </ul>
      <h2>What actually matters</h2>
      <p>Gauge (thickness) of metal sheet, zinc/aluminium coating quality, screw and washer quality, and proper overlaps. A cheap sheet with good fixings outlasts an expensive one fixed badly.</p>
      <p>Products should meet <a href="https://www.kebs.org/" target="_blank" rel="noopener noreferrer">KEBS</a> standards; installation follows <a href="https://www.nca.go.ke/" target="_blank" rel="noopener noreferrer">NCA</a> workmanship guidelines.</p>
      <p>Joric Builders supplies and installs all major roofing systems. See our <a href="/services/roofing">roofing service</a>.</p>
    `,
  },
  {
    title: "Swimming Pools, Septics and Boreholes: Planning Your Home Utilities",
    slug: "swimming-pools-septics-boreholes-planning",
    summary:
      "The three big site utilities every Kenyan home needs — how to plan them together, position them safely, and budget for all three upfront.",
    excerpt:
      "Pool, septic, borehole — plan all three utilities together or pay twice. Siting, sequencing and budget planning explained.",
    readingTime: 7,
    categorySlug: "construction-tips",
    serviceSlug: "swimming-pools",
    authorName: "Joric Builders Team",
    coverImage: "/images/services/swimming-pools/swimming-pools-1.webp",
    coverImageAlt: "Swimming pool construction on a residential site",
    gallery: [
      img("swimming-pools", "swimming-pools-1.webp", "Pool excavation", "Swimming pool excavation", 1),
      img("swimming-pools", "swimming-pools-2.webp", "Pool structure", "Pool structural works", 2),
      img("swimming-pools", "swimming-pools-3.webp", "Finished pool", "Finished swimming pool", 3),
    ],
    usefulLinks: [
      { label: "WASREB Water Standards", url: "https://www.wasreb.go.ke/", description: "Water services regulatory board guidelines", isExternal: true, sortOrder: 1 },
      { label: "NEMA Water Resource Permits", url: "https://www.nema.go.ke/", description: "Permits for boreholes and abstraction", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Pools & Utilities", url: "/services/swimming-pools", description: "Pools, septics and boreholes", sortOrder: 3 },
    ],
    seo: seoFor(
      "Swimming Pools, Septics and Boreholes: Planning Your Home Utilities",
      "swimming-pools-septics-boreholes-planning",
      ["swimming pool construction Kenya", "borehole drilling Nairobi", "septic tank installation", "home utilities Kenya", "water supply home"],
      "Plan your pool, septic and borehole together — siting, sequencing, permits and budget for Kenya's three essential home utilities."
    ),
    description: `
      <p>Every Kenyan home eventually needs three utilities: water (borehole or supply), waste (septic or digester) and leisure (pool). Planning them together saves money and avoids re-digging your finished garden.</p>
      <h2>Boreholes</h2>
      <p>Drill before you build — know your water table and yield. <a href="https://www.nema.go.ke/" target="_blank" rel="noopener noreferrer">NEMA</a> permits are required for abstraction; <a href="https://www.wasreb.go.ke/" target="_blank" rel="noopener noreferrer">WASREB</a> standards apply to storage and treatment.</p>
      <h2>Septic vs bio digester</h2>
      <p>Size to your household — a family of five needs roughly 2,000–3,000L capacity. Place the soak-away downhill from the house and 30m+ from any borehole to prevent contamination.</p>
      <h2>Swimming pools</h2>
      <p>Excavate early in construction — the pool shell goes in with foundations. Position it for sun, away from boundary walls, and away from septic soak-aways.</p>
      <p>Joric Builders designs and installs all three — see our <a href="/services/swimming-pools">pools, septics and boreholes service</a>.</p>
    `,
  },
  {
    title: "T-Beams Explained: Sizing, Installation and Common Mistakes",
    slug: "t-beams-explained-sizing-installation",
    summary:
      "What T-beams do in a building, how engineers size them, correct installation practice, and the mistakes that cause slab cracks.",
    excerpt:
      "T-beams carry your slab and walls to the columns. Here's how they're sized, placed and where installers go wrong.",
    readingTime: 8,
    categorySlug: "materials-technology",
    serviceSlug: "t-beams",
    authorName: "Joric Builders Engineering",
    coverImage: "/images/services/t-beams/T-beams-and-construction-materials-1.webp",
    coverImageAlt: "Precast T-beams ready for installation",
    gallery: [
      img("t-beams", "T-beams-and-construction-materials-1.webp", "T-beam units", "Precast T-beam units", 1),
      img("t-beams", "T-beams-and-construction-materials-2.webp", "Beam installation", "T-beam installation on site", 2),
      img("t-beams", "T-beams-and-construction-materials-3.webp", "Beam and slab system", "T-beam and slab structural system", 3),
      img("t-beams", "T-beams-and-construction-materials-4.webp", "Completed beam work", "Completed T-beam installation", 4),
    ],
    usefulLinks: [
      { label: "ACI Concrete Standards", url: "https://www.concrete.org/", description: "ACI guidelines for concrete beam design", isExternal: true, sortOrder: 1 },
      { label: "KEBS Precast Concrete Standards", url: "https://www.kebs.org/", description: "Kenyan standards for precast units", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders T-Beams", url: "/services/t-beams", description: "T-beam supply and installation", sortOrder: 3 },
    ],
    seo: seoFor(
      "T-Beams Explained: Sizing, Installation and Common Mistakes",
      "t-beams-explained-sizing-installation",
      ["T beams Kenya", "precast beams Nairobi", "beam sizing concrete", "structural beams", "concrete beam installation"],
      "How T-beams are sized, placed and installed — spans, bearing, cover and the mistakes that crack slabs."
    ),
    description: `
      <p>T-beams are the horizontal ribs that carry your floor slab to the columns and walls. Get them wrong and the slab cracks; get them right and the structure lasts decades.</p>
      <h2>How they're sized</h2>
      <p>Beam depth and spacing come from the structural engineer's calculations based on span, load and slab thickness. Typical residential T-beams span 3–6m; beyond that, prestressed or deeper sections are needed.</p>
      <h2>Installation essentials</h2>
      <ul>
        <li><strong>Bearing:</strong> minimum 75–100mm on masonry, 50–75mm on steel.</li>
        <li><strong>Cover:</strong> 25–40mm concrete cover to reinforcement — less invites corrosion.</li>
        <li><strong>Alignment:</strong> beams must be level and on grid — a 10mm twist telegraphs into slab cracks.</li>
        <li><strong>Propping:</strong> keep props until the topping concrete reaches design strength.</li>
      </ul>
      <p>Design follows <a href="https://www.concrete.org/" target="_blank" rel="noopener noreferrer">ACI</a> practice; products meet <a href="https://www.kebs.org/" target="_blank" rel="noopener noreferrer">KEBS</a> precast standards.</p>
      <p>Joric Builders supplies and installs precast T-beams. See our <a href="/services/t-beams">T-beam service</a>.</p>
    `,
  },
  {
    title: "Terrazzo vs Epoxy Flooring: Choosing the Right Finish",
    slug: "terrazzo-vs-epoxy-flooring-kenya",
    summary:
      "Cement terrazzo and epoxy terrazzo compared — look, durability, cost per m², maintenance and where each belongs in Kenyan buildings.",
    excerpt:
      "Terrazzo is making a comeback in Kenyan commercial and luxury homes. Cement or epoxy? Here's the honest comparison.",
    readingTime: 7,
    categorySlug: "materials-technology",
    serviceSlug: "terrazzo-floors",
    authorName: "Joric Builders Team",
    coverImage: "/images/services/terrazzo-floors/terrazzo-floors-1.webp",
    coverImageAlt: "Polished terrazzo floor installation",
    gallery: [
      img("terrazzo-floors", "terrazzo-floors-1.webp", "Terrazzo floor pour", "Terrazzo floor installation", 1),
      img("terrazzo-floors", "terrazzo-floors-2.webp", "Polished terrazzo finish", "Polished terrazzo surface", 2),
    ],
    usefulLinks: [
      { label: "ASTM Terrazzo Standards", url: "https://www.astm.org/", description: "ASTM specs for terrazzo materials", isExternal: true, sortOrder: 1 },
      { label: "KEBS Flooring Standards", url: "https://www.kebs.org/", description: "Kenyan standards for floor finishes", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Terrazzo Floors", url: "/services/terrazzo-floors", description: "Terrazzo floor installation", sortOrder: 3 },
    ],
    seo: seoFor(
      "Terrazzo vs Epoxy Flooring: Choosing the Right Finish",
      "terrazzo-vs-epoxy-flooring-kenya",
      ["terrazzo floors Kenya", "epoxy flooring Nairobi", "terrazzo vs epoxy", "polished concrete floor", "luxury flooring Kenya"],
      "Cement vs epoxy terrazzo — durability, cost per m², maintenance and which floor finish suits your Kenyan building."
    ),
    description: `
      <p>Terrazzo — chips of marble, granite or glass set in cement or epoxy and polished — is the comeback flooring of choice for Kenyan hotels, malls and luxury homes. It's beautiful, but the two systems behave very differently.</p>
      <h2>Cement terrazzo</h2>
      <p>Traditional, breathable, repairable. Needs expansion joints and periodic sealing. Warmer underfoot than epoxy. Best for large areas where budget matters.</p>
      <h2>Epoxy terrazzo</h2>
      <p>Seamless, non-porous, stain-proof and thinner (3–5mm vs 25–40mm). Higher cost per m² but zero maintenance and no joints. Ideal for hotels, clinics and food areas.</p>
      <h2>Honest comparison</h2>
      <ul>
        <li><strong>Durability:</strong> epoxy wins — cement can stain and crack if the base moves.</li>
        <li><strong>Cost:</strong> cement cheaper upfront; epoxy cheaper over 10 years (no polishing/sealing).</li>
        <li><strong>Look:</strong> epoxy gives sharper, more consistent colour.</li>
        <li><strong>Repair:</strong> cement patches invisibly; epoxy repairs show.</li>
      </ul>
      <p>Materials follow <a href="https://www.astm.org/" target="_blank" rel="noopener noreferrer">ASTM</a> terrazzo specs; finishes meet <a href="https://www.kebs.org/" target="_blank" rel="noopener noreferrer">KEBS</a> flooring standards.</p>
      <p>Joric Builders installs both systems. See our <a href="/services/terrazzo-floors">terrazzo flooring service</a>.</p>
    `,
  },
  {
    title: "Wall Panels: Fast Interior Finishes That Last",
    slug: "wall-panels-interior-finish-kenya",
    summary:
      "PVC, gypsum and fibre-cement wall panels compared — installation speed, moisture resistance, cost and where each suits Kenyan interiors.",
    excerpt:
      "Wall panels finish rooms in days, not weeks. Here's how PVC, gypsum and fibre-cement compare for Kenyan interiors.",
    readingTime: 6,
    categorySlug: "construction-tips",
    serviceSlug: "wall-panels",
    authorName: "Joric Builders Team",
    coverImage: "/images/services/wall-panels/wall-panels-1.webp",
    coverImageAlt: "Wall panel installation in a commercial interior",
    gallery: [
      img("wall-panels", "wall-panels-1.webp", "Panel installation", "Wall panel installation", 1),
      img("wall-panels", "wall-panels-2.webp", "Finished panel wall", "Finished wall panel surface", 2),
      img("wall-panels", "wall-panels-3.webp", "Panel detail", "Wall panel joint detail", 3),
      img("wall-panels", "wall-panels-4.webp", "Commercial application", "Wall panels in commercial space", 4),
      img("wall-panels", "wall-panels-5.webp", "Completed interior", "Completed wall panel interior", 5),
    ],
    usefulLinks: [
      { label: "KEBS Building Board Standards", url: "https://www.kebs.org/", description: "Kenyan standards for wall boards and panels", isExternal: true, sortOrder: 1 },
      { label: "NCA Interior Works Guidelines", url: "https://www.nca.go.ke/", description: "Contractor standards for interior finishing", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Wall Panels", url: "/services/wall-panels", description: "Wall panel supply and installation", sortOrder: 3 },
    ],
    seo: seoFor(
      "Wall Panels: Fast Interior Finishes That Last",
      "wall-panels-interior-finish-kenya",
      ["wall panels Kenya", "PVC wall panels Nairobi", "gypsum board Kenya", "fibre cement panels", "interior wall finishing"],
      "PVC, gypsum and fibre-cement wall panels compared — speed, moisture resistance, cost and the right panel for each Kenyan interior."
    ),
    description: `
      <p>Wall panels finish a room in days where plaster and paint take weeks. The right panel depends on the room's moisture, traffic and budget.</p>
      <h2>The three main types</h2>
      <ul>
        <li><strong>PVC panels:</strong> waterproof, cheap, snap-fit — bathrooms, kitchens, clinics. Won't take paint.</li>
        <li><strong>Gypsum board:</strong> smooth, paintable, fire-rated — living rooms, offices, bedrooms. Swells if wet.</li>
        <li><strong>Fibre-cement:</strong> tough, fire and termite proof, exterior-rated — boundaries, wet areas, high-traffic zones.</li>
      </ul>
      <h2>What to check</h2>
      <p>Panel thickness (9–12mm standard), edge profile for your finish, and the fixing system — panels fixed to timber battens breathe better than direct-fix to masonry in humid climates.</p>
      <p>Products meet <a href="https://www.kebs.org/" target="_blank" rel="noopener noreferrer">KEBS</a> board standards; installation follows <a href="https://www.nca.go.ke/" target="_blank" rel="noopener noreferrer">NCA</a> guidelines.</p>
      <p>Joric Builders supplies and installs all three panel types. See our <a href="/services/wall-panels">wall panel service</a>.</p>
    `,
  },
  {
    title: "Building Codes in Kenya: What NCA Registration Actually Means",
    slug: "kenya-building-codes-nca-registration",
    summary:
      "NCA registration grades, what the building code requires of your contractor, and how to verify a contractor before you sign.",
    excerpt:
      "Your contractor's NCA grade determines what they can legally build. Here's what the code requires and how to check.",
    readingTime: 6,
    categorySlug: "regulations-standards",
    authorName: "Joric Builders Compliance",
    coverImage: "/images/services/concrete-fiber-mesh/concrete-fiber-mesh-2.webp",
    coverImageAlt: "Construction site under NCA-supervised works",
    gallery: [
      img("concrete-fiber-mesh", "concrete-fiber-mesh-1.webp", "Compliant site works", "NCA-compliant construction site", 1),
      img("concrete-fiber-mesh", "concrete-fiber-mesh-2.webp", "Quality control", "Quality control on site", 2),
    ],
    usefulLinks: [
      { label: "NCA Contractor Registry", url: "https://www.nca.go.ke/", description: "Verify contractor registration and grade", isExternal: true, sortOrder: 1 },
      { label: "National Construction Authority Act", url: "https://www.nca.go.ke/", description: "The Act governing Kenyan contractors", isExternal: true, sortOrder: 2 },
      { label: "KEBS Product Standards", url: "https://www.kebs.org/", description: "Material certification requirements", isExternal: true, sortOrder: 3 },
    ],
    seo: seoFor(
      "Building Codes in Kenya: What NCA Registration Actually Means",
      "kenya-building-codes-nca-registration",
      ["NCA registration Kenya", "building code Kenya", "contractor grade NCA", "construction regulations Nairobi", "NCA certified contractor"],
      "What NCA registration grades mean, what the building code requires, and how to verify your Kenyan contractor before signing."
    ),
    description: `
      <p>Kenya's construction industry is regulated by the National Construction Authority (NCA). Every contractor working on projects above a threshold must be registered — and the grade determines what they can legally build.</p>
      <h2>NCA grades</h2>
      <p>Contractors are graded NCA 1 through 8 by financial capacity and project experience. A grade 8 can build a school; a grade 2 should not be signing your mansion contract.</p>
      <h2>What the code requires</h2>
      <ul>
        <li>Approved building plans before any works.</li>
        <li>Structural engineer's supervision on multi-storey work.</li>
        <li><a href="https://www.kebs.org/" target="_blank" rel="noopener noreferrer">KEBS</a>-certified materials for structural elements.</li>
        <li>NEMA compliance for waste and water systems.</li>
      </ul>
      <h2>How to verify</h2>
      <p>Check the <a href="https://www.nca.go.ke/" target="_blank" rel="noopener noreferrer">NCA registry</a> online — it's free. Confirm the grade matches your project size, and ask for the certificate number on the contract.</p>
      <p>Joric Builders is NCA-registered. See our <a href="/services">services</a> and <a href="/projects">completed projects</a>.</p>
    `,
  },
  {
    title: "Construction Costs in Kenya: 2024 Price Guide for Homeowners",
    slug: "construction-costs-kenya-2024-guide",
    summary:
      "What building actually costs per square metre in Kenya — foundations, superstructure, finishes and the factors that swing your budget most.",
    excerpt:
      "KES per square metre ranges for Kenyan construction — what drives cost up or down and where to spend vs save.",
    readingTime: 7,
    categorySlug: "industry-news",
    authorName: "Joric Builders Estimating",
    coverImage: "/images/services/t-beams/T-beams-and-construction-materials-2.webp",
    coverImageAlt: "Construction site showing structural works progress",
    gallery: [
      img("t-beams", "T-beams-and-construction-materials-2.webp", "Structural phase", "Structural construction phase", 1),
      img("t-beams", "T-beams-and-construction-materials-3.webp", "Slab works", "Slab construction works", 2),
    ],
    usefulLinks: [
      { label: "KNBS Construction Indices", url: "https://www.knbs.or.ke/", description: "Kenya National Bureau of Statistics price data", isExternal: true, sortOrder: 1 },
      { label: "NCA Industry Reports", url: "https://www.nca.go.ke/", description: "Sector cost and compliance reports", isExternal: true, sortOrder: 2 },
      { label: "Joric Builders Services", url: "/services", description: "Our full service catalogue", sortOrder: 3 },
    ],
    seo: seoFor(
      "Construction Costs in Kenya: 2024 Price Guide for Homeowners",
      "construction-costs-kenya-2024-guide",
      ["construction cost Kenya", "building cost per square metre Nairobi", "house construction cost Kenya", "construction prices 2024", "building budget Kenya"],
      "What construction costs per m² in Kenya — foundations, structure, finishes and the factors that swing your budget most."
    ),
    description: `
      <p>The number-one question every Kenyan homeowner asks: what will it cost? The honest answer is a range — because cost per square metre varies more by specification than by location.</p>
      <h2>Typical ranges (2024)</h2>
      <ul>
        <li><strong>Standard residential:</strong> KES 45,000–70,000/m² depending on spec.</li>
        <li><strong>Mid-range:</strong> KES 70,000–110,000/m².</li>
        <li><strong>High-end:</strong> KES 110,000+/m² with premium finishes.</li>
      </ul>
      <h2>What drives cost most</h2>
      <p>Foundation type (black cotton soils need deeper foundations), structure (prestressed vs conventional slabs), roof complexity, and finish level. A simple rectangular plan costs 15–20% less per m² than a complex one at the same spec.</p>
      <p>Material prices track <a href="https://www.knbs.or.ke/" target="_blank" rel="noopener noreferrer">KNBS</a> indices and cement/steel market prices — get a current quote, not a 2020 number.</p>
      <p>Joric Builders provides detailed estimates per project. See our <a href="/services">services</a> and <a href="/projects">portfolio</a>.</p>
    `,
  },
  {
    title: "Sustainable Building in Kenya: Practical Steps for Homeowners",
    slug: "sustainable-building-kenya-homeowners",
    summary:
      "Solar, rainwater harvesting, passive cooling and material choices — how to build greener without breaking your budget.",
    excerpt:
      "Green building isn't a luxury — solar, rainwater and smart orientation save money from day one. Practical steps for Kenyan homes.",
    readingTime: 7,
    categorySlug: "industry-news",
    authorName: "Joric Builders Sustainability",
    coverImage: "/images/services/modern-apartment-design/modern-apartment-design-3.webp",
    coverImageAlt: "Sustainable apartment building design",
    gallery: [
      img("modern-apartment-design", "modern-apartment-design-3.webp", "Sustainable design", "Sustainable building design", 1),
      img("modern-apartment-design", "modern-apartment-design-2.webp", "Energy efficient interior", "Energy efficient apartment interior", 2),
    ],
    usefulLinks: [
      { label: "UNEP Sustainable Buildings", url: "https://www.unep.org/", description: "UN Environment Programme building guidance", isExternal: true, sortOrder: 1 },
      { label: "EPRA Solar Regulations", url: "https://www.epra.go.ke/", description: "Energy and Petroleum Regulatory Authority standards", isExternal: true, sortOrder: 2 },
      { label: "NEMA Environmental Compliance", url: "https://www.nema.go.ke/", description: "Environmental impact requirements", isExternal: true, sortOrder: 3 },
    ],
    seo: seoFor(
      "Sustainable Building in Kenya: Practical Steps for Homeowners",
      "sustainable-building-kenya-homeowners",
      ["sustainable building Kenya", "solar home Kenya", "rainwater harvesting Nairobi", "green building Kenya", "energy efficient house"],
      "Practical sustainable building for Kenyan homes — solar, rainwater, passive cooling and material choices that save money."
    ),
    description: `
      <p>Sustainable building in Kenya isn't about LEED certificates — it's about lower bills, longer life and less waste. The biggest wins are also the cheapest.</p>
      <h2>The high-impact moves</h2>
      <ul>
        <li><strong>Orientation:</strong> long axis east-west, main windows north — free cooling and light.</li>
        <li><strong>Solar:</strong> even a 1kW system cuts your electricity bill 60–80%; <a href="https://www.epra.go.ke/" target="_blank" rel="noopener noreferrer">EPRA</a>-approved installers qualify for net metering.</li>
        <li><strong>Rainwater:</strong> a 10,000L tank pays for itself in 2–3 years on Nairobi water bills.</li>
        <li><strong>Bio digester:</strong> cheaper to run than septic and produces usable effluent.</li>
        <li><strong>Materials:</strong> stabilized soil blocks and bamboo where appropriate cut cement use 30–50%.</li>
      </ul>
      <h2>What to skip</h2>
      <p>Imported "green" products with no local support. Stick to systems Kenyan technicians can actually repair.</p>
      <p>Standards guidance via <a href="https://www.unep.org/" target="_blank" rel="noopener noreferrer">UNEP</a>; compliance via <a href="https://www.nema.go.ke/" target="_blank" rel="noopener noreferrer">NEMA</a>.</p>
      <p>Joric Builders builds with sustainability in mind — see our <a href="/services">services</a>.</p>
    `,
  },
];

export const SEED_ARTICLE_COMMENTS: {
  articleSlug: string;
  authorName: string;
  authorEmail?: string;
  content: string;
}[] = [
  // Bio digesters
  { articleSlug: "bio-digesters-kenya-guide", authorName: "Mary Wanjiku", content: "Very helpful — we are planning a bio digester for our Karen plot. Does the effluent need a soak-away or can it go straight to the garden?" },
  { articleSlug: "bio-digesters-kenya-guide", authorName: "Peter Otieno", content: "We installed one last year and have not needed to pump once. Great article." },
  { articleSlug: "bio-digesters-kenya-guide", authorName: "Faith Achieng", content: "What size do I need for a 6-bedroom house with staff quarters?" },
  // Materials supply
  { articleSlug: "sourcing-construction-materials-kenya", authorName: "James Mwangi", content: "The cement date check saved me from a bad batch last month. Thank you." },
  { articleSlug: "sourcing-construction-materials-kenya", authorName: "Lucy Njeri", content: "Can you recommend suppliers for quality floor tiles?" },
  // Cabros
  { articleSlug: "cabros-pavers-compound-wall-guide", authorName: "Samuel Kiprop", content: "Pavers for our driveway were the best decision — still look new after 3 years." },
  { articleSlug: "cabros-pavers-compound-wall-guide", authorName: "Ruth Muthoni", content: "How much does a cabro wall cost per linear metre roughly?" },
  // Fiber mesh
  { articleSlug: "concrete-fiber-mesh-vs-steel-mesh", authorName: "Daniel Barasa", content: "We used fiber mesh on our warehouse slab — zero cracks after 2 years. Steel mesh would have rusted." },
  { articleSlug: "concrete-fiber-mesh-vs-steel-mesh", authorName: "Agnes Chebet", content: "Does fiber mesh work for suspended slabs or only ground floors?" },
  // Concrete poles
  { articleSlug: "concrete-poles-vs-wooden-poles", authorName: "Grace Auma", content: "Switched to concrete poles for our boundary — no more termite worries." },
  { articleSlug: "concrete-poles-vs-wooden-poles", authorName: "Moses Kilonzo", content: "What diameter poles do I need for a 200m boundary wall?" },
  // Interior finishing
  { articleSlug: "interior-finishing-guide-kenya", authorName: "Kevin Maina", content: "The curing point is so important — our previous contractor skipped it and the paint peeled in 8 months." },
  { articleSlug: "interior-finishing-guide-kenya", authorName: "Sarah Moraa", content: "How long should I wait after plastering before tiling the bathroom?" },
  // Mansion design
  { articleSlug: "mansion-design-kenya-architectural-brief", authorName: "Dr. Elizabeth Njoroge", content: "Wish I had read this before briefing our architect — we changed the kitchen layout 3 times." },
  { articleSlug: "mansion-design-kenya-architectural-brief", authorName: "Henry Ochieng", content: "What budget band should we give the architect for a 6-bedroom in Karen?" },
  // Apartments
  { articleSlug: "modern-apartment-design-nairobi", authorName: "Njeri Kamau", content: "Built-in storage is a game changer — our 80sqm apartment feels like 120." },
  // Prestressed
  { articleSlug: "prestressed-beams-blocks-slab-guide", authorName: "Paul Mutua", content: "Our apartment block went up in 3 weeks with prestressed slabs. Game changer for speed." },
  { articleSlug: "prestressed-beams-blocks-slab-guide", authorName: "Caroline Atieno", content: "Can prestressed beams be used for a swimming pool surround or just floor slabs?" },
  // Roofing
  { articleSlug: "roofing-materials-kenya-guide", authorName: "Joseph Karanja", content: "Switched from mabati to stone-coated — the noise difference in rain is huge." },
  { articleSlug: "roofing-materials-kenya-guide", authorName: "Millicent Wairimu", content: "How do I know if my roof trusses can handle stone-coated tiles? They're heavier." },
  // Pools/septics/boreholes
  { articleSlug: "swimming-pools-septics-boreholes-planning", authorName: "Alex Kiptoo", content: "Drilled our borehole before building — best decision ever. Water table was deeper than expected." },
  { articleSlug: "swimming-pools-septics-boreholes-planning", authorName: "Brenda Moraa", content: "How far should the soak-away be from the borehole? We are on a small plot." },
  // T-beams
  { articleSlug: "t-beams-explained-sizing-installation", authorName: "George Odhiambo", content: "The bearing length point is crucial — our contractor set them too short and we had to redo." },
  { articleSlug: "t-beams-explained-sizing-installation", authorName: "Esther Nyambura", content: "Can T-beams be left exposed as a design feature or must they be covered?" },
  // Terrazzo
  { articleSlug: "terrazzo-vs-epoxy-flooring-kenya", authorName: "Felix Mwangi", content: "Epoxy terrazzo in our hotel lobby — guests always ask about it. Worth every shilling." },
  { articleSlug: "terrazzo-vs-epoxy-flooring-kenya", authorName: "Catherine Wanjiru", content: "Is epoxy terrazzo suitable for a home kitchen or only commercial spaces?" },
  // Wall panels
  { articleSlug: "wall-panels-interior-finish-kenya", authorName: "Ronald Ouma", content: "PVC panels in our bathrooms — installed in 2 days vs 2 weeks for tiles. Excellent." },
  { articleSlug: "wall-panels-interior-finish-kenya", authorName: "Lydia Chepkemoi", content: "Do fibre-cement panels work for external boundary walls too?" },
  // NCA
  { articleSlug: "kenya-building-codes-nca-registration", authorName: "Patrick Njoroge", content: "Checked our contractor on the NCA portal — turned out they were grade 4 not grade 6 as claimed." },
  { articleSlug: "kenya-building-codes-nca-registration", authorName: "Josephine Akinyi", content: "What happens if you build without approved plans in Kenya?" },
  // Costs
  { articleSlug: "construction-costs-kenya-2024-guide", authorName: "David Kimani", content: "Our house came in at KES 62,000/m² — mid-range spec in Kiambu. Accurate guide." },
  { articleSlug: "construction-costs-kenya-2024-guide", authorName: "Rose Atieno", content: "How much extra for a basement or extra storey?" },
  // Sustainable
  { articleSlug: "sustainable-building-kenya-homeowners", authorName: "James Mwangi", content: "Installed solar last year — cutting my KPLC bill by 70%. The payback was faster than expected." },
  { articleSlug: "sustainable-building-kenya-homeowners", authorName: "Naomi Jepkemoi", content: "Does rainwater harvesting require NEMA approval or just county approval?" },
];

const stripHtml = (html: string) =>
  html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const abs = (url?: string) =>
  !url ? undefined : url.startsWith("http") ? url : `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;

export function buildArticleJsonLd(
  a: SeedArticle,
  categoryName: string,
  allArticles: { title: string; slug: string }[],
  publishedAt: number
): string {
  const pageUrl = `${SITE_URL}/articles/${a.slug}`;
  const keywords = a.seo.keywords;
  const plainDesc = stripHtml(a.description) || a.summary;

  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description:
      "Premier commercial and residential construction, architectural designs, and project consultancy in Kenya.",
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
    sameAs: [
      "https://www.facebook.com/joricbuilders",
      "https://www.instagram.com/joricbuilders",
      "https://www.linkedin.com/company/joricbuilders",
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const article: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline: a.title,
    description: plainDesc.slice(0, 300),
    url: pageUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    image: abs(a.coverImage) ? [abs(a.coverImage)] : undefined,
    author: { "@type": "Person", name: a.authorName },
    publisher: { "@id": `${SITE_URL}/#organization` },
    datePublished: new Date(publishedAt).toISOString(),
    dateModified: new Date(publishedAt).toISOString(),
    keywords: keywords.join(", "),
    articleSection: categoryName,
    inLanguage: "en-KE",
    isAccessibleForFree: true,
  };

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl,
    url: pageUrl,
    name: a.seo.metaTitle,
    description: a.seo.metaDescription,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${pageUrl}#article` },
    primaryImageOfPage: abs(a.coverImage),
  };

  const blocks: Record<string, unknown>[] = [org, website, article, webPage];

  if (allArticles.length) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${SITE_URL}/articles#itemlist`,
      name: "Joric Builders Articles",
      itemListElement: allArticles.map((art, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: art.title,
        url: `${SITE_URL}/articles/${art.slug}`,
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
        name: "Articles",
        item: `${SITE_URL}/articles`,
      },
      { "@type": "ListItem", position: 3, name: a.title, item: pageUrl },
    ],
  });

  return JSON.stringify(blocks, null, 2);
}
