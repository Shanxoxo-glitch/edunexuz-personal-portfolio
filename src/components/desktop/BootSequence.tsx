import { useEffect, useState } from "react";

const LINES = [
  "[ ctOS ] booting EduNexuZ shell v3.14...",
  "[ OK ] mounting /programs",
  "[ OK ] mounting /instructors",
  "[ OK ] establishing secure channel",
  "[ OK ] handshake complete — welcome, operator",
  "EDUNEXUZ NETWORK CONNECTED",
];

export function BootSequence({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown >= LINES.length) {
      const t = setTimeout(onDone, 350);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 220 : 180);
    return () => clearTimeout(t);
  }, [shown, onDone]);

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-background hex-grid font-mono text-sm">
      <div className="w-[min(560px,90vw)] p-6 border border-primary/40 bg-surface/80 window-shadow">
        <div className="flex items-center gap-2 text-primary text-glow uppercase tracking-[0.3em] text-xs mb-4">
          <span className="grid place-items-center h-4 w-4 border border-primary rotate-45">
            <span className="h-1 w-1 bg-primary -rotate-45" />
          </span>
          ctOS // EduNexuZ
        </div>
        <pre className="text-foreground/90 leading-relaxed">
{LINES.slice(0, shown).map((l, i) => (
  <div key={i} className={i === LINES.length - 1 ? "text-primary text-glow mt-2" : ""}>{l}</div>
))}
{shown < LINES.length && <span className="inline-block w-2 h-4 bg-primary align-middle animate-blink" />}
        </pre>
      </div>
    </div>
  );
}
