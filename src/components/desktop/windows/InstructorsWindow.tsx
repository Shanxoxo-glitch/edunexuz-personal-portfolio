import { useState } from "react";
import { Users, BookText } from "lucide-react";
import { Window } from "../Window";
import { WindowSidebar } from "../WindowSidebar";
import { cn } from "@/lib/utils";

const TUTORS = [
  { name: "Maya Okafor", subjects: "Calculus · Linear Algebra", years: 7, rating: 4.9, bio: "MIT mathematics PhD candidate. Specialises in unblocking students stuck on proofs and abstract concepts." },
  { name: "Daniel Reyes", subjects: "Physics · IB / A-Level", years: 9, rating: 4.8, bio: "Former CERN researcher turned teacher. Makes mechanics and EM feel obvious." },
  { name: "Sofia Lindqvist", subjects: "Spanish · French", years: 6, rating: 5.0, bio: "Polyglot tutor based in Berlin. Conversation-first, grammar-when-you-need-it." },
  { name: "Arjun Patel", subjects: "Python · DSA · Web Dev", years: 5, rating: 4.9, bio: "Senior engineer at a Series-B startup. Coaches beginners and CS undergrads alike." },
  { name: "Nora Brennan", subjects: "Chemistry · Biology", years: 11, rating: 4.9, bio: "Veteran A-Level tutor with a knack for diagrams that finally make organic chem click." },
  { name: "Tomás Ribeiro", subjects: "SAT · IB · A-Level", years: 8, rating: 4.8, bio: "Test-prep strategist. Built the diagnostic engine behind our matching system." },
];

function Tutors() {
  return (
    <div className="p-6">
      <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
        ./tutors <span className="text-primary">— {TUTORS.length} active operators</span>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {TUTORS.map((t) => (
          <div key={t.name} className="border border-border bg-surface/60 p-4 flex gap-3 hover:border-primary/60 transition-colors">
            <div className="shrink-0 grid place-items-center h-14 w-14 border border-border bg-surface text-primary font-mono">
              {t.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-mono text-sm text-foreground truncate">{t.name}</h3>
                <span className="font-mono text-[10px] text-primary">★ {t.rating}</span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-signal mb-1.5">{t.subjects}</div>
              <p className="text-xs text-foreground/70 leading-relaxed">{t.bio}</p>
              <div className="font-mono text-[10px] text-muted-foreground mt-2">⏳ {t.years} yrs experience</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const POSTS = [
  { title: "How to actually revise: spaced repetition without the cult", read: "6 min", tag: "study-science" },
  { title: "Why your math anxiety is a feedback loop (and how to break it)", read: "8 min", tag: "mindset" },
  { title: "SAT verbal: the four passage types and how to attack each one", read: "11 min", tag: "test-prep" },
  { title: "Learning a language fast: the input vs. output ratio that works", read: "7 min", tag: "languages" },
  { title: "Reading research papers as a high-school student", read: "5 min", tag: "study-skills" },
  { title: "From copy-pasting to coding: a beginner's first 30 days", read: "9 min", tag: "computer-science" },
];

function FieldNotes() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="p-6">
      <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
        ./field-notes <span className="text-primary">— learning intel from the network</span>
      </div>
      <ul className="divide-y divide-border border border-border bg-surface/40">
        {POSTS.map((p, i) => (
          <li key={p.title}>
            <button
              onClick={() => setActive(active === i ? null : i)}
              className={cn(
                "w-full text-left p-4 hover:bg-primary/5 transition-colors flex items-center justify-between gap-4",
                active === i && "bg-primary/10"
              )}
            >
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-widest text-primary">{p.tag}</div>
                <div className="text-sm text-foreground/90 truncate">{p.title}</div>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground whitespace-nowrap">{p.read}</span>
            </button>
            {active === i && (
              <div className="px-4 pb-4 text-xs text-foreground/75 leading-relaxed border-t border-border bg-background/30">
                <p className="pt-3">
                  Preview not available offline. Full article is part of our member newsletter — drop us a
                  request via <span className="text-primary">enroll.form</span> to get on the list.
                </p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InstructorsWindow() {
  return (
    <Window id="instructors">
      <WindowSidebar
        tabs={[
          { id: "tutors", label: "Tutors", icon: <Users className="h-3.5 w-3.5" />, content: <Tutors /> },
          { id: "notes", label: "Field notes", icon: <BookText className="h-3.5 w-3.5" />, content: <FieldNotes /> },
        ]}
      />
    </Window>
  );
}
