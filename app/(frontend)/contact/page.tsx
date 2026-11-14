import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact Us | Joric Builders Kenya",
  description:
    "Get in touch with Joric Builders for construction services, architectural designs, quotations, and consultation in Nairobi and across Kenya.",
};

export default function ContactPage() {
  return (
    <>
      {/* Google tag (gtag.js) event - Contact Us */}
      <Script id="google-ads-conversion-contact-us" strategy="afterInteractive">
        {`
          if (typeof window.gtag === 'function') {
            window.gtag('event', 'ads_conversion_Contact_Us_1', {});
          }
        `}
      </Script>

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="border-b border-border/60 bg-gradient-to-b from-primary/5 via-background to-background py-16 sm:py-20">
          <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <MessageSquare className="size-3.5" />
              Get In Touch
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Contact Joric Builders
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Ready to start your residential, commercial, or precast concrete project? Speak directly with our engineers, project managers, and quantity surveyors today.
            </p>
          </div>
        </section>

        {/* Contact Info & Details Grid */}
        <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Quick Contact Cards */}
            <div className="space-y-4">
              {/* Phone Card */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="size-6" />
                </div>
                <h3 className="text-base font-bold text-foreground">Phone & WhatsApp</h3>
                <p className="mt-1 text-xs text-muted-foreground">Monday to Saturday, 8:00 AM – 6:00 PM</p>
                <div className="mt-3 flex flex-col gap-1.5">
                  <a
                    href="tel:+254745114480"
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    +254 745 114 480
                  </a>
                  <a
                    href="https://wa.me/254745114480"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 hover:underline"
                  >
                    <MessageSquare className="size-3.5" /> Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Email Card */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-[#F88711]/10 text-[#F88711]">
                  <Mail className="size-6" />
                </div>
                <h3 className="text-base font-bold text-foreground">Email Inquiries</h3>
                <p className="mt-1 text-xs text-muted-foreground">Direct quotes, BOQ submissions & project briefs</p>
                <div className="mt-3">
                  <a
                    href="mailto:info@joricbuilders.co.ke"
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    info@joricbuilders.co.ke
                  </a>
                </div>
              </div>

              {/* Office Location Card */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                  <MapPin className="size-6" />
                </div>
                <h3 className="text-base font-bold text-foreground">Office & Yard</h3>
                <p className="mt-1 text-xs text-muted-foreground">Nairobi, Kenya</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Servicing projects throughout Nairobi, Kiambu, Machakos, Nakuru, and countrywide.
                </p>
              </div>

              {/* Working Hours Card */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600">
                  <Clock className="size-6" />
                </div>
                <h3 className="text-base font-bold text-foreground">Working Hours</h3>
                <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                  <li className="flex justify-between">
                    <span>Mon – Fri:</span>
                    <span className="font-semibold text-foreground">8:00 AM – 5:30 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday:</span>
                    <span className="font-semibold text-foreground">8:30 AM – 2:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday:</span>
                    <span className="font-semibold text-muted-foreground">Closed (Site Emergencies only)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Direct Consultation / Inquiry Form */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Send Us a Message or Request a Quote
              </h2>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Fill out the form below and an engineer will review your project scope and reply within 24 hours.
              </p>

              <form className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-foreground">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="e.g. John Kamau"
                      className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-foreground">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-foreground">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="e.g. +254 700 000 000"
                      className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-xs font-semibold text-foreground">
                      Service of Interest
                    </label>
                    <select
                      id="service"
                      className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                      defaultValue="general"
                    >
                      <option value="general">General Construction Inquiry</option>
                      <option value="architectural">Architectural & Structural Design</option>
                      <option value="precast">Precast Concrete (T-Beams, Poles, Slabs)</option>
                      <option value="residential">Residential House / Villa Construction</option>
                      <option value="commercial">Commercial Building Construction</option>
                      <option value="renovation">Renovation & Interior Fit-Outs</option>
                      <option value="boq">Bill of Quantities (BOQ) Review</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className="block text-xs font-semibold text-foreground">
                    Project Location
                  </label>
                  <input
                    id="location"
                    type="text"
                    placeholder="e.g. Karen, Nairobi / Ruiru, Kiambu"
                    className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-foreground">
                    Project Details / Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Describe your site, estimated plot size, timeline, or requirements..."
                    className="mt-1.5 w-full rounded-xl border border-border bg-background p-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    className="h-11 w-full sm:w-auto px-8 font-semibold shadow-md shadow-primary/15"
                  >
                    <Send className="mr-2 size-4" />
                    Send Inquiry
                  </Button>
                </div>
              </form>

              {/* Quality reassurance */}
              <div className="mt-8 grid gap-3 border-t border-border pt-6 sm:grid-cols-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  <span>NCA Registered Contractor</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  <span>Free Initial Site Assessment</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  <span>Transparent Pricing & Contracts</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
