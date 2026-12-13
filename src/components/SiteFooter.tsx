import Link from "next/link";
import Image from "next/image";
import { SITE_INFO, type NavMenuItem } from "@/data/site-content";
import { resolveMediaUrl } from "@/lib/wordpress";

interface SiteFooterProps {
  servicesMenu: NavMenuItem[];
  miscMenu: NavMenuItem[];
}

export function SiteFooter({ servicesMenu, miscMenu }: SiteFooterProps) {
  const logoSrc = resolveMediaUrl(SITE_INFO.logoPath);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#121212]">
      <div className="mx-auto max-w-[1360px] px-[20px] pt-[70px] pb-[70px] md:pt-[80px] md:pb-[60px] lg:pt-[100px] xl:pt-[160px] xl:pb-[120px]">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap">
          {/* Column 1: Logo, ethos, phone (#4447d2f1) */}
          <div className="w-full mb-[40px] md:mb-[40px] md:pr-[50px] lg:mb-0 lg:w-[45%] lg:pr-[40px]">
            <Link href="/" className="inline-block mb-[20px] lg:mb-[30px]">
              <Image
                src={logoSrc}
                alt="Encore Executive Travel"
                width={620}
                height={84}
                className="h-[45px] w-auto object-contain object-left"
              />
            </Link>

            <p className="ee-font-lora mb-[25px] text-[17px] font-semibold leading-[1.7em] text-[#C6C6C6]">
              {SITE_INFO.footerBlurb}
            </p>

            <p className="ee-font-lora mb-[10px] text-[14px] font-medium leading-[1.3em] text-[#C6C6C6]">
              Enquire now
            </p>

            <p className="ee-font-poppins text-[19px] font-bold uppercase leading-[1.2em] md:text-[20px] lg:text-[23px]">
              <a
                href={SITE_INFO.phoneHref}
                className="text-white transition-colors hover:text-[#EE7023]"
              >
                {SITE_INFO.phoneFooterDisplay}
              </a>
            </p>
          </div>

          {/* Column 2: Services Footer Menu (#43e61931) */}
          <div className="w-full mb-[20px] md:mb-0 md:w-1/2 lg:w-[27.166%]">
            <ul className="mt-[8px] flex flex-col gap-[20px] md:mt-[7px]">
              {servicesMenu.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.url}
                    className="ee-font-poppins inline-block text-[14px] font-semibold uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:text-[#EE7023] md:text-[16px]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Misc Footer Menu (#2f2ff80e) */}
          <div className="w-full md:w-1/2 lg:w-[27.5%]">
            <ul className="mt-[8px] flex flex-col gap-[20px] md:mt-[7px]">
              {miscMenu.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.url}
                    className="ee-font-poppins inline-block text-[14px] font-semibold uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:text-[#EE7023] md:text-[16px]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar (#b85571f) */}
      <div className="mx-auto max-w-[1360px] px-[20px] pb-[40px] lg:px-[40px] xl:px-[20px]">
        <p className="ee-font-lora mb-[10px] text-[14px] font-normal leading-[1.7em] md:leading-[1em] text-[#C6C6C6]">
          {SITE_INFO.companyRegistration}
        </p>
        <p className="ee-font-lora text-[14px] font-normal leading-[1.7em] md:leading-[1em] text-[#C6C6C6]">
          &copy; {currentYear}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
