export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0b132b] text-white pt-28 pb-24 px-6">

      {/* SOFT BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b132b] via-[#0b132b]/95 to-[#0b132b]/70" />

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="z-10">
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
            30 Days to Raise $15,000
          </h1>

          <p className="text-slate-300 text-lg mb-6">
            Education • Safe Housing • Health for Children in Jalingo, Nigeria
          </p>

          <p className="text-brand-pink font-semibold mb-10">
            March 1 – March 30
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-red-600 hover:bg-red-700 transition px-8 py-3 rounded-lg font-bold shadow-lg shadow-red-600/30">
              DONATE NOW
            </button>

            <button className="border border-white/40 hover:bg-white hover:text-black transition px-8 py-3 rounded-lg font-bold">
              SHARE CAMPAIGN
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE BLEND */}
        <div className="relative h-[460px] hidden md:block">
          
          {/* IMAGE */}
          <img
            src="/img/kids-hero.png"
            alt="Children supported by Beyond Bias Foundation"
            className="absolute right-0 top-0 h-full w-full object-cover rounded-3xl shadow-2xl"
          />

          {/* IMAGE FADE INTO BACKGROUND */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-l bg-gradient-to-r from-transparent via-[#0b132b]/40 to-[#0b132b]" />

        </div>
      </div>
    </section>
  );
}