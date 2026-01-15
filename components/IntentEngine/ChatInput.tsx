"use client";

import { useState } from "react";

type Props = {
  onSubmit: (text: string) => void;
};

export function ChatInput({ onSubmit }: Props) {
  const [text, setText] = useState("");

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <div className="text-sm font-medium text-neutral-200">
          Plak je gesprek
        </div>
        <div className="text-xs text-neutral-500">
          Bijvoorbeeld WhatsApp, Instagram DM, Snapchat, etc.
        </div>
      </div>

      <textarea
        className="w-full h-40 bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-neutral-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-neutral-600"
        placeholder={`Jij: Hey, alles goed?\nZij: Ja hoor, beetje druk.\nJij: Oke, wanneer ben je weer vrij?`}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="flex justify-end">
        <button
          className="bg-[var(--dt-accent)] hover:bg-indigo-600 shadow-[0_0_12px_var(--dt-accent-glow)]
 transition text-white font-medium px-6 py-2 rounded-xl disabled:opacity-40 transform hover:scale-[1.03] active:scale-[0.97] shadow-md hover:shadow-indigo-500/20 text-sm"
          disabled={!text.trim()}
          onClick={() => onSubmit(text)}
        >
          Analyseer gesprek
        </button>
      </div>
    </div>
  );
}
