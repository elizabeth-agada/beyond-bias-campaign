export default function Allocation() {
  const data = [
    { title: "Education", amount: "$6,000", desc: "School fees & supplies" },
    { title: "Housing", amount: "$5,000", desc: "Safe living spaces" },
    { title: "Health", amount: "$4,000", desc: "Medical care & nutrition" },
  ];

  return (
    <section className="py-28 px-6 bg-gradient-to-b from-transparent to-white/60">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-14">
          How Your Donation Creates Impact
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {data.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition"
            >
              <p className="text-brand-pink font-semibold mb-3">
                {item.amount}
              </p>

              <h3 className="text-2xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}