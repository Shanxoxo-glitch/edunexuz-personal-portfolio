import { Home, BookOpen, Users, Mail, Search, Settings, Terminal, Folder } from "lucide-react";
import { useWindowManager, type WindowId } from "@/lib/window-manager";
import { cn } from "@/lib/utils";

const DOCK: { id: WindowId; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "readme", label: "Home", Icon: Home },
  { id: "programs", label: "Programs", Icon: BookOpen },
  { id: "instructors", label: "Instructors", Icon: Users },
  { id: "enroll", label: "Enroll", Icon: Mail },
];

const STATIC = [Search, Settings, Terminal, Folder];

export function Dock() {
  const { open, focus, windows } = useWindowManager();
  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 flex items-end gap-1.5 px-3 py-2 rounded-md border border-border bg-surface-2/80 backdrop-blur window-shadow">
      {DOCK.map(({ id, label, Icon }) => {
        const w = windows[id];
        const active = w.isOpen;
        return (
          <button
            key={id}
            title={label}
            onClick={() => (w.isOpen && !w.isMinimized ? focus(id) : open(id))}
            className={cn(
              "relative grid place-items-center h-10 w-10 rounded-sm border border-border bg-surface text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors",
              active && "text-primary border-primary/60"
            )}
          >
            <Icon className="h-5 w-5" />
            {active && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-primary shadow-[0_0_6px_var(--amber-glow)]" />
            )}
          </button>
        );
      })}
      <span className="mx-1 h-8 w-px bg-border" />
      {STATIC.map((Icon, i) => (
        <button
          key={i}
          className="grid place-items-center h-10 w-10 rounded-sm border border-border bg-surface text-muted-foreground/60 hover:text-cyan-signal transition-colors"
        >
          <Icon className="h-5 w-5" />
        </button>
      ))}
    </div>
  );
}
