export default function ToolCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-slate-700/50 via-slate-800/30 to-slate-900/50">
      <div className="rounded-2xl bg-slate-950/70 backdrop-blur border border-slate-800/70 p-5 md:p-6 shadow-[0_0_0_1px_rgba(148,163,184,0.08)]">
        <div className="flex items-center gap-3 mb-4">
          {icon && (
            <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
              {icon}
            </div>
          )}
          <h3 className="text-lg md:text-xl font-bold tracking-tight text-slate-100">
            {title}
          </h3>
        </div>
        <div className="text-slate-200/90 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
