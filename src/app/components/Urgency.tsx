export default function Urgency() {
  return (
    <section className="py-16 px-6 max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl font-black mb-6">
          Why This Is Urgent
        </h2>

        <ul className="space-y-4 text-slate-600 list-disc pl-5">
          <li>New children waiting to enroll</li>
          <li>Housing costs due now</li>
          <li>Medical needs can't wait</li>
        </ul>

        <p className="mt-8 text-lg font-bold text-brand-pink">
          Only 30 days to change real lives.
        </p>
      </div>

      <div className="aspect-video bg-slate-200 rounded-xl flex items-center justify-center text-slate-400">
        Image Placeholder
      </div>
    </section>
  );
}