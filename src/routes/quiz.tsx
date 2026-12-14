import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { PageHeader, card } from "@/components/AppShell";
import { pageHead } from "@/lib/head";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { questions, scoreQuiz } from "@/lib/quiz";

export const Route = createFileRoute("/quiz")({
  head: pageHead("Interactive Quiz", "Test yourself with quick multiple-choice quizzes."),
  component: Quiz,
});

function Quiz() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const done = i >= questions.length;
  const q = questions[i];
  const next = () => {
    if (picked === null) return;
    setAnswers((a) => [...a, picked]); setPicked(null); setI((x) => x + 1);
  };
  const restart = () => { setI(0); setAnswers([]); setPicked(null); };
  if (done || !q) {
    const score = scoreQuiz(answers);
    return (
      <div>
        <PageHeader title="Quiz complete" subtitle="Mixed review · 5 questions" />
        <div className={card + " mx-auto max-w-lg text-center"}>
          <p className="font-display text-6xl font-semibold text-primary">{score}/{questions.length}</p>
          <p className="mt-2 text-muted-foreground">{score >= 4 ? "Brilliant work! 🎉" : "Good effort — review and try again."}</p>
          <Button onClick={restart} className="mt-6 rounded-full"><RotateCcw className="size-4" /> Try again</Button>
        </div>
      </div>
    );
  }
  return (
    <div>
      <PageHeader title="Interactive Quiz" subtitle={`Mixed review · ${q.course}`} />
      <div className={card + " mx-auto max-w-2xl"} key={i}>
        <div className="mb-2 flex justify-between text-sm text-muted-foreground"><span>Question {i + 1} of {questions.length}</span><span>{answers.length ? `${scoreQuiz(answers)} correct` : ""}</span></div>
        <Progress value={(i / questions.length) * 100} className="mb-6 h-2" />
        <h2 className="text-xl font-semibold">{q.q}</h2>
        <div className="mt-5 space-y-3">
          {q.options.map((o, idx) => {
            const reveal = picked !== null;
            const right = idx === q.answer;
            const state = reveal && right ? "border-primary bg-accent" : reveal && idx === picked ? "border-destructive bg-destructive/10" : "hover:border-ring hover:bg-muted";
            return (
              <button key={o} disabled={reveal} onClick={() => setPicked(idx)} className={`flex w-full items-center justify-between rounded-2xl border-2 p-4 text-left font-medium transition-colors ${state}`}>
                {o}
                {reveal && right && <CheckCircle2 className="size-5 text-primary" />}
                {reveal && !right && idx === picked && <XCircle className="size-5 text-destructive" />}
              </button>
            );
          })}
        </div>
        {picked !== null && <p className="mt-4 rounded-2xl bg-sky p-3 text-sm animate-rise">{q.why}</p>}
        <Button onClick={next} disabled={picked === null} className="mt-6 w-full rounded-full">{i === questions.length - 1 ? "See results" : "Next question"}</Button>
      </div>
    </div>
  );
}
