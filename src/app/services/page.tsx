import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SERVICES_BANNERS } from "@/data/site-content";
import { getWpPageBySlug, resolveMediaUrl } from "@/lib/wordpress";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { JsonLdSchema } from "@/components/JsonLdSchema";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const wpPage = await getWpPageBySlug("services");
  return buildPageMetadata({
    path: "/services/",
    wpPage,
    fallbackTitle: "Services - Encore Executive Travel",
    fallbackDescription:
      "At Encore Executive Travel, we offer airport transfers, wedding chauffeur, event chauffeur, corporate travel, and executive travel services.",
  });
}

export default async function ServicesPage() {
  const wpPage = await getWpPageBySlug("services");

  const row1 = [
    { label: "Airport Transfers", href: "#1" },
    { label: "Wedding Chauffeur", href: "#2" },
    { label: "Event Chauffeur", href: "#3" },
  ];
  const row2 = [
    { label: "Corporate Travel", href: "#4" },
    { label: "Executive Travel", href: "#5" },
  ];

  return (
    <>
      <JsonLdSchema schema={wpPage?.yoastHeadJson?.schema} />
      <PageBanner title="Services" />

      {/* Intro + Anchor Buttons */}
      <section className="w-full bg-[#EDEDED] px-[20px] py-[60px] md:py-[80px] xl:pt-[120px] xl:pb-[100px]">
        <div className="mx-auto max-w-[1360px] text-center">
          <h2 className="ee-font-poppins pb-[20px] text-[30px] font-extralight uppercase leading-[1.1em] text-[#EE7023] md:text-[35px] xl:text-[42px]">
            Chauffeur and Executive Travel Services
          </h2>

          <p className="ee-font-lora mx-auto mb-[30px] max-w-4xl text-[17px] font-normal leading-[1.4em] text-[#242424] md:text-[1.4em] md:leading-[2em]">
            At Encore Executive Travel, we offer a range of services designed to
            meet the diverse needs of our clients. Whether you require airport
            transfers, event transportation, or executive travel, our team is
            dedicated to providing a seamless and luxurious experience.
          </p>

          <div className="flex flex-col items-center gap-[20px]">
            <div className="flex flex-wrap justify-center gap-[20px]">
              {row1.map((btn) => (
                <a
                  key={btn.href}
                  href={btn.href}
                  className="ee-font-poppins inline-block border-2 border-[#EE7023] bg-[#EE7023] px-[30px] py-[15px] text-[15px] font-normal uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:bg-[#EDEDED] hover:text-[#EE7023] md:text-[16px]"
                >
                  {btn.label}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-[20px]">
              {row2.map((btn) => (
                <a
                  key={btn.href}
                  href={btn.href}
                  className="ee-font-poppins inline-block border-2 border-[#EE7023] bg-[#EE7023] px-[30px] py-[15px] text-[15px] font-normal uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:bg-[#EDEDED] hover:text-[#EE7023] md:text-[16px]"
                >
                  {btn.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5 Alternating Full-Width Service Banners */}
      <section className="w-full bg-[#121212]">
        {SERVICES_BANNERS.map((banner) => {
          const isImageLeft = banner.imageSide === "left";

          return (
            <div
              key={banner.id}
              id={banner.id}
              className="grid grid-cols-1 lg:grid-cols-2"
            >
              {/* Image Half */}
              <div
                className={`relative min-h-[300px] overflow-hidden md:min-h-[360px] lg:min-h-[610px] ${
                  isImageLeft
                    ? "order-1 lg:order-1 ee-animate-fade-in-left"
                    : "order-1 lg:order-2 ee-animate-fade-in-right"
                }`}
              >
                <Image
                  src={resolveMediaUrl(banner.imagePath)}
                  alt={banner.title}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#121212]"
                  style={{ opacity: banner.overlayOpacity }}
                />
              </div>

              {/* Text Half */}
              <div
                className={`flex flex-col justify-center bg-[#121212] px-[25px] py-[50px] md:px-[10%] md:py-[60px] ${
                  isImageLeft
                    ? "order-2 lg:order-2 lg:pl-[10%] lg:pr-[15%]"
                    : "order-2 lg:order-1 lg:pl-[22%] lg:pr-[10%]"
                }`}
              >
                <h2 className="ee-font-poppins mb-[20px] text-[30px] font-light uppercase leading-[1.1em] text-[#EE7023] md:text-[35px] xl:text-[42px]">
                  {banner.title}
                </h2>

                <div
                  className="ee-dark-richtext ee-font-lora text-left text-[17px] font-normal leading-[1.9em] text-[#C6C6C6] md:leading-[1.5em]"
                  dangerouslySetInnerHTML={{ __html: banner.bodyHtml }}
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
