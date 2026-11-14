import { Card, CardContent } from "@/components/ui/card";
import {
  Heart,
  BarChart3,
  Lightbulb,
  HandHeart,
  Users2,
  Shield,
} from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Safety & Integrity",
    description:
      "We uphold strict safety standards, full regulatory compliance, and transparent pricing on every site.",
  },
  {
    icon: BarChart3,
    title: "Uncompromising Quality",
    description:
      "We build structures that last, combining durable materials with precision engineering from foundation to finish.",
  },
  {
    icon: Heart,
    title: "Client-Centered Delivery",
    description:
      "We listen to your vision and respect your timeline and budget, turning complex blueprints into reality.",
  },
  {
    icon: Lightbulb,
    title: "Modern Innovation",
    description:
      "We embrace modern building technologies and sustainable methods to shape Nairobi’s evolving skyline.",
  },
  {
    icon: Users2,
    title: "Strong Collaboration",
    description:
      "We work hand-in-hand with architects, engineers, subcontractors, and clients to ensure smooth project execution.",
  },  {
    icon: HandHeart,
    title: "Community & Sustainability",
    description:
      "We invest in local Kenyan talent and practice eco-conscious construction to uplift the communities where we build.",
  },
];


export default function Values() {
  return (
    <section className="container mx-auto space-y-8 py-24 max-w-7xl bg-accent/10">
      <div className="space-y-4 text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-black text-primary">Our <span className="text-accent">Core</span> Values</h2>
        <p className="text-muted-foreground mx-auto max-w-3xl text-lg">
          These principles guide everything we do, from how we develop our
          products to how we interact with our customers and each other.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {values.map((value) => (
          <Card key={value.title} className="border-l-primary border-l-4 p-0">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-accent/10 rounded-full p-3">
                  <value.icon className="text-accent h-6 w-6" />
                </div>
                <h3 className="text-lg md:text-xl font-bold">{value.title}</h3>
              </div>
              <p className="text-muted-foreground">{value.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="pt-8 text-center">
        <p className="text-muted-foreground mx-auto max-w-2xl">
          These values aren&apos;t just words on our website—they&apos;re lived
          every day by our team members and reflected in the work we deliver.
        </p>
      </div>
    </section>
  );
}
