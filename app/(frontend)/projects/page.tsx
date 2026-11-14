import { Metadata } from "next";
import { ProjectsCards } from "@/components/projects-cards";

export const metadata: Metadata = {
  title: "Construction Projects Portfolio | Joric Builders Kenya",
  description:
    "Explore completed construction projects by Joric Builders across Kenya — residential developments, commercial builds, institutional works, and infrastructure delivered to NCA and KEBS standards.",
  keywords: [
    "construction projects Kenya",
    "building projects Nairobi",
    "Joric Builders portfolio",
    "commercial construction Kenya",
    "residential construction Nairobi",
    "general contractor projects",
  ],
  alternates: {
    canonical: "https://joricbuilders.co.ke/projects",
  },
  openGraph: {
    title: "Construction Projects Portfolio | Joric Builders Kenya",
    description:
      "Completed building projects across Kenya — see the scope, scale, and quality of work delivered by Joric Builders.",
    url: "https://joricbuilders.co.ke/projects",
    siteName: "Joric Builders",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Joric Builders Projects",
      },
    ],
    locale: "en_KE",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background">
      <ProjectsCards
        title="Our Completed"
        subtitle="A portfolio of construction projects delivered across Kenya — residential, commercial, and institutional builds by the Joric Builders team."
        showCategoryFilter={true}
        showSearch={true}
      />
    </main>
  );
}
