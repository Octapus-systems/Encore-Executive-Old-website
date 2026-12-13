"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { SITE_INFO } from "@/data/site-content";

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[95] flex flex-col items-end gap-3">
      {open && (
        <div className="w-[290px] overflow-hidden rounded-lg border border-[#2a2a2a] bg-[#161616] shadow-2xl">
          <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
            <div>
              <p className="ee-font-poppins text-[14px] font-semibold">
                {SITE_INFO.name}
              </p>
              <p className="ee-font-lora text-[12px] text-white/85">
                Start Chat with:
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
          <div className="p-4">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-md border border-[#2a2a2a] bg-[#121212] p-3 text-[#EDEDED] transition-colors hover:border-[#25D366]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="ee-font-poppins text-[13px] font-semibold uppercase">
                  WhatsApp
                </p>
                <p className="ee-font-lora text-[12px] text-[#C6C6C6]">
                  Message us directly
                </p>
              </div>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="h-7 w-7 fill-current" />
      </button>
    </div>
  );
}
