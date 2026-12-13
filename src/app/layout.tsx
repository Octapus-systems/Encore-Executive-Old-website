import type { Metadata } from "next";
import { Poppins, Lora, Chakra_Petch } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { CookieConsentAndAnalytics } from "@/components/CookieConsentAndAnalytics";
import { getSiteMenus, getSiteUrl, resolveMediaUrl } from "@/lib/wordpress";
import { SITE_INFO } from "@/data/site-content";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Home - Encore Executive Travel",
  description:
    "Luxury, reliability, and personalised service are at the heart of everything we do",
  icons: {
    icon: resolveMediaUrl(SITE_INFO.faviconPath),
    apple: resolveMediaUrl("/wp-content/uploads/2024/10/cropped-favicon-512x512-1.png"),
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const menus = await getSiteMenus();

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${lora.variable} ${chakraPetch.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#161616] text-[#EDEDED] antialiased">
        <SiteHeader
          desktopMenu={menus.header}
          mobileMenu={menus["header-mobile"]}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter
          servicesMenu={menus["services-footer"]}
          miscMenu={menus["misc-footer"]}
        />
        <WhatsAppWidget />
        <CookieConsentAndAnalytics />
      </body>
    </html>
  );
}
