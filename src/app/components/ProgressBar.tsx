export default function ProgressBar() {
  const raised: number = 1300;
  const goal: number = 15000;

  const percent: number = Math.min((raised / goal) * 100, 100);

  return (
    <div className="max-w-3xl mx-auto -mt-10 bg-white border border-slate-200 p-5 rounded-2xl shadow-xl">
      <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
        <span>
          ${raised.toLocaleString()} raised of ${goal.toLocaleString()} goal
        </span>
        <span>{Math.round(percent)}%</span>
      </div>

      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
        <div
          className="bg-brand-pink h-full transition-all duration-700"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}