import { useEffect, useRef, useState } from "react";
import { Window } from "../Window";

interface Line { kind: "in" | "out"; text: string; }

const PROMPT = "operator@edunexuz:~$";

const HELP = [
  "Available commands:",
  "  help              show this help",
  "  ls                list workspace",
  "  whoami            current operator",
  "  cat readme.txt    read project intro",
  "  programs          list tutoring programs",
  "  instructors       list active tutors",
  "  enroll            jump to enrolment form",
  "  theme <name>      change theme (try: ember, sunset, forest...)",
  "  date              current time",
  "  clear             clear screen",
];

export function TerminalWindow() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "EduNexuZ shell — bash 5.2 (warm build)" },
    { kind: "out", text: "Type 'help' to get started." },
    { kind: "out", text: "" },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  function run(cmd: string) {
    const trimmed = cmd.trim();
    const out: Line[] = [{ kind: "in", text: `${PROMPT} ${cmd}` }];
    const [name, ...args] = trimmed.split(/\s+/);

    switch (name) {
      case "":
        break;
      case "help":
        HELP.forEach((l) => out.push({ kind: "out", text: l }));
        break;
      case "ls":
        out.push({ kind: "out", text: "readme.txt  programs/  instructors/  enroll.form  settings.cfg" });
        break;
      case "whoami":
        out.push({ kind: "out", text: "operator (guest session)" });
        break;
      case "date":
        out.push({ kind: "out", text: new Date().toString() });
        break;
      case "cat":
        if (args[0] === "readme.txt") {
          out.push({ kind: "out", text: "EduNexuZ — warm tutoring for the connected generation." });
          out.push({ kind: "out", text: "Math · Sciences · Languages · CS · Test prep." });
        } else out.push({ kind: "out", text: `cat: ${args[0] ?? ""}: no such file` });
        break;
      case "programs":
        ["• Algebra → Calculus", "• Physics, Chemistry, Biology", "• Spanish · French · German",
         "• Python · Web Dev · DSA", "• SAT · IB · A-Level prep"].forEach((l) => out.push({ kind: "out", text: l }));
        break;
      case "instructors":
        ["• Mira K. — Mathematics", "• Diego R. — Physics & Chem", "• Sana A. — Languages",
         "• Theo V. — Computer Science"].forEach((l) => out.push({ kind: "out", text: l }));
        break;
      case "enroll":
        out.push({ kind: "out", text: "→ opening enrol.form…" });
        window.dispatchEvent(new CustomEvent("edunexuz-open-window", { detail: "enroll" }));
        break;
      case "theme":
        if (!args[0]) out.push({ kind: "out", text: "usage: theme <ember|sunset|hearth|dune|forest|midnight|ctos|mocha>" });
        else {
          window.dispatchEvent(new CustomEvent("edunexuz-set-theme", { detail: args[0] }));
          out.push({ kind: "out", text: `theme set → ${args[0]}` });
        }
        break;
      case "clear":
        setLines([]);
        return;
      default:
        out.push({ kind: "out", text: `bash: ${name}: command not found` });
    }
    setLines((ls) => [...ls, ...out, { kind: "out", text: "" }]);
  }

  return (
    <Window id="terminal">
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-full overflow-auto p-3 font-mono text-[12.5px] leading-5 text-foreground/90 bg-background/80 cursor-text"
      >
        {lines.map((l, i) => (
          <div key={i} className={l.kind === "in" ? "text-primary text-glow" : "text-foreground/85"}>
            {l.text || "\u00a0"}
          </div>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(input);
            setInput("");
          }}
          className="flex items-center gap-2"
        >
          <span className="text-primary text-glow shrink-0">{PROMPT}</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoFocus
            spellCheck={false}
            className="flex-1 bg-transparent outline-none text-foreground caret-primary"
          />
        </form>
      </div>
    </Window>
  );
}
