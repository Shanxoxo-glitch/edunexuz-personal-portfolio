import { useState } from "react";
import { Window } from "../Window";
import { ArrowLeft, ArrowRight, RotateCw, Home, Star, Shield } from "lucide-react";

interface Tab {
  id: string;
  title: string;
  url: string;
}

const HOMEPAGE = (
  <div className="p-8 max-w-3xl mx-auto font-sans">
    <div className="flex items-center gap-3 mb-8">
      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-amber-glow grid place-items-center text-2xl">🦊</div>
      <div>
        <div className="text-2xl text-foreground">EduNexuZ Start</div>
        <div className="text-xs text-muted-foreground">Your warm corner of the web</div>
      </div>
    </div>
    <div className="flex items-center gap-2 mb-8 px-4 py-3 rounded-full border border-border bg-surface-2/60">
      <span className="text-muted-foreground text-sm">🔍</span>
      <input
        placeholder="Search the web or type a URL"
        className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
      />
    </div>
    <div className="grid grid-cols-4 gap-3">
      {[
        { name: "Programs", icon: "📚" },
        { name: "Instructors", icon: "👥" },
        { name: "Calendar", icon: "📅" },
        { name: "Library", icon: "📖" },
        { name: "Lab", icon: "🧪" },
        { name: "Notes", icon: "📝" },
        { name: "Forum", icon: "💬" },
        { name: "Help", icon: "✨" },
      ].map((s) => (
        <div key={s.name} className="flex flex-col items-center gap-2 p-3 rounded-md border border-border bg-surface/50 hover:border-primary/60 hover:bg-primary/5 cursor-pointer transition-colors">
          <span className="text-2xl">{s.icon}</span>
          <span className="text-xs text-foreground/85">{s.name}</span>
        </div>
      ))}
    </div>
  </div>
);

export function FirefoxWindow() {
  const [tabs] = useState<Tab[]>([
    { id: "1", title: "EduNexuZ — Start", url: "edunexuz://start" },
    { id: "2", title: "Course Catalog", url: "edunexuz://programs" },
  ]);
  const [active, setActive] = useState("1");

  return (
    <Window id="firefox">
      <div className="flex flex-col h-full bg-surface">
        {/* Tab strip */}
        <div className="flex items-end gap-1 px-2 pt-2 bg-surface-2/70 border-b border-border">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`px-3 py-1.5 text-xs rounded-t-md border-t border-l border-r truncate max-w-[200px] ${
                active === t.id
                  ? "bg-surface text-foreground border-border"
                  : "bg-surface-2/40 text-muted-foreground border-transparent hover:bg-surface/60"
              }`}
            >
              🦊 {t.title}
            </button>
          ))}
          <button className="ml-1 h-6 w-6 grid place-items-center text-muted-foreground hover:text-foreground">+</button>
        </div>
        {/* URL bar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-surface">
          <button className="text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /></button>
          <button className="text-muted-foreground hover:text-primary"><ArrowRight className="h-4 w-4" /></button>
          <button className="text-muted-foreground hover:text-primary"><RotateCw className="h-4 w-4" /></button>
          <button className="text-muted-foreground hover:text-primary"><Home className="h-4 w-4" /></button>
          <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-2 border border-border text-xs">
            <Shield className="h-3.5 w-3.5 text-primary" />
            <span className="text-foreground/80 truncate">{tabs.find((t) => t.id === active)?.url}</span>
          </div>
          <button className="text-muted-foreground hover:text-primary"><Star className="h-4 w-4" /></button>
        </div>
        {/* Content */}
        <div className="flex-1 overflow-auto bg-background/60">
          {HOMEPAGE}
        </div>
      </div>
    </Window>
  );
}
