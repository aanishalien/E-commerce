"use client";

import { ArrowRightCircle } from "lucide-react"


export default function GridSection() {
  return (
    <section className="w-full bg-[#0a1628] gap-4 py-16">
      <div className="max-w-7xl mx-auto px-6">


        <div className="grid grid-cols-[615px_1fr]">  

          {/* LEFT: Large card */}
          <div className="h-[330px] bg-[#0a1628] flex flex-col justify-between gap-2 px-6 border-r border-white/20">

            {/* Top heading */}
            <p className="text-white font-extrabold text-[10px] tracking-tight uppercase">
              CHOOSE. COMBINE. GROW.
            </p>

            {/* Main title */}
            <h2 className="text-white font-Geologica tracking-tight uppercase text-lg md:text-xl gap-2">
              Solutions that fit your strategy
            </h2>

            {/* Description */}
            <p className="font-Manrope text-white text-[20px] tracking-tight uppercase">
              Every business is different. That’s why we don’t just offer platforms —<br />
              we design systems that match how you sell, operate, and grow
            </p>

            <p className="font-Manrope text-white text-[14px] tracking-tight uppercase">
              Our modular, API‑driven framework empowers you to create, customize,<br />
              and expand without constraints
            </p>

            {/* Full-width button */}
            <button className="bg-[#FB3B22] flex items-center justify-between px-5 py-4 w-[600px] hover:bg-[#e0341d] transition text-white ">
              <span className="flex items-center">
                Let&apos;s Build Together Your System
              </span>
              <ArrowRightCircle color="white" size={20} />
            </button>
          </div>




          {/* RIGHT: 4 cards */}
          <div className="grid grid-cols-2 grid-rows-[1fr_1px_1fr] h-[330px] pr-3 divide-y">
            {/* Vertical divider */}
            <div className="absolute top-16 bottom-0 w-px bg-white/20" />

            {/* Card 1 */}
            <div className="bg-[#0a1628] flex flex-col justify-center p-4">
              <h3 className="text-orange-500 font-black tracking-tight uppercase text-lg md:text-xl">
                01
              </h3>
              <p className="text-white font-extrabold text-[10px] tracking-tight uppercase mt-1">
                CHOOSE
              </p>

              <p className="text-white font-Manrope text-[10px] tracking-tight uppercase mt-1">
                You can start with what you need. Identify and select the solutions that best drive your strategic goals—whether that’s launching a B2C eshop, leveraging AI‑powered search, or automating key workflows—for an ideal fit from day one.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0a1628] flex flex-col justify-center p-4">
              {/* Vertical divider */}
              <div className="absolute top-16 bottom-0  w-px bg-white/20" />
              <h3 className="text-orange-500 font-black tracking-tight uppercase text-lg md:text-xl">
                02
              </h3>
              <p className="text-white font-extrabold text-[10px] tracking-tight uppercase mt-1">
                PLAN
              </p>

              <p className="text-white font-Manrope text-[10px] tracking-tight uppercase mt-1">
                Seamlessly integrate your chosen modules into a single, cohesive platform that breaks down silos, automates processes, and delivers a unified customer experience.
              </p>

            </div>

            {/* Horizontal divider */}
            <div className="col-span-2 w-full h-px bg-white/20 z-10" />
            {/* Card 3 */}
            <div className="bg-[#0a1628] flex flex-col justify-center p-6">

              <h3 className="text-orange-500 font-black tracking-tight uppercase text-lg md:text-xl">
                03
              </h3>
              <p className="text-white font-extrabold text-[10px] tracking-tight uppercase mt-1">
                EXECUTE
              </p>

              <p className="text-white font-Manrope text-[10px] tracking-tight uppercase mt-1">
                Expand over time with secure, scalable solutions tailored to your business. Unlock new revenue streams and enter new markets without disruption—add new features or services whenever you’re ready.
              </p>

            </div>

            {/* Card 4 */}
            <div className="bg-[#0a1628] flex flex-col justify-center p-6 border-b">

              {/* Tick + Sentence Row */}
              <div className="flex items-center gap-2 mt-2">
                {/* Tick Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>

                {/* Sentence */}
                <p className="text-white text-[10px] font-Manrope tracking-tight">
                  Combine a B2C shop with a product catalog
                </p>
              </div>
              {/* Tick + Sentence Row */}
              <div className="flex items-center gap-2 mt-2">
                {/* Tick Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>

                {/* Sentence */}
                <p className="text-white text-[10px] font-Manrope tracking-tight">
                  Combine a B2C shop with a product catalog
                </p>
              </div>
              {/* Tick + Sentence Row */}
              <div className="flex items-center gap-2 mt-2">
                {/* Tick Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>

                {/* Sentence */}
                <p className="text-white text-[10px] font-Manrope tracking-tight">
                  Combine a B2C shop with a product catalog
                </p>
              </div>
              {/* Tick + Sentence Row */}
              <div className="flex items-center gap-2 mt-2">
                {/* Tick Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>

                {/* Sentence */}
                <p className="text-white text-[10px] font-Manrope tracking-tight">
                  Combine a B2C shop with a product catalog
                </p>
              </div>
              {/* Tick + Sentence Row */}
              <div className="flex items-center gap-2 mt-2">
                {/* Tick Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>

                {/* Sentence */}
                <p className="text-white text-[10px] font-Manrope tracking-tight">
                  Combine a B2C shop with a product catalog
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

  );
}
