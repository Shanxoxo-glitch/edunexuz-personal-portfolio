import { useState } from "react";
import { Window } from "../Window";
import { Files, Search, GitBranch, Bug, Package, FileCode } from "lucide-react";

const FILES = [
  { name: "src", type: "folder", children: [
    { name: "components", type: "folder" },
    { name: "lessons", type: "folder" },
    { name: "main.tsx", type: "file" },
    { name: "app.tsx", type: "file" },
  ]},
  { name: "lessons", type: "folder", children: [
    { name: "algebra-01.md", type: "file" },
    { name: "calculus-intro.md", type: "file" },
  ]},
  { name: "package.json", type: "file" },
  { name: "README.md", type: "file" },
];

const CODE = `// edunexuz/lessons/algebra-01.ts
import { Tutor } from "@/core/tutor";

export const lesson = new Tutor({
  subject: "Algebra",
  level: "Year 9",
  goals: [
    "Solve linear equations in one variable",
    "Translate word problems to algebra",
    "Visualise functions on a coordinate plane",
  ],
});

export async function start() {
  await lesson.warmup();
  return lesson.run({ pace: "calm", ambient: true });
}
`;

function Tree({ items, depth = 0 }: { items: typeof FILES; depth?: number }) {
  return (
    <ul className="space-y-0.5">
      {items.map((it) => (
        <li key={it.name}>
          <div
            className="flex items-center gap-1.5 px-2 py-0.5 rounded text-xs hover:bg-primary/10 cursor-pointer"
            style={{ paddingLeft: 8 + depth * 12 }}
          >
            <span className="text-primary">{it.type === "folder" ? "▾" : "›"}</span>
            <span className="text-foreground/85">{it.name}</span>
          </div>
          {"children" in it && it.children && <Tree items={it.children as typeof FILES} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

export function VSCodeWindow() {
  const [tab, setTab] = useState<"explorer" | "search" | "git" | "debug" | "ext">("explorer");

  return (
    <Window id="vscode">
      <div className="flex h-full bg-surface text-sm">
        {/* Activity bar */}
        <div className="flex flex-col items-center gap-2 py-2 w-11 bg-surface-2 border-r border-border">
          {[
            { k: "explorer" as const, I: Files },
            { k: "search" as const, I: Search },
            { k: "git" as const, I: GitBranch },
            { k: "debug" as const, I: Bug },
            { k: "ext" as const, I: Package },
          ].map(({ k, I }) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`grid place-items-center h-9 w-9 rounded ${
                tab === k ? "text-primary border-l-2 border-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <I className="h-5 w-5" />
            </button>
          ))}
        </div>
        {/* Sidebar */}
        <div className="w-56 bg-surface border-r border-border overflow-auto">
          <div className="px-3 py-2 text-[10px] uppercase tracking-widest text-muted-foreground">Explorer</div>
          <div className="px-1 pb-3">
            <div className="px-2 text-[11px] uppercase tracking-wider text-foreground/70 mb-1">EduNexuZ</div>
            <Tree items={FILES} />
          </div>
        </div>
        {/* Editor */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex items-center bg-surface-2 border-b border-border text-xs">
            <div className="flex items-center gap-2 px-3 py-2 bg-surface border-r border-border text-foreground">
              <FileCode className="h-3.5 w-3.5 text-primary" />
              algebra-01.ts
              <span className="ml-2 text-muted-foreground">×</span>
            </div>
          </div>
          <div className="flex-1 overflow-auto bg-background/70">
            <div className="flex">
              <div className="px-3 py-3 text-right text-xs text-muted-foreground/60 font-mono select-none border-r border-border">
                {CODE.split("\n").map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <pre className="p-3 text-xs font-mono text-foreground/90 leading-5 whitespace-pre overflow-x-auto">
                <code>{CODE}</code>
              </pre>
            </div>
          </div>
          {/* Status bar */}
          <div className="flex items-center justify-between px-3 py-1 bg-primary/80 text-primary-foreground text-[10px] uppercase tracking-widest">
            <div className="flex items-center gap-3">
              <span>⎇ main</span>
              <span>● 0 ⚠ 0</span>
            </div>
            <div className="flex items-center gap-3">
              <span>UTF-8</span>
              <span>TypeScript</span>
              <span>Ln 12, Col 3</span>
            </div>
          </div>
        </div>
      </div>
    </Window>
  );
}
