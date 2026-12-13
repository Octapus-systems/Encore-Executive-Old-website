import type { Metadata } from "next";
import { PRIVACY_POLICY_HTML } from "@/data/site-content";
import { getWpPageBySlug } from "@/lib/wordpress";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { JsonLdSchema } from "@/components/JsonLdSchema";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const wpPage = await getWpPageBySlug("privacy-policy");
  return buildPageMetadata({
    path: "/privacy-policy/",
    wpPage,
    fallbackTitle: "Privacy Policy - Encore Executive Travel",
    fallbackDescription:
      "Privacy Policy for Encore Executive Travel Ltd.",
  });
}

export default async function PrivacyPolicyPage() {
  const wpPage = await getWpPageBySlug("privacy-policy");
  const contentHtml = wpPage?.contentHtml?.trim()
    ? wpPage.contentHtml
    : PRIVACY_POLICY_HTML;

  return (
    <>
      <JsonLdSchema schema={wpPage?.yoastHeadJson?.schema} />
      <PageBanner title="Privacy Policy" />

      <section className="w-full bg-[#EDEDED] px-[20px] py-[60px] md:py-[80px] xl:pt-[120px] xl:pb-[100px]">
        <div className="mx-auto max-w-[1360px]">
          <div
            className="ee-privacy-content ee-font-lora text-[16px] leading-[1.7em] text-[#242424]"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </div>
      </section>
    </>
  );
}
