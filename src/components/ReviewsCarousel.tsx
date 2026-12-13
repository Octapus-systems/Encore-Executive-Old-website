"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import type { ReviewItem } from "@/data/site-content";

interface ReviewsCarouselProps {
  reviews: ReviewItem[];
}

export function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 768) {
        setPerView(1);
      } else if (window.innerWidth < 1280) {
        setPerView(2);
      } else {
        setPerView(3);
      }
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const maxIndex = Math.max(0, reviews.length - perView);
  const clampedStart = Math.min(startIndex, maxIndex);

  const goPrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const goNext = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const progressPct =
    maxIndex === 0 ? 100 : ((clampedStart + perView) / reviews.length) * 100;

  return (
    <section className="w-full bg-[#F3EBD9] px-[20px] py-[100px] md:px-[30px] lg:px-[40px] xl:px-[20px] xl:py-[160px]">
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-[30px] flex items-center justify-between gap-4">
          <h2 className="ee-font-poppins text-left text-[30px] font-light uppercase leading-[1.1em] text-[#606060] md:text-[35px] xl:text-[42px]">
            WHAT OUR CLIENTS SAY
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous review"
              className="flex h-10 w-10 items-center justify-center border border-[#C6C6C6] text-[#606060] transition-colors hover:border-[#EE7023] hover:text-[#EE7023]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next review"
              className="flex h-10 w-10 items-center justify-center border border-[#C6C6C6] text-[#606060] transition-colors hover:border-[#EE7023] hover:text-[#EE7023]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel viewport */}
        <div className="overflow-hidden">
          <div
            className="grid transition-transform duration-500 ease-out"
            style={{
              gridTemplateColumns: `repeat(${reviews.length}, calc((100% - ${
                (perView - 1) * 50
              }px) / ${perView}))`,
              gap: "50px",
              transform: `translateX(calc(-${clampedStart} * ((100% + 50px) / ${perView})))`,
            }}
          >
            {reviews.map((review) => (
              <article key={review.id} className="bg-[#F3EBD9]">
                {/* Header */}
                <div className="flex items-start justify-between border-b-2 border-[#C6C6C6] px-[20px] pt-[30px] pb-[15px]">
                  <div>
                    <h3 className="ee-font-poppins text-[17px] font-bold uppercase leading-[1.3em] text-[#606060] md:text-[18px]">
                      {review.name}
                    </h3>
                    <div className="my-1.5 flex items-center gap-[7px]">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-[14px] w-[14px] fill-[#ECCD39] text-[#ECCD39]"
                        />
                      ))}
                    </div>
                    <p className="ee-font-lora text-[14px] font-bold leading-[1.3em] text-[#B1B1B1]">
                      {review.title}
                    </p>
                  </div>
                  <Quote className="h-[22px] w-[22px] shrink-0 fill-[#EE7023] text-[#EE7023]" />
                </div>

                {/* Body */}
                <div className="px-[20px] pt-[15px] pb-[20px]">
                  <p className="ee-font-lora text-[17px] font-semibold leading-[1.8em] text-[#606060]">
                    {review.content}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Progressbar matching Elementor pagination=progressbar */}
        <div className="mt-6 h-[2px] w-full bg-[#C6C6C6]/50">
          <div
            className="h-full bg-[#EE7023] transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(15, progressPct))}%` }}
          />
        </div>
      </div>
    </section>
  );
}
