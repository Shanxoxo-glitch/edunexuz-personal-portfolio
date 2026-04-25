import { useState } from "react";
import { Calculator, FlaskConical, Languages, Code, GraduationCap } from "lucide-react";
import { Window } from "../Window";
import { useWindowManager } from "@/lib/window-manager";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "math", label: "Math", Icon: Calculator },
  { id: "science", label: "Sciences", Icon: FlaskConical },
  { id: "lang", label: "Languages", Icon: Languages },
  { id: "cs", label: "Computer Science", Icon: Code },
  { id: "prep", label: "Test Prep", Icon: GraduationCap },
] as const;

type Cat = typeof CATEGORIES[number]["id"];

interface Program {
  cat: Cat;
  title: string;
  level: string;
  duration: string;
  format: string;
  desc: string;
}

const PROGRAMS: Program[] = [
  { cat: "math", title: "Algebra Foundations", level: "Secondary", duration: "8 weeks", format: "1-on-1 online", desc: "Rebuild fluency with linear equations, functions and graphing through guided problem sets." },
  { cat: "math", title: "Calculus Bootcamp", level: "University", duration: "10 weeks", format: "1-on-1 online", desc: "Limits, derivatives and integrals — paced for first-year STEM students who need traction fast." },
  { cat: "math", title: "Geometry & Trig", level: "Secondary", duration: "6 weeks", format: "Group online", desc: "Visual reasoning, proofs, unit circle mastery. Small cohorts, weekly challenges." },
  { cat: "science", title: "Physics: Mechanics", level: "Secondary / IB", duration: "8 weeks", format: "1-on-1", desc: "Newtonian mechanics with intuition-first explanations and exam-style problem drills." },
  { cat: "science", title: "Chemistry Essentials", level: "Secondary", duration: "8 weeks", format: "Online", desc: "Stoichiometry, bonding, organic basics — taught with worked examples and spaced revision." },
  { cat: "science", title: "Biology for A-Level", level: "A-Level", duration: "10 weeks", format: "1-on-1", desc: "Cell biology, genetics and ecology with mark-scheme-aligned exam technique." },
  { cat: "lang", title: "Spanish Conversation", level: "All levels", duration: "Ongoing", format: "1-on-1 online", desc: "Native-speaker tutors, real conversations, structured grammar built around what you actually want to say." },
  { cat: "lang", title: "French B1 → B2", level: "Intermediate", duration: "12 weeks", format: "1-on-1", desc: "Push past plateau with reading, writing and speaking workouts calibrated to DELF rubrics." },
  { cat: "lang", title: "German Beginner", level: "A0 → A2", duration: "10 weeks", format: "Group", desc: "Practical German for travel, study and work — small group, weekly speaking labs." },
  { cat: "cs", title: "Python from Zero", level: "Beginner", duration: "8 weeks", format: "1-on-1 online", desc: "Build real CLI tools and your first web scraper. No prior coding required." },
  { cat: "cs", title: "Data Structures & Algorithms", level: "University", duration: "12 weeks", format: "1-on-1", desc: "Whiteboard-style sessions targeting university coursework and technical interviews." },
  { cat: "cs", title: "Web Dev Crash Course", level: "Beginner", duration: "6 weeks", format: "Group online", desc: "HTML, CSS, JS and React fundamentals — ship a personal site by week six." },
  { cat: "prep", title: "SAT Math + Verbal", level: "High School", duration: "12 weeks", format: "1-on-1", desc: "Diagnostic-led plan, weekly timed sections and detailed score-band tracking." },
  { cat: "prep", title: "IB Diploma Support", level: "IB DP", duration: "Ongoing", format: "1-on-1 online", desc: "Subject-specific tutoring across HL/SL plus EE and IA mentoring." },
  { cat: "prep", title: "A-Level Revision Sprint", level: "Year 13", duration: "6 weeks", format: "1-on-1", desc: "Targeted revision in your weakest topics, exam-board specific past-paper drills." },
];

export function ProgramsWindow() {
  const [cat, setCat] = useState<Cat>("math");
  const { open } = useWindowManager();
  const list = PROGRAMS.filter((p) => p.cat === cat);

  return (
    <Window id="programs">
      <div className="flex h-full">
        <aside className="w-48 shrink-0 border-r border-border bg-surface-2/60 py-3 font-mono text-xs uppercase tracking-wider">
          <div className="px-3 pb-2 text-[10px] text-muted-foreground">/ subjects</div>
          {CATEGORIES.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setCat(id)}
              className={cn(
                "flex items-center gap-2 w-full px-3 py-2 text-left transition-colors border-l-2",
                cat === id
                  ? "bg-primary/15 text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground hover:bg-surface"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </aside>
        <div className="flex-1 overflow-auto p-5">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
            ./programs/{cat} <span className="text-primary">— {list.length} entries</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {list.map((p) => (
              <div key={p.title} className="border border-border bg-surface/60 p-4 hover:border-primary/60 transition-colors group">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-mono text-sm text-foreground group-hover:text-primary transition-colors">{p.title}</h3>
                  <span className="font-mono text-[10px] text-primary border border-primary/40 px-1.5 py-0.5 uppercase tracking-wider whitespace-nowrap">{p.level}</span>
                </div>
                <p className="text-xs text-foreground/70 leading-relaxed mb-3">{p.desc}</p>
                <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  <span>⏱ {p.duration}</span>
                  <span>◇ {p.format}</span>
                </div>
                <button
                  onClick={() => open("enroll")}
                  className="mt-3 w-full py-1.5 text-[11px] font-mono uppercase tracking-widest border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  ▸ Enroll
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}
