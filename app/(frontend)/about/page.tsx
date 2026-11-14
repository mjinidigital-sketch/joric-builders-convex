import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  Award,
  Users,
  HardHat,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | Joric Builders Kenya",
  description:
    "Learn about Joric Builders — Kenya's premier building contractor, precast concrete manufacturer, and architectural engineering firm.",
};

export default function AboutPage() {
  return (
    <>
      {/* Google tag (gtag.js) event - About Us */}
      <Script id="google-ads-conversion-about-us" strategy="afterInteractive">
        {`
          if (typeof window.gtag === 'function') {
            window.gtag('event', 'ads_conversion_About_Us_1', {});
          }
        `}
      </Script>

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="border-b border-border/60 bg-gradient-to-b from-primary/5 via-background to-background py-16 sm:py-24">
          <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="size-3.5 text-[#F88711]" />
              Engineering Excellence
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl md:text-5xl">
              About Joric Builders
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Delivering enduring residential homes, commercial complexes, and advanced precast concrete structural solutions engineered to Kenyan and international standards.
            </p>
          </div>
        </section>

        {/* Story & Overview */}
        <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F88711]">Our Heritage & Vision</span>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                Building With Integrity, Precision, and Innovation
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Joric Builders was established to solve the common challenges of construction in Kenya: cost overruns, delayed handovers, and inconsistent material quality.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                We combine experienced registered civil engineers, architects, project supervisors, and quantity surveyors with modern manufacturing capabilities—including in-house precast concrete T-beams, prestressed slabs, and foundation cabros.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6">
                <div>
                  <p className="text-3xl font-black text-primary">100+</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">Projects Delivered</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-[#F88711]">100%</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">KEBS & NCA Compliant</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-foreground">Our Core Pillars</h3>
              <div className="mt-6 space-y-4">
                <div className="flex gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">Structural Rigor & Safety</h4>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Every concrete mix, steel reinforcement cage, and foundation footing is strictly engineered to resist seismic and soil variations.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#F88711]/10 text-[#F88711]">
                    <Award className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">Direct Precast Manufacturing</h4>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      We manufacture our own precast T-beams, prestressed blocks, and concrete poles, reducing cost and eliminating delays for our clients.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                    <Users className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">Transparent Client Reporting</h4>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Weekly site progress reports, milestone certification, and clear financial accounting from groundbreak to handover.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="border-t border-border bg-card py-16">
          <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Ready to Discuss Your Next Construction Project?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
              Whether you need full architectural plans, general contracting, or bulk precast materials, our team is ready to assist.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button
                render={<Link href="/contact" />}
                nativeButton={false}
                size="default"
                className="font-semibold"
              >
                Get in Touch With Us
                <ArrowRight className="ml-1.5 size-4" />
              </Button>
              <Button
                render={<Link href="/projects" />}
                nativeButton={false}
                variant="outline"
                size="default"
              >
                Browse Our Projects
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
