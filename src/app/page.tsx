import Hero from "./components/Hero";
import ProgressBar from "./components/ProgressBar";
import Urgency from "./components/Urgency";
import Allocation from "./components/Allocation";
import ImpactCards from "./components/ImpactCards";

export default function CampaignPage(){
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Hero />
      <ProgressBar />
      <Urgency />
      <Allocation />
      <ImpactCards />

     <footer className="relative bg-[#060b1f] text-white mt-32 overflow-hidden">

  {/* soft light */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-pink-600/10 blur-[140px]" />

  <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">

    <h3 className="text-2xl font-semibold mb-4">
      Beyond Bias Foundation
    </h3>

    <p className="text-slate-400 max-w-md mx-auto mb-10">
      Empowering vulnerable children through education,
      safe housing, and healthcare support.
    </p>

    <div className="flex justify-center gap-8 text-sm text-slate-400">
      <a href="#urgency" className="hover:text-white transition">
        Why This Matters
      </a>
      <a href="#allocation" className="hover:text-white transition">
        Impact
      </a>
      <a href="#impact" className="hover:text-white transition">
        Donate
      </a>
    </div>

    <p className="mt-12 text-xs text-slate-500">
      © {new Date().getFullYear()} Beyond Bias Foundation. All rights reserved.
    </p>

  </div>
</footer>
    </main>
  );
}