export default function Urgency() {
  return (
    <section className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* TEXT */}
        <div>
          <p className="text-sm uppercase tracking-widest text-brand-pink font-semibold mb-4">
            Why This Matters Now
          </p>

          <h2 className="text-4xl font-bold mb-8">
            Every Day Without Support
            <br /> Means Lost Opportunities.
          </h2>

          <ul className="space-y-5 text-slate-600 text-lg">
            <li>• New children waiting to enroll</li>
            <li>• Housing costs due immediately</li>
            <li>• Medical needs cannot wait</li>
          </ul>
        </div>

        {/* IMAGE PANEL */}
        <div className="">
          <div className="">

          {/* IMAGE */}
          <img
            src="/img/pic1.jpg"
            alt="Children supported by Beyond Bias Foundation"
            className="w-full h-full object-cover"
          />



        </div>
        </div>

      </div>
    </section>
  );
}