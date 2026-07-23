import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow } from "@/components/ui-bits";
import { ArrowRight, ArrowLeft, Sparkles, Check } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/assessment")({
  head: () => ({
    meta: [
      { title: "Self-check-in · DISHA" },
      { name: "description", content: "A gentle 3-minute assessment to help you name how you're feeling — and what might help next." },
      { property: "og:title", content: "Self-check-in · DISHA" },
      { property: "og:description", content: "A gentle 3-minute assessment." },
    ],
  }),
  component: Assessment,
});

const questions = [
  { q: "How often has your sleep felt off in the last two weeks?", opts: ["Not at all", "A few nights", "Most nights", "Almost every night"] },
  { q: "When you think about the week ahead, how does your body feel?", opts: ["Calm", "A little tight", "Restless", "Bracing for impact"] },
  { q: "How connected have you felt to friends lately?", opts: ["Very", "Okay", "A bit alone", "Really alone"] },
  { q: "How often do small tasks feel too heavy?", opts: ["Rarely", "Sometimes", "Often", "Constantly"] },
  { q: "How kindly are you talking to yourself?", opts: ["Kindly", "Neutral", "Harshly", "Cruel, honestly"] },
];

function Assessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = step >= questions.length;
  const progress = ((step) / questions.length) * 100;

  const score = answers.reduce((a, b) => a + b, 0);
  const band =
    score < 4 ? { t: "Steady", c: "var(--mint)", d: "You're mostly okay — a few small dips are normal. Keep noticing." }
    : score < 8 ? { t: "Stretched", c: "var(--butter)", d: "You're carrying more than usual. A journaling habit and one honest conversation this week could help." }
    : score < 12 ? { t: "Struggling", c: "var(--coral)", d: "This is a lot. It might be time to speak to someone — start with a counselor session." }
    : { t: "Overwhelmed", c: "var(--lavender)", d: "Please don't do this alone. Book a session today or open crisis support if things feel urgent." };

  return (
    <main className="container-editorial py-12 md:py-20">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between">
          <Eyebrow>Self check-in · 3 min</Eyebrow>
          <div className="text-xs text-muted-foreground">{done ? "Done" : `${step + 1} of ${questions.length}`}</div>
        </div>

        <div className="mt-3 h-1.5 rounded-full bg-secondary overflow-hidden">
          <div className="h-full bg-primary transition-all duration-500" style={{ width: done ? "100%" : `${progress}%` }}/>
        </div>

        <div className="mt-16 min-h-[52vh]">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div key={step} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}>
                <h2 className="font-display text-5xl md:text-6xl leading-[1.02] tracking-tight">
                  {questions[step].q}
                </h2>
                <div className="mt-10 grid gap-3">
                  {questions[step].opts.map((o, i) => (
                    <button
                      key={o}
                      onClick={() => {
                        const next = [...answers]; next[step] = i; setAnswers(next); setStep(step + 1);
                      }}
                      className="text-left group rounded-3xl border border-border bg-card px-6 py-5 hover:border-primary hover:bg-secondary transition flex items-center justify-between"
                    >
                      <span className="text-lg">{o}</span>
                      <span className="grid place-items-center h-8 w-8 rounded-full border border-border group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition">
                        <ArrowRight className="h-4 w-4"/>
                      </span>
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button onClick={() => setStep(step - 1)} className="mt-6 text-sm text-muted-foreground inline-flex items-center gap-1.5">
                    <ArrowLeft className="h-3.5 w-3.5"/>Back
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold"><Sparkles className="h-3.5 w-3.5"/>Your check-in</div>
                <h2 className="mt-6 font-display text-6xl md:text-8xl leading-[0.95] tracking-tight">
                  You're feeling <em className="italic" style={{ color: band.c }}>{band.t.toLowerCase()}</em>.
                </h2>
                <p className="mt-6 text-lg text-muted-foreground max-w-xl">{band.d}</p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {[
                    { t: "Start a mood journal", d: "Two taps a day builds a real map of you.", to: "/journal" },
                    { t: "Read: The quiet epidemic", d: "A long read on the shape of teen anxiety.", to: "/resources" },
                    { t: "Talk to a counselor", d: "Farah has an opening tonight at 8:15 pm.", to: "/counselors" },
                    { t: "Join the room", d: "Post anonymously in #anxiety.", to: "/community" },
                  ].map((c) => (
                    <a key={c.t} href={c.to} className="rounded-3xl border border-border bg-card p-6 hover:-translate-y-0.5 transition">
                      <div className="font-display text-2xl leading-tight">{c.t}</div>
                      <div className="text-sm text-muted-foreground mt-2">{c.d}</div>
                    </a>
                  ))}
                </div>

                <button
                  onClick={() => { setStep(0); setAnswers([]); }}
                  className="mt-10 text-sm text-muted-foreground underline"
                >Take it again</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
