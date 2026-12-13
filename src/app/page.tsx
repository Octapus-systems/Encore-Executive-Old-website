import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SquareCheck } from "lucide-react";
import {
  CLIENT_REVIEWS,
  EXPECT_ITEMS_COL_1,
  EXPECT_ITEMS_COL_2,
  HERO_SLIDES,
  HOME_SERVICE_CARDS,
} from "@/data/site-content";
import { getWpPageBySlug, resolveMediaUrl } from "@/lib/wordpress";
import { buildPageMetadata } from "@/lib/seo";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { JsonLdSchema } from "@/components/JsonLdSchema";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const wpPage = await getWpPageBySlug("home");
  return buildPageMetadata({
    path: "/",
    wpPage,
    fallbackTitle: "Home - Encore Executive Travel",
    fallbackDescription:
      "Luxury, reliability, and personalised service are at the heart of everything we do",
  });
}

export default async function HomePage() {
  const wpPage = await getWpPageBySlug("home");

  return (
    <>
      <JsonLdSchema schema={wpPage?.yoastHeadJson?.schema} />

      {/* 1. Hero Ken Burns Slideshow */}
      <HeroSlideshow slides={HERO_SLIDES} />

      {/* 2. About Us Header + Cards (#6b6c710b & #7d2b1049) */}
      <section className="w-full bg-[#EDEDED]">
        <div className="mx-auto max-w-[1360px] px-[20px] pt-[30px] lg:pt-[100px] xl:pt-[160px]">
          <div className="relative mb-[20px] md:mb-0">
            <h2 className="ee-font-poppins relative z-10 pb-0 text-[30px] font-extralight uppercase leading-[1.1em] text-[#EE7023] md:pb-[30px] md:text-[35px] xl:pb-[20px] xl:text-[42px]">
              ENCORE EXECUTIVE TRAVEL
            </h2>
            <p
              aria-hidden="true"
              className="ee-font-poppins ee-animate-fade-in-down pointer-events-none relative -top-[14px] left-[-1px] z-0 select-none text-[36px] font-bold uppercase leading-[1.1em] text-transparent [-webkit-text-stroke:2px_#DDDDDD] md:text-[50px]"
            >
              ABOUT US
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[30px] pb-[100px] lg:grid-cols-2 lg:gap-[40px] xl:pb-[60px]">
            {/* Left Card (#747a6470) */}
            <div className="border-2 border-[#C6C6C6] p-[30px] xl:p-[40px]">
              <div className="ee-font-lora text-[17px] font-normal leading-[34px] text-[#242424]">
                <p className="mb-[20px]">
                  With over a decade of experience in executive travel, we pride
                  ourselves on delivering a premium service that goes beyond
                  expectations. Our dedication to excellence is reflected in
                  every aspect of our business, from our meticulously maintained
                  fleet to our highly trained chauffeurs.
                </p>
                <p>
                  To learn more,{" "}
                  <Link
                    href="/about/"
                    className="text-[#606060] underline transition-colors hover:text-[#EE7023]"
                  >
                    click here
                  </Link>
                </p>
              </div>
            </div>

            {/* Right Card (#262e94c) */}
            <div className="border-2 border-[#606060] p-[30px] xl:p-[40px]">
              <h4 className="ee-font-poppins mb-[25px] text-[19px] font-normal uppercase leading-[1.2em] text-[#606060] md:text-[20px] xl:text-[23px]">
                WHAT TO EXPECT?
              </h4>

              <div className="grid grid-cols-1 gap-[20px] md:grid-cols-[55%_45%] md:gap-0">
                <ul className="flex flex-col gap-[12.5px] xl:gap-[7.5px]">
                  {EXPECT_ITEMS_COL_1.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <SquareCheck className="mt-1 h-[15px] w-[15px] shrink-0 text-[#C6C6C6]" />
                      <span className="ee-font-lora text-[17px] font-semibold leading-[1.35em] text-[#606060]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <ul className="flex flex-col gap-[12.5px] xl:gap-[7.5px]">
                  {EXPECT_ITEMS_COL_2.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <SquareCheck className="mt-1 h-[15px] w-[15px] shrink-0 text-[#C6C6C6]" />
                      <span className="ee-font-lora text-[17px] font-semibold leading-[1.35em] text-[#606060]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Enquire Now Form Section (#9bf150d & #a70cb93) */}
        <div className="mx-auto max-w-[800px] px-[20px] pt-[60px] pb-[160px] md:px-[30px] xl:px-0">
          <div className="bg-[#F8F8F8] p-[30px]">
            <h2 className="ee-font-poppins pb-[20px] text-center text-[30px] font-extralight uppercase leading-[1.1em] text-[#EE7023] md:pb-[30px] md:text-[35px] xl:pb-[20px] xl:text-[42px]">
              enquire now
            </h2>
            <EnquiryForm variant="home" />
          </div>
        </div>
      </section>

      {/* 4. Services Portrait Cards (#1b0c84c6 / premium-addon-person style3) */}
      <section className="w-full bg-[#121212]">
        <div className="flex w-full flex-wrap">
          {HOME_SERVICE_CARDS.map((card) => (
            <Link
              key={card.number}
              href={card.href}
              className="group relative block h-[400px] w-full overflow-hidden md:w-1/2 lg:h-[650px] lg:w-1/3"
            >
              <Image
                src={resolveMediaUrl(card.imagePath)}
                alt={card.alt}
                fill
                loading="eager"
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="object-cover object-center brightness-[0.7] transition-all duration-700 group-hover:brightness-[0.4]"
              />
              <div className="relative z-10 flex h-full flex-col justify-end p-[30px] lg:p-[40px]">
                <div className="bg-[#121212]/70 p-4 backdrop-blur-[1px] transition-colors duration-700">
                  <p className="ee-font-poppins text-[36px] font-light uppercase leading-[1.1em] text-[#EE7023] md:text-[59px]">
                    {card.number}
                  </p>
                  <h3 className="ee-font-poppins text-[24px] font-light uppercase leading-[1.2em] text-[#EDEDED] transition-colors group-hover:text-[#c9a34f] md:text-[25px] lg:text-[29px]">
                    {card.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. What Our Clients Say Carousel (#3b765b85) */}
      <ReviewsCarousel reviews={CLIENT_REVIEWS} />
    </>
  );
}
