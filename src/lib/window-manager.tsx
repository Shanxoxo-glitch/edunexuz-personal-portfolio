import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type WindowId =
  | "readme"
  | "programs"
  | "instructors"
  | "enroll"
  | "firefox"
  | "vscode"
  | "terminal"
  | "settings";

export interface WindowState {
  id: WindowId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  position: { x: number; y: number };
  size: { w: number; h: number };
  zIndex: number;
}

interface Ctx {
  windows: Record<WindowId, WindowState>;
  order: WindowId[];
  open: (id: WindowId) => void;
  close: (id: WindowId) => void;
  minimize: (id: WindowId) => void;
  focus: (id: WindowId) => void;
  move: (id: WindowId, pos: { x: number; y: number }) => void;
  topId: WindowId | null;
}

const WindowCtx = createContext<Ctx | null>(null);

const DEFAULTS: Record<WindowId, Omit<WindowState, "zIndex">> = {
  readme: {
    id: "readme",
    title: "readme.txt — EduNexuZ",
    isOpen: true,
    isMinimized: false,
    position: { x: 120, y: 70 },
    size: { w: 820, h: 540 },
  },
  programs: {
    id: "programs",
    title: "programs/ — File Manager",
    isOpen: false,
    isMinimized: false,
    position: { x: 200, y: 100 },
    size: { w: 880, h: 560 },
  },
  instructors: {
    id: "instructors",
    title: "instructors/ — Network",
    isOpen: false,
    isMinimized: false,
    position: { x: 240, y: 130 },
    size: { w: 860, h: 560 },
  },
  enroll: {
    id: "enroll",
    title: "enroll.form — Secure Channel",
    isOpen: false,
    isMinimized: false,
    position: { x: 300, y: 90 },
    size: { w: 720, h: 580 },
  },
  firefox: {
    id: "firefox",
    title: "Mozilla Firefox",
    isOpen: false,
    isMinimized: false,
    position: { x: 160, y: 60 },
    size: { w: 920, h: 600 },
  },
  vscode: {
    id: "vscode",
    title: "Visual Studio Code — workspace",
    isOpen: false,
    isMinimized: false,
    position: { x: 180, y: 80 },
    size: { w: 940, h: 580 },
  },
  terminal: {
    id: "terminal",
    title: "Terminal — bash",
    isOpen: false,
    isMinimized: false,
    position: { x: 280, y: 140 },
    size: { w: 720, h: 440 },
  },
  settings: {
    id: "settings",
    title: "Settings — Appearance",
    isOpen: false,
    isMinimized: false,
    position: { x: 220, y: 100 },
    size: { w: 780, h: 560 },
  },
};

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [counter, setCounter] = useState(20);
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(() => {
    const init = {} as Record<WindowId, WindowState>;
    let z = 1;
    (Object.keys(DEFAULTS) as WindowId[]).forEach((k) => {
      init[k] = { ...DEFAULTS[k], zIndex: z++ };
    });
    return init;
  });

  const bump = useCallback(() => {
    const next = counter + 1;
    setCounter(next);
    return next;
  }, [counter]);

  const open = useCallback((id: WindowId) => {
    const z = bump();
    setWindows((w) => ({
      ...w,
      [id]: { ...w[id], isOpen: true, isMinimized: false, zIndex: z },
    }));
  }, [bump]);

  const close = useCallback((id: WindowId) => {
    setWindows((w) => ({ ...w, [id]: { ...w[id], isOpen: false, isMinimized: false } }));
  }, []);

  const minimize = useCallback((id: WindowId) => {
    setWindows((w) => ({ ...w, [id]: { ...w[id], isMinimized: true } }));
  }, []);

  const focus = useCallback((id: WindowId) => {
    const z = bump();
    setWindows((w) => ({ ...w, [id]: { ...w[id], isMinimized: false, zIndex: z } }));
  }, [bump]);

  const move = useCallback((id: WindowId, pos: { x: number; y: number }) => {
    setWindows((w) => ({ ...w, [id]: { ...w[id], position: pos } }));
  }, []);

  const order = useMemo(
    () => (Object.keys(windows) as WindowId[]).sort((a, b) => windows[a].zIndex - windows[b].zIndex),
    [windows]
  );

  const topId = useMemo(() => {
    const opens = (Object.values(windows) as WindowState[]).filter((w) => w.isOpen && !w.isMinimized);
    if (!opens.length) return null;
    return opens.sort((a, b) => b.zIndex - a.zIndex)[0].id;
  }, [windows]);

  const value: Ctx = { windows, order, open, close, minimize, focus, move, topId };
  return <WindowCtx.Provider value={value}>{children}</WindowCtx.Provider>;
}

export function useWindowManager() {
  const ctx = useContext(WindowCtx);
  if (!ctx) throw new Error("useWindowManager must be used inside WindowManagerProvider");
  return ctx;
}
