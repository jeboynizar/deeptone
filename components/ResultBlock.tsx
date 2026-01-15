import CopyButton from "@/components/CopyButton";

function ResultBlock({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-sm font-semibold">{title}</h3>
        <CopyButton text={text} />
      </div>
      <p className="text-slate-200 whitespace-pre-wrap">{text}</p>
    </div>
  );
}

export default ResultBlock;