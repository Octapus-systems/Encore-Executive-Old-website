"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { SITE_INFO, type NavMenuItem } from "@/data/site-content";
import { resolveMediaUrl } from "@/lib/wordpress";

interface SiteHeaderProps {
  desktopMenu: NavMenuItem[];
  mobileMenu: NavMenuItem[];
}

export function SiteHeader({ desktopMenu, mobileMenu }: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const logoSrc = resolveMediaUrl(SITE_INFO.logoPath);

  const isActive = (url: string) => {
    const cleanUrl = url.split("#")[0];
    if (cleanUrl === "/") return pathname === "/";
    return pathname === cleanUrl || pathname.startsWith(cleanUrl);
  };

  return (
    <header className="relative z-[99] w-full">
      {/* Mobile-only top phone bar (#e99c195) */}
      <div className="flex justify-end bg-[#121212] py-[5px] md:hidden">
        <a
          href={SITE_INFO.phoneHref}
          className="ee-font-lora mt-[20px] mr-[20px] mb-[10px] ml-[20px] text-[20px] font-semibold leading-[1] text-[#606060] transition-colors hover:text-[#EE7023]"
        >
          {SITE_INFO.phoneDisplay}
        </a>
      </div>

      {/* Main navigation bar (#495f3de: boxed e-con, 4% outer padding desktop/laptop, 3% tablet/mobile; inner max-w 1600px) */}
      <div className="ee-header-outer">
        <div className="ee-header-inner">
          {/* Logo (#1f58ab7) */}
          <div className="ee-header-logo-wrap">
            <Link href="/" className="inline-block max-w-full align-middle">
              <Image
                src={logoSrc}
                alt="Encore Executive Travel"
                width={620}
                height={84}
                priority
                className="ee-header-logo-img"
              />
            </Link>
          </div>

          {/* Desktop Nav Menu (#4dd6aa3) */}
          <nav aria-label="Primary Navigation" className="ee-header-nav-wrap">
            <ul className="ee-header-nav-list">
              {desktopMenu.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const active = isActive(item.url);

                return (
                  <li key={item.id} className="group relative">
                    <Link
                      href={item.url}
                      data-active={active}
                      className={`ee-nav-link ee-font-poppins inline-flex items-center whitespace-nowrap py-[13px] text-[16px] font-semibold leading-[1.2em] transition-colors ${
                        active
                          ? "text-[#D16527]"
                          : "text-[#EDEDED] hover:text-[#D16527]"
                      }`}
                    >
                      <span>{item.title}</span>
                      {hasChildren && (
                        <span className="-my-[10px] flex items-center py-[10px] pl-[10px]">
                          <ChevronDown className="h-[1em] w-[1em]" />
                        </span>
                      )}
                    </Link>

                    {hasChildren && (
                      <div className="invisible absolute left-0 top-full pt-[15px] opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                        <ul className="min-w-[260px] border-2 border-[#242424] bg-[#121212] shadow-xl">
                          {item.children!.map((child, idx) => (
                            <li
                              key={child.id}
                              className={
                                idx < item.children!.length - 1
                                  ? "border-b-2 border-[#242424]"
                                  : ""
                              }
                            >
                              <Link
                                href={child.url}
                                className="ee-font-lora block whitespace-nowrap px-[20px] py-[15px] text-[14px] font-semibold leading-[1.3em] text-[#EDEDED] transition-colors hover:bg-[#D16527] hover:text-[#EDEDED]"
                              >
                                {child.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA + Facebook (#052798a) */}
          <div className="ee-header-cta-wrap">
            <Link
              href="/enquire/"
              className="ee-font-poppins inline-block shrink-0 whitespace-nowrap border-b-2 border-[#121212] bg-[#EE7023] px-[36px] py-[14.5px] text-[14px] font-semibold uppercase leading-[16px] tracking-[1.1px] text-white transition-colors hover:border-[#EE7023] hover:bg-white hover:text-[#EE7023]"
            >
              Enquire
            </Link>

            <a
              href={SITE_INFO.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Encore Executive Travel on Facebook"
              className="ee-header-fb text-white transition-colors hover:text-[#EE7023]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 320 512"
                className="block h-[32px] w-auto fill-current"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
              </svg>
            </a>
          </div>

          {/* Tablet/Mobile Hamburger Toggle (#434af93) */}
          <div className="ee-header-toggle-wrap">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="ml-auto inline-flex items-center justify-center rounded-[3px] bg-[#121212] p-[8px] text-[#EE7023]"
            >
              {mobileOpen ? (
                <X className="h-[30px] w-[30px] max-md:h-[32px] max-md:w-[32px]" />
              ) : (
                <Menu className="h-[30px] w-[30px] max-md:h-[32px] max-md:w-[32px]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#242424] bg-[#121212] min-[1025px]:hidden">
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-[1600px]">
            <ul className="flex flex-col border-2 border-[#242424]">
              {mobileMenu.map((item, idx) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const active = isActive(item.url);

                return (
                  <li
                    key={item.id}
                    className={
                      idx < mobileMenu.length - 1
                        ? "border-b-2 border-[#242424]"
                        : ""
                    }
                  >
                    {hasChildren ? (
                      <div>
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.url}
                            onClick={() => setMobileOpen(false)}
                            className={`ee-font-poppins flex-1 px-[20px] py-[22px] text-[17px] font-semibold transition-colors ${
                              active
                                ? "bg-[#D16527] text-[#EDEDED]"
                                : "text-[#EDEDED] hover:bg-[#D16527]"
                            }`}
                          >
                            {item.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((p) => !p)}
                            aria-label="Toggle Services Submenu"
                            className="px-[20px] py-[22px] text-[#EDEDED] hover:text-[#EE7023]"
                          >
                            <ChevronDown
                              className={`h-5 w-5 transition-transform ${
                                mobileServicesOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>
                        {mobileServicesOpen && (
                          <ul className="border-t-2 border-[#242424] bg-[#161616]">
                            {item.children!.map((child, cIdx) => (
                              <li
                                key={child.id}
                                className={
                                  cIdx < item.children!.length - 1
                                    ? "border-b border-[#242424]"
                                    : ""
                                }
                              >
                                <Link
                                  href={child.url}
                                  onClick={() => setMobileOpen(false)}
                                  className="ee-font-poppins block px-[32px] py-[18px] text-[15px] font-semibold text-[#EDEDED] transition-colors hover:bg-[#D16527]"
                                >
                                  {child.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.url}
                        onClick={() => setMobileOpen(false)}
                        className={`ee-font-poppins block px-[20px] py-[22px] text-[17px] font-semibold transition-colors ${
                          active
                            ? "bg-[#D16527] text-[#EDEDED]"
                            : "text-[#EDEDED] hover:bg-[#D16527]"
                        }`}
                      >
                        {item.title}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
