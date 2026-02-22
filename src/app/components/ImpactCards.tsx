"use client";

import Link from "next/link";

export default function ImpactCards() {
  const tiers = [
    { price: "$50", label: "School Supplies" },
    { price: "$100", label: "Medical Care" },
    { price: "$250", label: "Sponsor a Child" },
    { price: "$500", label: "Safe Housing" },
  ];

  return (
    <section
      id="impact"
      className="relative py-32 px-6 bg-gradient-to-b from-[#f6f8fc] to-white"
    >
      <div className="max-w-6xl mx-auto text-center">

        <p className="uppercase tracking-widest text-sm text-slate-400 mb-4">
          Choose Your Impact
        </p>

        <h2 className="text-4xl font-bold mb-16">
          Every Contribution Changes a Life
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {tiers.map((tier, i) => (
            <Link
              key={i}
              href="https://www.zeffy.com/donation-form/donate-to-make-a-difference-12913"
              className="group relative rounded-3xl p-[1px]
              bg-gradient-to-b from-white/80 to-slate-200/40
              hover:scale-[1.03] transition duration-300"
            >
              <div className="bg-[#0b132b] rounded-3xl p-8 h-full
                  shadow-lg group-hover:shadow-2xl transition">

                <p className="text-3xl font-bold text-white mb-2">
                  {tier.price}
                </p>

                <p className="text-slate-400 text-sm mb-8 uppercase tracking-wide">
                  {tier.label}
                </p>

                <div className="mt-auto">
                  <span className="text-brand-pink font-semibold">
                    Donate →
                  </span>
                </div>

              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}