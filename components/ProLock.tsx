"use client";

import Link from "next/link";

export default function ProLock({ title }: { title: string }) {
  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-10 text-center">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-slate-300 mb-6">
        Deze feature is premium. Upgrade om door te gaan.
      </p>
      <Link
        href="/pricing"
        className="inline-flex px-6 py-3 rounded-xl bg-[#6c47ff] hover:bg-[#5939d1] font-semibold"
      >
        Upgrade bekijken
      </Link>
    </div>
  );
}
