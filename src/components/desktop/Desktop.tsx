import { useEffect, useState } from "react";
import { WindowManagerProvider, useWindowManager, type WindowId } from "@/lib/window-manager";
import { TopBar } from "./TopBar";
import { DesktopIcons } from "./DesktopIcons";
import { Dock } from "./Dock";
import { BootSequence } from "./BootSequence";
import { ReadmeWindow } from "./windows/ReadmeWindow";
import { ProgramsWindow } from "./windows/ProgramsWindow";
import { InstructorsWindow } from "./windows/InstructorsWindow";
import { EnrollWindow } from "./windows/EnrollWindow";
import { Toaster } from "@/components/ui/sonner";

function MobileFallback() {
  return (
    <div className="md:hidden min-h-screen overflow-y-auto bg-background hex-grid">
      <div className="px-5 py-6 space-y-8">
        <header className="font-mono">
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary text-glow">// ctOS network</div>
          <h1 className="text-3xl text-foreground mt-1">EduNexuZ</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Tutoring for the connected generation. Math, sciences, languages, CS and test prep — paired with
            vetted tutors in 24h.
          </p>
        </header>
        <a href="#enroll" className="block text-center py-3 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-sm">▸ Enroll now</a>
        <Section title="Programs">
          <ul className="font-mono text-sm space-y-1.5">
            {["Math (algebra → calculus)", "Physics, chemistry, biology", "Spanish, French, German", "Python, web dev, DSA", "SAT, IB, A-Level prep"].map((t) => (
              <li key={t} className="text-foreground/85">› {t}</li>
            ))}
          </ul>
        </Section>
        <Section title="How it works">
          <ol className="space-y-2 font-mono text-sm text-foreground/85">
            <li><span className="text-primary">01</span> — Free 20-min diagnostic call</li>
            <li><span className="text-primary">02</span> — Matched with a tutor in 24h</li>
            <li><span className="text-primary">03</span> — Weekly sessions + progress tracking</li>
          </ol>
        </Section>
        <Section title="Contact" id="enroll">
          <div className="font-mono text-sm space-y-1.5">
            <div><span className="text-muted-foreground">email:</span> <span className="text-primary">hello@edunexuz.io</span></div>
            <div><span className="text-muted-foreground">phone:</span> +44 20 4538 1102</div>
            <div><span className="text-muted-foreground">hq:</span> London / Berlin</div>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Open this site on a larger screen to use the full ctOS desktop interface.
          </p>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="border border-border bg-surface/60 p-4">
      <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-primary text-glow mb-3">// {title}</h2>
      {children}
    </section>
  );
}

function DesktopInner({ initialOpen }: { initialOpen?: WindowId }) {
  const { open } = useWindowManager();
  useEffect(() => {
    if (initialOpen && initialOpen !== "readme") open(initialOpen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative flex flex-col h-screen w-screen overflow-hidden bg-background">
      <TopBar />
      <main className="relative flex-1 hex-grid">
        <DesktopIcons />
        <div className="absolute inset-0 grid place-items-center pointer-events-none select-none">
          <div className="text-center font-mono">
            <div className="text-primary/15 text-glow text-[10vw] leading-none tracking-widest">EDUNEXUZ</div>
            <div className="text-cyan-signal/40 text-xs uppercase tracking-[0.5em] mt-2">// ctOS // tutoring network</div>
          </div>
        </div>
        <ReadmeWindow />
        <ProgramsWindow />
        <InstructorsWindow />
        <EnrollWindow />
        <Dock />
      </main>
    </div>
  );
}

export function Desktop({ initialOpen }: { initialOpen?: WindowId }) {
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("edunexuz-booted") === "1") setBooted(true);
  }, []);

  function done() {
    sessionStorage.setItem("edunexuz-booted", "1");
    setBooted(true);
  }

  return (
    <WindowManagerProvider>
      {!booted && <BootSequence onDone={done} />}
      <div className="hidden md:block">
        <DesktopInner initialOpen={initialOpen} />
      </div>
      <MobileFallback />
      <Toaster />
    </WindowManagerProvider>
  );
}
