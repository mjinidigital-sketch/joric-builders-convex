import { Metadata } from "next";
import { ServicesCards } from "@/components/services-cards";

export const metadata: Metadata = {
  title: "Engineering & Construction Services | Joric Builders Kenya",
  description:
    "Explore Joric Builders' certified construction services across Kenya: bio-digesters, precast concrete beams & blocks, swimming pools, terrazzo flooring, architectural designs, and roofing systems.",
  keywords: [
    "construction services Kenya",
    "precast concrete Nairobi",
    "bio-digester installation Kenya",
    "architectural design Kenya",
    "swimming pool construction Kenya",
    "cabro paving contractors",
    "Joric Builders services",
  ],
  alternates: {
    canonical: "https://joricbuilders.co.ke/services",
  },
  openGraph: {
    title: "Construction & Engineering Services | Joric Builders Kenya",
    description:
      "Certified civil engineering, precast concrete products, and turnkey building solutions engineered to NCA and KEBS standards.",
    url: "https://joricbuilders.co.ke/services",
    siteName: "Joric Builders",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Joric Builders Services",
      },
    ],
    locale: "en_KE",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <ServicesCards
        title="Our Engineering & Construction Solutions"
        subtitle="Certified structural craftsmanship, durable precast materials, and innovative building technologies for residential, commercial, and industrial developments."
        showCategoryFilter={true}
        showSearch={true}
      />
    </main>
  );
}

