import type { Metadata } from "next";
import Link from "next/link";
import { getWpPageBySlug } from "@/lib/wordpress";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import { JsonLdSchema } from "@/components/JsonLdSchema";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const wpPage = await getWpPageBySlug("thank-you");
  return buildPageMetadata({
    path: "/thank-you/",
    wpPage,
    fallbackTitle: "Thank you - Encore Executive Travel",
    fallbackDescription:
      "Thank you for your enquiry with Encore Executive Travel.",
    noIndex: true,
  });
}

export default async function ThankYouPage() {
  const wpPage = await getWpPageBySlug("thank-you");

  return (
    <>
      <JsonLdSchema schema={wpPage?.yoastHeadJson?.schema} />
      <PageBanner title="Thank you" />

      <section className="w-full bg-[#EDEDED] px-[20px] py-[60px] md:py-[80px] xl:pt-[120px] xl:pb-[100px]">
        <div className="mx-auto max-w-[1360px] text-center">
          <h2 className="ee-font-poppins pb-[20px] text-[30px] font-extralight uppercase leading-[1.1em] text-[#EE7023] md:pb-[30px] md:text-[35px] xl:pb-[20px] xl:text-[42px]">
            Thank you for your enquiry
          </h2>

          <div className="ee-font-lora mx-auto max-w-4xl space-y-[20px] text-[1em] font-normal leading-[1.4em] text-[#242424] md:text-[1.2em] md:leading-[2em]">
            <p>
              We appreciate you reaching out to us. A member of our team will
              review your request and be in touch shortly to discuss your
              journey.
            </p>
            <p>
              Whether it&apos;s a corporate transfer, special occasion, or
              airport travel, we are committed to providing you with a
              first-class experience tailored to your needs. We look forward to
              serving you with the highest standard of comfort, discretion, and
              professionalism.
            </p>
          </div>

          <div className="mt-[30px] flex flex-wrap justify-center gap-[20px]">
            <Link
              href="/services/"
              className="ee-font-poppins inline-block border-2 border-[#EE7023] bg-[#EE7023] px-[30px] py-[15px] text-[15px] font-normal uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:bg-[#EDEDED] hover:text-[#EE7023] md:text-[16px]"
            >
              our services
            </Link>
            <Link
              href="/fleet/"
              className="ee-font-poppins inline-block border-2 border-[#EE7023] bg-[#EE7023] px-[30px] py-[15px] text-[15px] font-normal uppercase leading-[1.1em] text-[#EDEDED] transition-colors hover:bg-[#EDEDED] hover:text-[#EE7023] md:text-[16px]"
            >
              our fleet
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
