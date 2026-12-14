"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { HeroSlide } from "@/data/site-content";
import { resolveMediaUrl } from "@/lib/wordpress";

interface HeroSlideshowProps {
  slides: HeroSlide[];
}

export function HeroSlideshow({ slides }: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative -mt-[90px] mb-[70px] overflow-hidden bg-[#121212] px-[10px] py-[200px] md:mb-[90px] md:px-[10px] md:py-[200px] lg:-mt-[100px] lg:mb-0 lg:px-[20px] lg:py-[300px] min-[1367px]:-mt-[80px]">
      {/* Slideshow with Ken Burns zoom-out effect */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {slides.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-[900ms] ease-in-out ${
                active ? "opacity-100 z-0" : "opacity-0 z-0"
              }`}
            >
              <Image
                src={resolveMediaUrl(slide.path)}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-center ${
                  active ? "ee-ken-burns-out" : ""
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Dark overlay (#121212 at 0.63 opacity, darken blend) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1]"
        style={{
          backgroundColor: "#121212",
          opacity: 0.63,
          mixBlendMode: "darken",
        }}
      />

      {/* Hero foreground content */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-[10px]">
        <div className="w-full md:w-full lg:w-[60%] min-[1367px]:w-[45.357%]">
          <h1 className="ee-font-poppins mb-[20px] text-[36px] font-extralight uppercase leading-[1.1em] tracking-[3px] text-[#EDEDED] md:text-[49px] md:leading-[1.1em]">
            Luxury Chauffeur Services
          </h1>

          <p className="ee-font-lora mb-[40px] pr-0 text-[17px] font-normal capitalize leading-[1.35em] text-[#C6C6C6] md:mr-[120px] lg:mr-0 min-[1367px]:pr-[30%]">
            Luxury, Reliability, and Personalised Service are at the heart of
            everything we do
          </p>

          <div className="flex flex-wrap items-center">
            <Link
              href="/about/"
              className="ee-font-poppins mr-[20px] mb-[20px] inline-block border-2 border-[#EE7023] bg-transparent px-[30px] py-[15px] text-[15px] font-normal uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:bg-[#EE7023] md:mb-0 md:text-[16px]"
            >
              Learn more
            </Link>

            <Link
              href="/enquire/"
              className="ee-font-poppins mr-[20px] inline-block border-2 border-transparent bg-[#EE7023] px-[30px] py-[15px] text-[15px] font-normal uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:border-[#EE7023] hover:bg-transparent md:text-[16px]"
            >
              MAKE AN ENQUIRY
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
