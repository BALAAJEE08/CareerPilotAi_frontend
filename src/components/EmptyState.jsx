import { SearchX } from "lucide-react";

const EmptyState = ({ title, body }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 shadow-lg">
          <SearchX size={36} className="text-white" />
        </div>

        {/* Title */}
        <h3 className="mt-6 text-2xl font-bold text-white">{title}</h3>

        {/* Description */}
        <p className="mt-3 max-w-md text-slate-400">{body}</p>

        {/* Decorative Badge */}
        <div className="mt-5 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
          CareerPilot AI Premium
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
