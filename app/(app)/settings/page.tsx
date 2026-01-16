"use client";


export const dynamic = "force-dynamic";



import PageShell from "@/components/pageshell";

export default function SettingsPage() {
  async function openPortal() {
    const res = await fetch("/api/billing-portal", { method: "POST" });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else alert(JSON.stringify(data, null, 2));
  }

  return (
    <PageShell title="Settings" subtitle="Account, abonnement, facturatie.">
      <button
        onClick={openPortal}
        className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 font-semibold"
      >
        Abonnement beheren / opzeggen
      </button>
    </PageShell>
  );
}
