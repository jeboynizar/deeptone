export const dynamic = "force-dynamic";

import Link from "next/link";

const cookies = [
  {
    name: "deeptone_consent",
    type: "functional",
    storage: "Cookie",
    lifetime: "12 months",
    purpose: "Remembers whether you accepted or declined optional cookies.",
  },
  {
    name: "__client, __session (Clerk)",
    type: "essential",
    storage: "Cookie",
    lifetime: "Session / short-lived",
    purpose: "Keeps you signed in and secures authentication.",
  },
  {
    name: "deeptone_runs_v2",
    type: "essential",
    storage: "LocalStorage",
    lifetime: "Stays until you clear storage",
    purpose: "Counts tool runs per day to time feedback prompts.",
  },
  {
    name: "deeptone_feedback",
    type: "functional",
    storage: "LocalStorage",
    lifetime: "Stays until you clear storage",
    purpose: "Stores feedback you entered so you can review it locally.",
  },
  {
    name: "deeptone_feedback_given_v2",
    type: "functional",
    storage: "LocalStorage",
    lifetime: "Stays until you clear storage",
    purpose: "Remembers if you already gave feedback today.",
  },
];

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Cookies & local storage</h1>
          <p className="text-slate-300 mt-3">
            We use a few essential cookies and local storage entries to keep DeepTone running and remember your choices. Optional scripts will only load if you press Accept in the cookie banner.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
          <div className="grid grid-cols-1 md:grid-cols-5 text-sm font-semibold text-slate-200 bg-slate-900/80 border-b border-slate-800">
            <div className="px-4 py-3 md:col-span-2">Name</div>
            <div className="px-4 py-3">Type</div>
            <div className="px-4 py-3">Storage</div>
            <div className="px-4 py-3">Lifetime</div>
          </div>
          <div>
            {cookies.map((c) => (
              <div
                key={c.name}
                className="grid grid-cols-1 md:grid-cols-5 text-sm border-b border-slate-800/70 last:border-b-0"
              >
                <div className="px-4 py-3 md:col-span-2">
                  <div className="text-white font-semibold">{c.name}</div>
                  <div className="text-slate-300 mt-1 leading-relaxed">{c.purpose}</div>
                </div>
                <div className="px-4 py-3 text-slate-200">{c.type}</div>
                <div className="px-4 py-3 text-slate-200">{c.storage}</div>
                <div className="px-4 py-3 text-slate-200">{c.lifetime}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-300">
          <p>
            Optional analytics or marketing scripts are currently not enabled. If we add them later, they will respect your choice. When you decline in the banner, we mark <code>data-cookie-consent="declined"</code> on <code>&lt;html&gt;</code> and skip optional loaders.
          </p>
          <p>
            You can change your choice anytime by clearing the cookie <strong>deeptone_consent</strong> or using your browser privacy settings. To review the policy quickly, use the <Link href="/cookies" className="underline text-sky-300 hover:text-sky-200">/cookies</Link> page.
          </p>
        </div>
      </div>
    </div>
  );
}
