"use client"

import Link from "next/link";

import { useState } from "react";

export default function Hero() {

  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
  const shareData = {
    title: "Beyond Bias Foundation Campaign",
    text: "Help support education, housing and healthcare for vulnerable children in Jalingo, Nigeria.",
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(shareData.url);

      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  } catch (err) {
    console.error("Share failed:", err);
  }
};
  return (
    <section className="relative overflow-hidden bg-[#060b1f] text-white pt-32 pb-40">

      {/* ATMOSPHERIC BACKGROUND LIGHT */}
      <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-pink-600/20 blur-[160px] rounded-full" />
      <div className="absolute bottom-[-250px] right-[-200px] w-[800px] h-[800px] bg-blue-600/10 blur-[180px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* TEXT CONTENT */}
        <div className="max-w-3xl relative z-10">

          <h1
            className="
              text-[44px] md:text-[72px] lg:text-[84px]
              leading-[1.08]
              tracking-[-0.02em]
              font-extrabold
              break-words
            "
          >
            Give Them More Than Hope.
            <span className="block text-brand-pink">
              Give Them A Future.
            </span>
          </h1>

          <p className="mt-8 text-lg text-slate-300 max-w-lg leading-relaxed">
            Your support provides education, safe housing and healthcare
            for vulnerable children in Jalingo, Nigeria.
          </p>

          <div className="mt-10 flex gap-5 flex-wrap">

  <Link
    href="https://www.zeffy.com/donation-form/donate-to-make-a-difference-12913"
    className="bg-red-600 hover:bg-red-700 transition px-10 py-4 rounded-xl font-semibold text-lg shadow-2xl shadow-red-600/40"
  >
    Donate Now
  </Link>

  <Link
    href=""
    className="border border-white/30 hover:bg-white hover:text-black transition px-10 py-4 rounded-xl font-semibold text-lg backdrop-blur-md"
  >
    Share Campaign
  </Link>

</div>
        </div>

        {/* BLENDED IMAGE */}
        <div className="pointer-events-none absolute right-0 top-10 w-[55%] h-[620px] hidden md:block">

          {/* IMAGE */}
          <img
            src="/img/kids-her.png"
            alt="Children supported by Beyond Bias Foundation"
            className="w-full h-full object-cover"
          />



        </div>
      </div>

      {/* COPY TOAST */}
<div
  className={`
    fixed bottom-8 left-1/2 -translate-x-1/2 z-50
    bg-black/80 text-white text-sm
    px-6 py-3 rounded-full
    backdrop-blur-md shadow-xl
    transition-all duration-300
    ${copied ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"}
  `}
>
  ✓ Link copied to clipboard
</div>
    </section>
  );
}