import { SITE_INFO } from "@/data/site-content";
import { resolveMediaUrl } from "@/lib/wordpress";

interface PageBannerProps {
  title: string;
}

export function PageBanner({ title }: PageBannerProps) {
  const bgUrl = resolveMediaUrl(SITE_INFO.breadcrumbBgPath);

  return (
    <section className="relative overflow-hidden bg-[#121212] px-[20px] py-[63px] md:px-[40px] md:py-[80px] lg:px-[10px] lg:py-[60px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-no-repeat opacity-40 mix-blend-lighten bg-[position:right_center] bg-cover md:bg-[length:696px_auto] lg:bg-[position:66%_50%] lg:bg-[length:34%_auto]"
        style={{
          backgroundImage: `url("${bgUrl}")`,
          filter: "brightness(99%) contrast(15%) saturate(102%) hue-rotate(320deg)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1360px]">
        <h1 className="ee-font-poppins text-[36px] font-light uppercase leading-[1.1em] text-[#EDEDED] md:text-[59px]">
          {title}
        </h1>
      </div>
    </section>
  );
}
