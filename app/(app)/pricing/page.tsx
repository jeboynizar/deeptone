"use client";

import { useMemo, useState } from "react";
import { useUser, SignInButton } from "@clerk/nextjs";
import PageShell from "@/components/pageshell";

export const dynamic = "force-dynamic";

const DISCOUNT_CODE = "DEEPTONE20";
const DISCOUNT_FACTOR = 0.8;

type Plan = "free" | "pro" | "ultra";

function euro(n: number) {
  return `€${n}`;
}

function PlanCard({
  plan,
  title,
  basePrice,
  perks,
  highlight,
  discountActive,
  onUpgrade,
}: {
  plan: Plan;
  title: string;
  basePrice: number;
  perks: string[];
  highlight?: boolean;
  discountActive: boolean;
  onUpgrade?: () => void;
}) {
  const { isSignedIn } = useUser();

  const finalPrice =
    plan === "free"
      ? 0
      : discountActive
      ? Math.round(basePrice * DISCOUNT_FACTOR)
      : basePrice;

  return (
    <div
      className={[
        "rounded-2xl border p-6",
        highlight
          ? "bg-slate-900/70 border-purple-500/40 shadow-[0_0_0_1px_rgba(168,85,247,0.15)]"
          : "bg-slate-900/50 border-slate-800",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-extrabold tracking-tight">{title}</h3>
          <p className="text-xs text-slate-400 mt-1">
            {plan === "free"
              ? "Voor testen & eerste indruk"
              : plan === "pro"
              ? "Voor dagelijks gebruik"
              : "Voor power users"}
          </p>
        </div>

        {highlight ? (
          <span className="text-[11px] px-2 py-1 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-200 font-semibold">
            Meest gekozen
          </span>
        ) : null}
      </div>

      <div className="mt-5">
        {plan === "free" ? (
          <div className="text-2xl font-black">{euro(0)}</div>
        ) : (
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-black">{euro(finalPrice)}</div>
            <div className="text-sm text-slate-400">/ maand</div>
          </div>
        )}

        {plan !== "free" && discountActive && (
          <div className="text-xs text-green-400 mt-1">
            Kortingscode toegepast ✅
          </div>
        )}
      </div>

      <ul className="mt-5 space-y-2 text-sm text-slate-300">
        {perks.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="text-slate-400">•</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        {plan === "free" ? (
          <button
            disabled
            className="w-full py-3 rounded-xl bg-slate-800 text-slate-400 font-semibold"
          >
            Je zit al op Free
          </button>
        ) : !isSignedIn ? (
          <SignInButton mode="modal">
            <button className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold">
              Log in om te upgraden
            </button>
          </SignInButton>
        ) : (
          <button
            onClick={onUpgrade}
            className={[
              "w-full py-3 rounded-xl font-semibold transition",
              plan === "ultra"
                ? "bg-yellow-400 text-slate-900 hover:bg-yellow-300"
                : "bg-purple-600 hover:bg-purple-700 text-white",
            ].join(" ")}
          >
            Upgrade naar {title}
          </button>
        )}
      </div>

      {plan !== "free" ? (
        <p className="mt-3 text-[11px] text-slate-500">
          Testfase-tip: je kunt dit later aan/uit zetten zonder je UI te slopen.
        </p>
      ) : null}
    </div>
  );
}

export default function PricingPage() {
  const [code, setCode] = useState("");
  const [checked, setChecked] = useState(false);

  const discountActive = useMemo(() => {
    if (!checked) return false;
    return code.trim().toUpperCase() === DISCOUNT_CODE;
  }, [code, checked]);

  async function startCheckout(target: "pro" | "ultra") {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        plan: target,
        discount: discountActive,
        code: discountActive ? DISCOUNT_CODE : null,
      }),
    });

    const data = await res.json();
    if (data?.url) window.location.href = data.url;
    else alert(data?.error || "Er ging iets mis");
  }

  function applyCode() {
    setChecked(true);
  }

  return (
    <PageShell
      title="Upgrade"
      subtitle="Meer inzicht, betere replies, meer controle."
    >
      {/* KORTING */}
      <div className="mb-8 max-w-lg bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-semibold text-slate-200">
              Kortingscode
            </h4>
            <p className="text-xs text-slate-400">
              Optioneel — alleen als je er één hebt.
            </p>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Bijv. DEEPTONE20"
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm"
          />
          <button
            onClick={applyCode}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold"
          >
            Toepassen
          </button>
        </div>

        {checked && (
          <p
            className={`text-sm mt-3 ${
              discountActive ? "text-green-400" : "text-red-400"
            }`}
          >
            {discountActive ? "Kortingscode geldig ✅" : "Ongeldige kortingscode ❌"}
          </p>
        )}
      </div>

      {/* PLANS */}
      <div className="grid md:grid-cols-3 gap-4">
        <PlanCard
          plan="free"
          title="FREE"
          basePrice={0}
          discountActive={false}
          perks={[
            "Analyzer (basis)",
            "Alle tools in testfase (tijdelijk open)",
            "Feedback modal (helpt ons beter maken)",
          ]}
        />

        <PlanCard
          plan="pro"
          title="PRO"
          basePrice={5}
          discountActive={discountActive}
          highlight
          onUpgrade={() => startCheckout("pro")}
          perks={[
            "Flirt / Rizz (volle versie)",
            "Rewrite (meerdere stijlen + advies)",
            "Strategie (hard & slim)",
            "Timeline (patronen + timing)",
            "Toxicity (rode vlaggen + aanpak)",
          ]}
        />

        <PlanCard
          plan="ultra"
          title="ULTRA"
          basePrice={20}
          discountActive={discountActive}
          onUpgrade={() => startCheckout("ultra")}
          perks={[
            "Alles van Pro",
            "Diepere analyses / meer context",
            "Hogere limits",
            "Prioriteit op nieuwe features",
          ]}
        />
      </div>
    </PageShell>
  );
}
