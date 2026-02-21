type Tier = {
  price: string;
  label: string;
};

const tiers: Tier[] = [
  { price: "$50", label: "School Supplies" },
  { price: "$100", label: "Medical Care" },
  { price: "$250", label: "Sponsor a Child" },
  { price: "$500", label: "Safe Housing" }
];

export default function ImpactCards() {
  return (
    <section className="py-16 px-6 max-w-5xl mx-auto">
      <h2 className="text-center font-bold mb-10 text-slate-400 uppercase tracking-widest">
        Choose Your Impact
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tiers.map((tier, i) => (
          <div
            key={i}
            className="border-2 border-slate-900 rounded-lg overflow-hidden flex flex-col hover:scale-[1.03] transition-transform"
          >
            <div className="bg-slate-900 text-white p-4 text-center">
              <p className="text-2xl font-black">{tier.price}</p>
              <p className="text-[10px] uppercase text-slate-400">
                {tier.label}
              </p>
            </div>

            <button className="bg-red-600 hover:bg-red-700 transition text-white text-[11px] font-bold py-3 uppercase">
              Donate
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}