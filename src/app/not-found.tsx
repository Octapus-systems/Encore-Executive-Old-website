import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] w-full items-center justify-center bg-[#121212] px-[20px] py-[100px] md:py-[200px]">
      <div className="mx-auto max-w-[1360px] text-center">
        <div className="mb-4 flex items-center justify-center gap-6 md:gap-16">
          <span className="ee-font-poppins text-[80px] font-bold uppercase leading-[1em] text-transparent [-webkit-text-stroke:2px_#606060] md:text-[140px]">
            4
          </span>
          <span className="ee-font-poppins text-[80px] font-bold uppercase leading-[1em] text-transparent [-webkit-text-stroke:2px_#606060] md:text-[140px]">
            0
          </span>
          <span className="ee-font-poppins text-[80px] font-bold uppercase leading-[1em] text-transparent [-webkit-text-stroke:2px_#606060] md:text-[140px]">
            4
          </span>
        </div>

        <h1 className="ee-font-poppins mb-4 text-[30px] font-light uppercase leading-[1.1em] text-[#EDEDED] md:text-[42px]">
          Page Not Found
        </h1>

        <p className="ee-font-lora mx-auto mb-8 max-w-xl text-[17px] font-normal leading-[1.6em] text-[#C6C6C6]">
          The page you are looking for might have been removed, had its name
          changed or is temporarily unavailable
        </p>

        <h5 className="ee-font-poppins text-[17px] font-bold uppercase tracking-wide md:text-[18px]">
          <Link
            href="/"
            className="text-[#EE7023] underline transition-colors hover:text-[#EDEDED]"
          >
            return to homepage
          </Link>
        </h5>
      </div>
    </section>
  );
}
