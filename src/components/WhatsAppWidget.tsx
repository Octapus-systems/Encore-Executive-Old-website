"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { SITE_INFO } from "@/data/site-content";

function WhatsAppIcon({ className = "h-[32px] w-[32px]" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 35 35"
      className={className}
      fill="#FFFFFF"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M24.2,19.8c0,0,0,0.7-0.1,1.4c-0.2,0.7-1.4,1.4-2.3,1.4c-0.5,0.1-1.4,0.2-4-0.8c-3.4-1.4-5.6-4.7-5.7-4.7c0-0.2-1.2-1.6-1.2-3.2c0-1.4,0.9-2.3,1.2-2.6c0.2-0.3,0.7-0.5,1.2-0.5h0.3c0.2,0,0.5,0,0.7,0.5c0.2,0.7,1,2.1,1,2.3c0.1,0.1,0.1,0.5,0,0.5c-0.1,0.2-0.1,0.2-0.5,0.5c-0.1,0.1-0.2,0.2-0.5,0.5c-0.1,0.1-0.2,0.5-0.1,0.7c0.1,0.2,0.9,1.4,1.8,2.1c1.2,1.2,2.3,1.4,2.7,1.6c0.2,0.1,0.5,0.1,0.9-0.1c0.3-0.2,0.5-0.7,0.9-1.2c0.2-0.2,0.5-0.5,0.9-0.2c0.3,0.2,2.1,0.8,2.3,1.2C24,19.6,24.2,19.6,24.2,19.8z" />
      <path d="M17.6,5.5c-6.6,0-12,5.4-12,12c0,2.4,0.7,4.7,2.1,6.7l-1.8,5.1l-0.2,0.3L6,29.4l5.3-1.8c1.9,1.2,4,1.8,6.2,1.8c6.4,0,11.9-5.4,11.9-11.9C29.4,10.8,24,5.5,17.6,5.5z M17.6,27.7c-2.1,0-4-0.5-5.6-1.8l0,0l0,0l-0.3-0.1l0,0l0,0l-3.1,1l1-2.9l0,0l0,0l-0.2-0.3c-1.2-1.7-1.9-3.8-1.9-6c0-5.8,4.5-10.3,10.3-10.3c5.7,0,10.3,4.5,10.3,10.3C27.7,23.2,23.2,27.7,17.6,27.7z" />
    </svg>
  );
}

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-[25px] right-[20px] z-[9999] flex flex-col items-end gap-3">
      {open && (
        <div className="w-[320px] sm:w-[360px] overflow-hidden rounded-[10px] bg-white text-[#111] shadow-[0_12px_20px_0_rgba(0,0,0,0.2)]">
          <div className="relative flex items-center justify-between bg-[#1c6058] px-5 py-4 text-white">
            <div>
              <p className="text-[18px] font-bold leading-[1.4]">
                {SITE_INFO.name}
              </p>
              <p className="text-[14px] text-white/90">
                Typically replies within an hour
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp widget"
              className="rounded p-1 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="bg-[#f5f5f5] px-5 py-6">
            <div className="rounded-[8px] bg-white p-3 text-[14px] leading-[1.5] text-black shadow-sm">
              Hello! How can we help with your journey?
            </div>
          </div>
          <div className="bg-white px-5 py-5">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-[10px] bg-[#00e676] px-5 py-2.5 text-[14px] font-bold text-white transition-opacity hover:opacity-90"
            >
              <span>Start Chat with:</span>
              <WhatsAppIcon className="h-[26px] w-[26px]" />
            </a>
          </div>
        </div>
      )}

      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-3 hidden rounded-[6px] bg-black px-3 py-1 text-[14px] text-white opacity-0 transition-opacity group-hover:opacity-100 md:block">
          WhatsApp
        </span>
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-label="WhatsApp"
          className="flex h-[55px] w-[55px] cursor-pointer items-center justify-center rounded-full bg-[#4fce65] text-white shadow-[0_3px_12px_rgba(0,0,0,0.2)] transition-transform hover:scale-105"
        >
          {open ? (
            <X className="h-6 w-6 text-white" />
          ) : (
            <WhatsAppIcon className="h-[32px] w-[32px]" />
          )}
        </button>
      </div>
    </div>
  );
}
