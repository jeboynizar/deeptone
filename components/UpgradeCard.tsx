"use client";

export function UpgradeCard({ target }: { target: "pro" | "ultra" }) {
  async function upgrade() {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: target }),
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  }

  return (
    <button
      onClick={upgrade}
      className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-semibold"
    >
      Upgrade naar {target.toUpperCase()}
    </button>
  );
}
