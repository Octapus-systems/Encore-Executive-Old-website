import type { Metadata } from "next";
import { getWpPageBySlug } from "@/lib/wordpress";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLdSchema } from "@/components/JsonLdSchema";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const wpPage = await getWpPageBySlug("enquire");
  return buildPageMetadata({
    path: "/enquire/",
    wpPage,
    fallbackTitle: "Enquire - Encore Executive Travel",
    fallbackDescription:
      "Make an enquiry for luxury chauffeur services, airport transfers, corporate travel, or event transport with Encore Executive Travel.",
  });
}

export default async function EnquirePage() {
  const wpPage = await getWpPageBySlug("enquire");

  return (
    <>
      <JsonLdSchema schema={wpPage?.yoastHeadJson?.schema} />
      <PageBanner title="enquire" />

      <section className="w-full bg-[#EDEDED] px-[20px] py-[60px] md:py-[80px] xl:pt-[120px] xl:pb-[100px]">
        <div className="mx-auto max-w-[1360px]">
          <div className="mx-auto max-w-[900px]">
            <EnquiryForm variant="enquire" />
          </div>
        </div>
      </section>
    </>
  );
}
