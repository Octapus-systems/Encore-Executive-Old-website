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
      <div className="flex justify-end bg-[#121212] py-[5px] px-[20px] md:hidden">
        <a
          href={SITE_INFO.phoneHref}
          className="ee-font-lora text-[20px] font-semibold text-[#C6C6C6] hover:text-[#EE7023] transition-colors py-[8px]"
        >
          {SITE_INFO.phoneDisplay}
        </a>
      </div>

      {/* Main navigation bar (#495f3de) */}
      <div className="mx-auto flex min-h-[80px] max-w-[1600px] items-center justify-between gap-[2%] px-[3%] lg:gap-[5%] lg:px-[4%]">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center py-[12px] md:py-[10px] lg:pl-[10px] max-md:mx-auto max-md:w-[255px] max-md:justify-center"
        >
          <Image
            src={logoSrc}
            alt="Encore Executive Travel"
            width={620}
            height={84}
            priority
            className="h-auto w-[255px] md:w-[363px] lg:w-[321px] object-contain"
          />
        </Link>

        {/* Desktop Nav Menu (#4dd6aa3) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center lg:pl-[40px] xl:pl-[120px]"
        >
          <ul className="flex items-center gap-[51px]">
            {desktopMenu.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const active = isActive(item.url);

              return (
                <li key={item.id} className="group relative">
                  <Link
                    href={item.url}
                    data-active={active}
                    className={`ee-nav-link ee-font-poppins inline-flex items-center gap-1.5 text-[16px] font-semibold leading-[1.2em] transition-colors ${
                      active
                        ? "text-[#D16527]"
                        : "text-[#EDEDED] hover:text-[#D16527]"
                    }`}
                  >
                    <span>{item.title}</span>
                    {hasChildren && <ChevronDown className="h-4 w-4" />}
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
                              className="ee-font-lora block px-[20px] py-[15px] text-[14px] font-semibold leading-[1.3em] text-[#EDEDED] transition-colors hover:bg-[#D16527] hover:text-[#EDEDED]"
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
        <div className="hidden md:flex items-center justify-end gap-[25px] pr-[10px]">
          <Link
            href="/enquire/"
            className="ee-font-poppins inline-block border-b-2 border-[#121212] bg-[#EE7023] px-[36px] py-[14.5px] text-[14px] font-semibold uppercase leading-[16px] tracking-[1.1px] text-white transition-colors hover:border-[#EE7023] hover:bg-white hover:text-[#EE7023]"
          >
            Enquire
          </Link>

          <a
            href={SITE_INFO.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Encore Executive Travel on Facebook"
            className="hidden xl:inline-flex items-center text-white transition-colors hover:text-[#EE7023]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 320 512"
              className="h-[32px] w-auto fill-current"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
            </svg>
          </a>
        </div>

        {/* Tablet/Mobile Hamburger Toggle (#434af93) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center bg-[#121212] p-2 text-[#EE7023] lg:hidden"
        >
          {mobileOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {/* Mobile / Tablet Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#242424] bg-[#121212] lg:hidden">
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
