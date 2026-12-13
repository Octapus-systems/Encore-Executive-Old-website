import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FLEET_BANNERS } from "@/data/site-content";
import { getWpPageBySlug, resolveMediaUrl } from "@/lib/wordpress";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { JsonLdSchema } from "@/components/JsonLdSchema";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const wpPage = await getWpPageBySlug("fleet");
  return buildPageMetadata({
    path: "/fleet/",
    wpPage,
    fallbackTitle: "Fleet - Encore Executive Travel",
    fallbackDescription:
      "Experience luxury and comfort with our Mercedes EQS+ and Mercedes V-Class chauffeur fleet.",
  });
}

export default async function FleetPage() {
  const wpPage = await getWpPageBySlug("fleet");

  return (
    <>
      <JsonLdSchema schema={wpPage?.yoastHeadJson?.schema} />
      <PageBanner title="fleet" />

      {/* Intro + Vehicle Anchor Buttons */}
      <section className="w-full bg-[#EDEDED] px-[20px] py-[60px] md:py-[80px] xl:pt-[120px] xl:pb-[100px]">
        <div className="mx-auto max-w-[1360px] text-center">
          <h2 className="ee-font-poppins pb-[20px] text-[30px] font-extralight uppercase leading-[1.1em] text-[#EE7023] md:text-[35px] xl:text-[42px]">
            Experience Luxury and Comfort with Our Premium Fleet
          </h2>

          <p className="ee-font-lora mx-auto mb-[30px] max-w-4xl text-[17px] font-normal leading-[1.4em] text-[#242424] md:text-[1.4em] md:leading-[2em]">
            At Encore Executive Travel, we believe that the journey is just as
            important as the destination. Our carefully selected fleet offer the
            perfect blend of comfort, style, and advanced technology, ensuring an
            exceptional travel experience every time.
          </p>

          <div className="flex flex-wrap justify-center gap-[20px]">
            {FLEET_BANNERS.map((vehicle) => (
              <a
                key={vehicle.id}
                href={`#${vehicle.id}`}
                className="ee-font-poppins inline-block border-2 border-[#EE7023] bg-[#EE7023] px-[30px] py-[15px] text-[15px] font-normal uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:bg-[#EDEDED] hover:text-[#EE7023] md:text-[16px]"
              >
                {vehicle.buttonLabel}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Vehicle Banners */}
      <section className="w-full bg-[#121212]">
        {FLEET_BANNERS.map((vehicle) => {
          const isImageLeft = vehicle.imageSide === "left";

          return (
            <div
              key={vehicle.id}
              id={vehicle.id}
              className="grid grid-cols-1 lg:grid-cols-2"
            >
              {/* Image Half */}
              <div
                className={`relative min-h-[340px] overflow-hidden md:min-h-[600px] lg:min-h-[610px] ${
                  isImageLeft
                    ? "order-1 lg:order-1 ee-animate-fade-in-left"
                    : "order-1 lg:order-2 ee-animate-fade-in-right"
                }`}
              >
                <Image
                  src={resolveMediaUrl(vehicle.imagePath)}
                  alt={vehicle.title}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#121212]"
                  style={{ opacity: vehicle.overlayOpacity }}
                />
              </div>

              {/* Text Half */}
              <div
                className={`flex flex-col justify-center bg-[#121212] px-[25px] py-[60px] md:px-[10%] md:py-[80px] ${
                  isImageLeft
                    ? "order-2 lg:order-2 lg:pl-[10%] lg:pr-[15%]"
                    : "order-2 lg:order-1 lg:pl-[22%] lg:pr-[10%]"
                }`}
              >
                <h2 className="ee-font-poppins text-[30px] font-light uppercase leading-[1.1em] text-[#EE7023] md:text-[35px] xl:text-[42px]">
                  {vehicle.title}
                </h2>
                <h3 className="ee-font-poppins mb-[20px] text-[24px] font-light uppercase leading-[1.2em] text-[#606060] md:text-[25px] xl:text-[29px]">
                  {vehicle.subtitle}
                </h3>

                <div
                  className="ee-dark-richtext ee-font-lora text-left text-[17px] font-normal leading-[1.9em] text-[#C6C6C6] md:leading-[1.5em]"
                  dangerouslySetInnerHTML={{ __html: vehicle.bodyHtml }}
                />

                <div className="pt-[20px]">
                  <Link
                    href="/enquire/"
                    className="ee-font-poppins inline-block border-2 border-[#EE7023] bg-transparent px-[30px] py-[15px] text-[15px] font-normal uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:bg-[#EE7023] md:text-[16px]"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
