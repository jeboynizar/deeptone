export default function ToolGrid({
  left,
  right,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 lg:gap-8 items-start">
      <div className="min-w-0">{left}</div>
      <div className="lg:sticky lg:top-8">{right}</div>
    </div>
  );
}
