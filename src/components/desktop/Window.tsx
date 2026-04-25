import { useEffect, useRef, useState, type ReactNode } from "react";
import { Minus, Square, X } from "lucide-react";
import { useWindowManager, type WindowId } from "@/lib/window-manager";
import { cn } from "@/lib/utils";

interface Props {
  id: WindowId;
  children: ReactNode;
}

export function Window({ id, children }: Props) {
  const { windows, close, minimize, focus, move, topId } = useWindowManager();
  const w = windows[id];
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ ox: number; oy: number; sx: number; sy: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    function onMove(e: PointerEvent) {
      if (!drag.current) return;
      const dx = e.clientX - drag.current.sx;
      const dy = e.clientY - drag.current.sy;
      const nx = Math.max(8, Math.min(window.innerWidth - 200, drag.current.ox + dx));
      const ny = Math.max(36, Math.min(window.innerHeight - 80, drag.current.oy + dy));
      move(id, { x: nx, y: ny });
    }
    function onUp() {
      drag.current = null;
      setDragging(false);
    }
    if (dragging) {
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      return () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };
    }
  }, [dragging, id, move]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && topId === id) close(id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [id, topId, close]);

  if (!w.isOpen || w.isMinimized) return null;

  const isTop = topId === id;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={w.title}
      onPointerDown={() => focus(id)}
      className={cn(
        "absolute flex flex-col rounded-md border border-border bg-surface text-foreground window-shadow animate-boot overflow-hidden",
        "max-w-[calc(100vw-32px)] max-h-[calc(100vh-120px)]",
        !isTop && "opacity-95"
      )}
      style={{
        left: w.position.x,
        top: w.position.y,
        width: w.size.w,
        height: w.size.h,
        zIndex: w.zIndex,
      }}
    >
      <div
        onPointerDown={(e) => {
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          drag.current = { ox: w.position.x, oy: w.position.y, sx: e.clientX, sy: e.clientY };
          setDragging(true);
        }}
        onDoubleClick={() => minimize(id)}
        className={cn(
          "relative flex items-center justify-between px-3 h-9 cursor-grab active:cursor-grabbing select-none border-b border-border font-mono text-xs uppercase tracking-widest",
          isTop ? "bg-surface-2 text-primary" : "bg-surface-2/70 text-muted-foreground"
        )}
      >
        <div className="flex items-center gap-2">
          <span className={cn("h-1.5 w-1.5 rounded-full", isTop ? "bg-primary animate-flicker" : "bg-muted-foreground")} />
          <span className="truncate">{w.title}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            aria-label="Minimize"
            onClick={(e) => { e.stopPropagation(); minimize(id); }}
            className="grid place-items-center h-5 w-5 rounded-sm border border-border bg-surface hover:bg-primary/20 hover:text-primary transition-colors"
          >
            <Minus className="h-3 w-3" />
          </button>
          <button
            aria-label="Maximize"
            onClick={(e) => e.stopPropagation()}
            className="grid place-items-center h-5 w-5 rounded-sm border border-border bg-surface hover:bg-cyan-signal/20 transition-colors"
          >
            <Square className="h-2.5 w-2.5" />
          </button>
          <button
            aria-label="Close"
            onClick={(e) => { e.stopPropagation(); close(id); }}
            className="grid place-items-center h-5 w-5 rounded-sm border border-destructive/40 bg-surface hover:bg-destructive hover:text-destructive-foreground transition-colors"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
        {isTop && <div className="scan-line" />}
      </div>
      <div className="flex-1 overflow-auto bg-background/40">{children}</div>
    </div>
  );
}
