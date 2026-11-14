  "use client";

import {
  CheckCircle,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ServiceFeature } from "./service-types";

interface ServiceFeaturesProps {
  features?: ServiceFeature[];
  serviceTitle: string;
}

const defaultIcons = [ShieldCheck, Zap, Layers, Cpu, Wrench, Sparkles];

const featureColors = [
  "bg-blue-500/10 text-blue-600",
  "bg-green-500/10 text-green-600",
  "bg-purple-500/10 text-purple-600",
  "bg-orange-500/10 text-orange-600",
  "bg-pink-500/10 text-pink-600",
  "bg-yellow-500/10 text-yellow-600",
  "bg-cyan-500/10 text-cyan-600",
  "bg-indigo-500/10 text-indigo-600",
  "bg-rose-500/10 text-rose-600",
  "bg-emerald-500/10 text-emerald-600",
  "bg-violet-500/10 text-violet-600",
  "bg-amber-500/10 text-amber-600",
];

export function ServiceFeatures({ features, serviceTitle }: ServiceFeaturesProps) {
  // If no features provided in the database, provide meaningful construction-grade default features
  const displayFeatures: ServiceFeature[] =
    features && features.length > 0
      ? [...features].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      : [
          {
            title: "KEBS & NCA Standard Compliance",
            description: "Strict adherence to Kenyan building codes, structural engineering parameters, and material certifications.",
          },
          {
            title: "Turnkey Execution & Delivery",
            description: "Complete management from soil and structural assessment to manufacturing, installation, and final sign-off.",
          },
          {
            title: "Cost & Material Efficiency",
            description: "Engineered solutions optimized to minimize site wastage, cut project timelines, and deliver predictable budgets.",
          },
          {
            title: "Durable & Weather-Tested",
            description: "Built using high-performance concrete mixes and durable finishes engineered for extreme environmental durability.",
          },
        ];

  return (
    <section className="py-16 sm:py-20 bg-accent/10 border-b border-border/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <Badge variant="outline" className="mb-3 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary border-primary/20 bg-primary/5">
            Key Capabilities & Engineering
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Why Choose Our {serviceTitle} Solution
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Every project is engineered with high precision, superior structural integrity, and dedicated quality assurance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayFeatures.map((feature, index) => {
            const IconComponent = defaultIcons[index % defaultIcons.length];

            return (
              <Card
                key={feature.title || index}
                className="group rounded-md p-0 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <CardContent className="space-y-4 p-6">
                  {/* Icon */}
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-md",
                      featureColors[index % featureColors.length]
                    )}
                  >
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Feature Title & Description */}
                  <div className="space-y-2">
                    <h3 className="group-hover:text-primary font-bold transition-colors">
                      {feature.title}
                    </h3>
                    {feature.description && (
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    )}
                  </div>

                  {/* Micro checkmark bullet */}
                  <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                    <CheckCircle className="size-3.5" />
                    <span>Verified Construction Standard</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
