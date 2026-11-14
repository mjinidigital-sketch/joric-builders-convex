import Values from "@/components/blocks/marketing/about-sections/values";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Certifications from "@/components/Certification";
import CTA from "@/components/blocks/marketing/cta-sections/gradient-cta";
import ServicesCards from "@/components/services-cards";
import ProjectsCards from "@/components/projects-cards";
import { ArticlesCards } from "@/components/articles-cards";

export default function Home() {
  return (
   <>

   <Hero />   
   <WhyChooseUs />
   <Certifications />
   <ServicesCards />
   <Values />
   <ProjectsCards />
   <ArticlesCards />
   <Certifications />
   <CTA />
   </>
  );
}
