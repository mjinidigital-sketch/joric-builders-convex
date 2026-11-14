"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  MessageSquare,
  Phone,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ServiceFaqItem } from "./service-types";

interface ServiceFaqProps {
  faqs?: ServiceFaqItem[];
  serviceTitle: string;
}

export function ServiceFaq({ faqs, serviceTitle }: ServiceFaqProps) {
  const displayFaqs: ServiceFaqItem[] =
    faqs && faqs.length > 0
      ? [...faqs].sort(
          (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
        )
      : [
          {
            question: `How do I request a site inspection for ${serviceTitle}?`,
            answer:
              "You can reach out through our contact form or phone line. Our structural engineering team will schedule a site visit anywhere across Kenya to assess soil, topography, and structural requirements.",
          },
          {
            question: "What are your payment terms and project milestones?",
            answer:
              "We provide structured, milestone-based payment schedules tied directly to deliverable verification. Detailed Bill of Quantities (BOQs) and contracts outline every phase prior to mobilization.",
          },
          {
            question: "Are your works and materials covered by warranty?",
            answer:
              "Yes. All materials supplied or manufactured by Joric Builders comply with KEBS standards, and our installations carry written structural workmanship warranties.",
          },
          {
            question: "Do you assist with county building permits and approvals?",
            answer:
              "Yes, our design and engineering team prepares certified architectural and structural drawings required for county approvals and National Construction Authority (NCA) project registration.",
          },
        ];

  return (
    <section className="border-b border-border bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto ">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mb-12 max-w-3xl sm:mb-14">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-9 items-center justify-center border border-primary/20 bg-primary/5 text-primary">
                <HelpCircle className="size-4" />
              </span>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Frequently Asked Questions
              </span>

              <span className="h-px w-12 bg-accent/50" />
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              <span className="text-primary">Questions About</span>{" "}
              <span className="text-accent">{serviceTitle}?</span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              Find answers to common questions about our services, engineering
              processes, project timelines, and execution.
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion className="w-full border-t border-border px-4 sm:px-6 lg:px-8">
            {displayFaqs.map((faq, index) => (
              <AccordionItem
                key={faq.question || index}
                value={`faq-${index}`}
                className="border-b border-border"
              >
                <AccordionTrigger
                  className={cn(
                    "group gap-5 py-6 text-left text-sm font-bold text-primary",
                    "hover:text-accent hover:no-underline cursor-pointer transition-colors",
                    "sm:text-base",
                    "[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-accent",
                    "[&>svg]:transition-transform",
                  )}
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <span className="pt-0.5 text-xs font-bold tabular-nums text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="leading-6 transition-colors group-hover:text-accent text-xl">
                      {faq.question}
                    </span>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="pb-6 pl-9 pr-4">
                  <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Contact CTA */}
          <div className="mt-14 border border-border bg-muted/30 p-6 sm:p-8">
            <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                  <MessageSquare className="size-5" />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                    Need More Information?
                  </p>

                  <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                    <span className="text-primary">Let&apos;s Discuss</span>{" "}
                    <span className="text-accent">Your Project.</span>
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                    Need custom project advice? Our technical team is ready
                    to discuss your requirements, drawings, and BOQ.
                  </p>
                </div>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href="tel:+254722000000"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full gap-2 rounded-md font-bold sm:w-auto border border-accent   bg-background/80 shadow-sm backdrop-blur-sm text-accent",
                  )}
                >
                  <Phone className="size-4 text-accent" />
                  Call Us
                </a>

                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "w-full gap-2 rounded-none font-bold sm:w-auto",
                  )}
                >
                  Contact Support
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Supporting Note */}
          <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
            <Phone className="size-3.5 text-accent" />
            <span>
              Prefer speaking directly?{" "}
              <a
                href="tel:+254722000000"
                className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-accent"
              >
                Talk to our team
              </a>
            </span>
            <ArrowUpRight className="size-3 text-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}