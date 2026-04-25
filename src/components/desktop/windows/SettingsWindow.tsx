import { Window } from "../Window";
import { useTheme } from "@/lib/theme-provider";
import { Check, Palette } from "lucide-react";

export function SettingsWindow() {
  const { theme, setTheme, themes } = useTheme();
  const current = themes.find((t) => t.id === theme);

  return (
    <Window id="settings">
      <div className="flex h-full bg-surface">
        <aside className="w-48 border-r border-border bg-surface-2/60 p-3 font-mono text-xs">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">// Settings</div>
          <button className="flex items-center gap-2 w-full px-2 py-1.5 rounded bg-primary/15 text-primary border-l-2 border-primary">
            <Palette className="h-3.5 w-3.5" /> Appearance
          </button>
        </aside>
        <main className="flex-1 overflow-auto p-6">
          <header className="mb-6">
            <h2 className="text-xl text-foreground">Appearance</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Choose an ambient mood for the EduNexuZ workspace. All themes lean warm & cozy by default.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-surface-2 border border-border text-xs">
              <span className="text-muted-foreground">Active:</span>
              <span className="text-primary font-mono uppercase tracking-wider">{current?.name ?? theme}</span>
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {themes.map((t) => {
              const active = t.id === theme;
              return (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`group relative text-left p-3 rounded-md border transition-all ${
                    active
                      ? "border-primary bg-primary/5 ring-1 ring-primary/40"
                      : "border-border bg-surface-2/40 hover:border-primary/50 hover:bg-surface-2/70"
                  }`}
                >
                  <div className="flex h-16 rounded overflow-hidden border border-border mb-2.5">
                    {t.swatch.map((c, i) => (
                      <div key={i} className="flex-1" style={{ background: c }} />
                    ))}
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-foreground font-medium">{t.name}</span>
                    {active && (
                      <span className="grid place-items-center h-4 w-4 rounded-full bg-primary text-primary-foreground">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-snug">{t.description}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-8 p-4 border border-border bg-surface-2/40 rounded-md">
            <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">// tip</div>
            <p className="text-sm text-foreground/85">
              You can also change theme from the Terminal: <span className="font-mono text-primary">theme sunset</span>.
              Your choice is saved locally and will persist between visits.
            </p>
          </div>
        </main>
      </div>
    </Window>
  );
}
