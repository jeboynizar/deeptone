type Props = { type: "pro" | "ultra" };

export function Badge({ type }: Props) {
  const isPro = type === "pro";
  return (
    <span
      className={`ml-2 text-[10px] px-2 py-0.5 rounded-full font-semibold tracking-wide ${
        isPro
          ? "bg-yellow-400/90 text-slate-900"
          : "bg-blue-500/90 text-white"
      }`}
    >
      {isPro ? "PRO" : "ULTRA"}
    </span>
  );
}
