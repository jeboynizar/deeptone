type Props = {
  conversation: string;
  title: string;
};

export function ConversationView({ conversation, title }: Props) {
  const lines = conversation
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4">
      <div className="text-sm text-neutral-400">{title}</div>

      <div className="space-y-2 max-h-[420px] overflow-y-auto pr-2">
        {lines.length === 0 && (
          <div className="text-xs text-neutral-500">
            Nog geen gesprek geplakt.
          </div>
        )}

        {lines.map((line, i) => {
          const isYou = line.startsWith("Jij:");
          const text = line
            .replace(/^Jij:\s?/, "")
            .replace(/^Zij:\s?/, "");

          return (
            <div
              key={i}
              className={`flex ${
                isYou ? "justify-end" : "justify-start"
              } animate-slideUp`}
            >
              <div
                className={`px-3 py-2 rounded-xl max-w-[75%] text-sm leading-snug shadow-sm transition-all
                  ${
                    isYou
                      ? "bg-[var(--dt-accent)] text-white shadow-[0_0_10px_var(--dt-accent-glow)]"
                      : "bg-[var(--dt-bubble)] text-neutral-100"
                  }
                `}
              >
                {text}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
