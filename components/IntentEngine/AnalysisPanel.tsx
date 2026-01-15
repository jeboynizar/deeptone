import type { IntentEngineResult } from "@/lib/intentEngineTypes";

type Props = {
  data: IntentEngineResult | null;
  loading?: boolean;
};

export function AnalysisPanel({ data, loading = false }: Props) {
  if (loading) {
    return (
      <div className="text-neutral-400 text-sm text-center py-20">
        Analyse wordt geladen…
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-neutral-500 text-sm text-center py-20">
        Nog geen analyse. Plak een gesprek en klik op &quot;Analyseer gesprek&quot;.
      </div>
    );
  }

  return (
    <div className="space-y-6 text-neutral-100">
      <Section label="Samenvatting" value={data.summary} />
      <Section label="Emotie" value={data.emotion} />
      <Section label="Intentie" value={data.intention} />

      <Bar label="Interesse" value={data.interestChance} />
      <Bar label="Warmte" value={data.warmthScore} />
      <Bar label="Toxic score" value={data.toxicScore} />

      {data.redFlags && <Section label="Rode vlaggen" value={data.redFlags} />}
      <Section label="Beste antwoord" value={data.bestReply} />
      <Section label="Onderbouwing" value={data.reasoning} />
    </div>
  );
}

function Section({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <div className="text-xs text-neutral-400">{label}</div>
      <div className="text-sm text-neutral-100 leading-snug whitespace-pre-line">
        {value}
      </div>
    </div>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  const v = Math.max(0, Math.min(100, value ?? 0));
  return (
    <div>
      <div className="flex justify-between text-xs text-neutral-400 mb-1">
        <span>{label}</span>
        <span>{v}%</span>
      </div>
      <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-500 rounded-full transition-all"
          style={{ width: `${v}%` }}
        />
      </div>
    </div>
  );
}
