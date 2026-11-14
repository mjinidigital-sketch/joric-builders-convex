import React from "react";
import { Phone } from "lucide-react";
import ChatPopup from "./chat-popup";

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
  >
    <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.101-.476-.15-.677.15-.2.301-.777.978-.952 1.179-.175.201-.351.226-.652.075s-1.272-.469-2.424-1.496c-.896-.799-1.501-1.786-1.677-2.087-.175-.301-.019-.464.132-.614.135-.135.301-.351.451-.527.151-.175.201-.301.301-.501.101-.201.05-.376-.025-.527-.075-.15-.677-1.631-.928-2.233-.244-.585-.492-.506-.677-.515-.175-.009-.376-.009-.577-.009s-.527.075-.802.376c-.276.301-1.054 1.029-1.054 2.508 0 1.479 1.079 2.908 1.229 3.109.15.201 2.124 3.243 5.145 4.549.719.311 1.28.497 1.718.636.722.23 1.379.197 1.9.119.58-.088 1.78-.727 2.031-1.43.251-.702.251-1.304.175-1.43-.075-.125-.276-.201-.577-.351zM12.004 21.75c-1.75 0-3.415-.463-4.887-1.275l-.351-.194-3.633.953.97-3.543-.23-.365A9.704 9.704 0 0 1 2.25 12c0-5.376 4.374-9.75 9.754-9.75 5.379 0 9.75 4.374 9.75 9.75 0 5.376-4.371 9.75-9.75 9.75zm0-17.5c-4.273 0-7.75 3.477-7.75 7.75 0 1.492.425 2.898 1.18 4.098l.278.438-.61 2.228 2.28-.598.424.252a7.705 7.705 0 0 0 4.198 1.232c4.273 0 7.75-3.477 7.75-7.75 0-4.273-3.477-7.75-7.75-7.75z" />
  </svg>
);

const FloatingContact: React.FC = () => {
  return (
    <>
      {/* Chat popup — renders its own FAB at bottom-right */}
      <ChatPopup />

      {/* WhatsApp + Phone — fixed bottom-right stack above chat */}
      <div className="fixed bottom-18 right-6 z-30 flex flex-col gap-3 sm:right-6">
        {/* WhatsApp */}
        <a
          href="https://wa.me/254745114480"
          target="_blank"
          rel="noopener noreferrer"
          className="flex size-11 ring-4 ring-white/90 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
        >
          <WhatsAppIcon size={20} />
        </a>

        {/* Phone */}
        <a
          href="tel:+254745114480"
          className="flex size-11 ring-4 ring-white/90 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
          aria-label="Call us"
          title="Call us"
        >
          <Phone size={20} />
        </a>
      </div>
    </>
  );
};

export default FloatingContact;
