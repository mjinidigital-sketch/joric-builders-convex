"use client";

import { Menu, X, Mail, Phone } from 'lucide-react'

import { useState, useEffect } from 'react'


const Facebook = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const Twitter = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const Instagram = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const Youtube = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
)

const TikTok = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
)

const Google = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 14c-.6 3.5-3.8 6-7.5 6A8 8 0 0 1 2 12c0-4.4 3.6-8 8-8 2 0 3.8.8 5.2 2l-2.8 2.8c-.6-.7-1.5-1.2-2.4-1.2-2.5 0-4.6 2-4.6 4.5S7.5 16.5 10 16.5c2 0 3.7-1.3 4.3-3H10v-3.5h7.5v4z" />
  </svg>
)



export default function Topbar(){

    const [isScrolled, setIsScrolled] = useState(false) 
    useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      // Only hide if scrolled more than, say, 50px or when scrolling up
      // Here we'll just hide if scrolled at all for simplicity, 
      // or you can make it more complex
      if (scrollTop > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

    return(
          <div
        className={`container max-w-full bg-primary text-white transition-all duration-300 overflow-hidden relative z-0 ${isScrolled ? 'h-0 opacity-0' : 'h-10 opacity-100'
          }`}
      >
        <div className="mx-auto h-full flex justify-between items-center text-xs">
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="mailto:info@joricbuilders.co.ke" className="flex items-center gap-1.5 hover:text-gray-200 transition-colors">
              <Mail size={14} />
              <span className="hidden sm:inline">info@joricbuilders.co.ke</span>
            </a>
            <a href="tel:+254745114480" className="flex items-center gap-1.5 hover:text-gray-200 transition-colors">
              <Phone size={14} />
              <span>+254 745 114 480</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/joricbuilders/" className="hover:text-gray-200 transition-colors" aria-label="Facebook">
              <Facebook size={14} />
            </a>
            <a href="#" className="hover:text-gray-200 transition-colors" aria-label="Twitter">
              <Twitter size={14} />
            </a>
            <a href="https://www.instagram.com/joricbuilders/" className="hover:text-gray-200 transition-colors" aria-label="Instagram">
              <Instagram size={14} />
            </a>
            <a href="https://www.tiktok.com/@joricbuilders?_r=1&_t=ZS-96KHaWUt9kb" className="hover:text-gray-200 transition-colors" aria-label="TikTok">
              <TikTok size={14} />
            </a>
            <a href="https://www.youtube.com/channel/UCrVT6srfS2PgS-d62_xDF_Q/about" className="hover:text-gray-200 transition-colors" aria-label="YouTube">
              <Youtube size={14} />
            </a>
            <a href="https://www.youtube.com/channel/UCrVT6srfS2PgS-d62_xDF_Q/about" className="hover:text-gray-200 transition-colors" aria-label="Google">
              <Google size={14} />
            </a>
          </div>
        </div>
      </div>
    )
}