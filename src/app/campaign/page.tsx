import Hero from "../components/Hero";
import ProgressBar from "../components/ProgressBar";
import Urgency from "../components/Urgency";
import Allocation from "../components/Allocation";
import ImpactCards from "../components/ImpactCards";

export default function CampaignPage(){
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Hero />
      <ProgressBar />
      <Urgency />
      <Allocation />
      <ImpactCards />

      <footer className="py-12 text-center bg-slate-900 text-white mt-20">
        <p className="text-xs uppercase tracking-widest opacity-60">
          Beyond Bias Foundation
        </p>
      </footer>
    </main>
  );
}