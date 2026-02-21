type AllocationItem = {
  label: string;
  amount: string;
  color: string;
  detail: string;
};

const data: AllocationItem[] = [
  { label: "Education", amount: "$6,000", color: "bg-orange-500", detail: "School fees & supplies" },
  { label: "Housing", amount: "$5,000", color: "bg-blue-600", detail: "Safe living spaces" },
  { label: "Health & Wellness", amount: "$4,000", color: "bg-green-800", detail: "Medical care & nutrition" }
];

export default function Allocation() {
  return (
    <section className="py-16 bg-slate-50 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center text-xl font-bold mb-10 uppercase tracking-widest text-slate-400">
          How $15,000 Will Be Used
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {data.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className={`${item.color} text-white py-6 text-center font-bold text-lg`}>
                {item.label}
                <br />
                {item.amount}
              </div>

              <div className="p-4 text-center text-sm text-slate-500 italic">
                • {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}