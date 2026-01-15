import { ReactNode } from "react";

export default function ResultCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-950 to-slate-900 p-5 shadow-xl">
      {/* subtiele glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10" />

      {/* header */}
      <div className="mb-3 flex items-center gap-2">
        <h3 className="text-sm font-semibold tracking-wide text-slate-100">
          {title}
        </h3>
      </div>

      {/* content */}
      <div className="relative z-10 whitespace-pre-wrap text-sm leading-relaxed text-slate-200">
        {children}
      </div>
    </div>
  );
}
