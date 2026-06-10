
import { TrendingUp } from "lucide-react";

const StatCard = ({
  label,
  value,
  tone = "from-cyan-500/20 to-blue-500/20 text-cyan-300",
}) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/20 hover:bg-white/10">
      {/* Background Glow */}
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-cyan-500/10 blur-2xl transition-all duration-300 group-hover:bg-cyan-500/20" />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 shadow-lg">
          <TrendingUp
            size={22}
            className="text-white"
          />
        </div>

        {/* Label */}
        <p className="text-sm font-medium text-slate-400">
          {label}
        </p>

        {/* Value */}
        <div
          className={`mt-4 inline-flex rounded-2xl bg-gradient-to-r px-5 py-2 text-3xl font-black ${tone}`}
        >
          {value}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
