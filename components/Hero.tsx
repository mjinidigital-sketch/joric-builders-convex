"use client"

import { useState, useEffect } from 'react'
import { ArrowRight, Phone, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const carouselImages = [
  "/images/services/cabros-and-pavers/Cabros-and-pavers-1.webp",
  "/images/services/concrete-poles/concrete-poles-1.webp",
  "/NCA-CERT.webp",
  "/images/services/prestressed-beams-and-blocks/PRESTRESSED-BEAMS-AND-BLOCKS-1-a.webp",
  "/images/services/prestressed-beams-and-blocks/PRESTRESSED-BEAMS-AND-BLOCKS-1-c.webp",
  "/images/services/prestressed-beams-and-blocks/PRESTRESSED-BEAMS-AND-BLOCKS-1-d.webp",
  "/images/services/interior-finishing/interior-finishing-2.webp",
  "/images/services/roofing/roofing-1.webp",
  "/images/services/swimming-pools/swimming-pools-2.webp",
  "/images/services/wall-panels/wall-panels-1.webp",

]

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (

// Assuming carouselImages and states (currentImageIndex, setCurrentImageIndex) are managed in your parent wrapper or component state block.

  <section className="relative overflow-hidden bg-primary">
      <div className="relative mx-auto max-w-7xl px-4 md:px-8 lg:px-12 min-h-screen flex items-center">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
          
          {/* Left Content Column */}
          <div className="z-10 order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Let&apos;s Work on Your Next <span className="text-brand-accent">Construction</span> Project
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200">
              Joric Builders delivers premium residential, commercial,
              and industrial construction solutions across Kenya,
              combining modern technology, skilled craftsmanship,
              and exceptional project management.
            </p>

            {/* Call To Actions using rounded-sm */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/services"
                className="group inline-flex items-center justify-center rounded-sm bg-brand-accent px-8 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-brand-accent-dark hover:shadow-2xl"
              >
                Explore Services
                <ArrowRight
                  size={20}
                  className="ml-3 transition-transform duration-300 group-hover:translate-x-2"
                />
              </Link>

              <a
                href="tel:+254745114480"
                className="inline-flex items-center justify-center rounded-sm border border-white/20 bg-white/80 px-8 py-4 font-bold text-brand-primary backdrop-blur transition-all hover:bg-white hover:text-brand-primary-dark"
              >
                <Phone size={18} className="mr-2" />
                Call Us Today
              </a>
            </div>

            {/* Quality Anchors */}
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {[
                'Licensed Contractors',
                'Quality Guaranteed',
                'On-Time Delivery',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center text-sm font-medium text-slate-200"
                >
                  <CheckCircle2
                    size={18}
                    className="mr-2 text-brand-accent flex-shrink-0"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right Carousel & Metric Cards Column - 1/2 width layout across screen sizes */}
          <div className="relative order-1 lg:order-2 flex w-full items-center justify-center px-4 sm:px-8 lg:px-0">
            {/* Background glowing rings */}
            <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-brand-accent/10 via-transparent to-brand-primary-light/10 blur-3xl" />

            <div className="relative w-full max-w-[600px] lg:max-w-none">
              <div className="absolute -inset-4 rounded-sm bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary-dark opacity-20 blur-2xl" />

              {/* Main Carousel Container */}
              <div className="relative overflow-hidden rounded-sm border border-white/10 bg-white/5 p-2 sm:p-4 shadow-2xl backdrop-blur w-full">
                <div className="group relative flex items-center justify-center aspect-[5/4] w-full">
                  {carouselImages.map((src, index) => (
                    <Image
                      key={src}
                      src={src}
                      alt={`Joric Builders - Image ${index + 1}`}
                      fill
                      priority={index === 0}
                      className={`object-cover transition-opacity duration-1000 rounded-sm ${
                        index === currentImageIndex ? 'z-10 opacity-100' : 'z-0 opacity-0'
                      }`}
                    />
                  ))}

                  {/* Carousel Page Node Indicators */}
                  <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 space-x-2 opacity-100 lg:opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {carouselImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`h-1.5 transition-all duration-300 rounded-sm ${
                          index === currentImageIndex
                            ? 'w-6 bg-brand-accent'
                            : 'w-1.5 bg-white/50 hover:bg-white/80'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

         
              {/* Satisfaction Badge Floating Card */}
              <div className="absolute -right-4 sm:-right-8 bottom-4 sm:bottom-8 rounded-sm border border-white/10 bg-primary p-3 sm:p-5 text-white shadow-2xl z-20">
                <p className="text-xl sm:text-3xl font-black text-brand-accent">100%</p>
                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-brand-primary-light/90">
                  Client Satisfaction
                </p>
              </div>
              
            </div>
          </div>

        </div>
      </div>
    </section>
  )};
  