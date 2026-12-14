import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, BookOpen, CalendarDays, Flame, ListChecks, Target, Trophy } from "lucide-react";
import { card } from "@/components/AppShell";
import { pageHead } from "@/lib/head";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/")({
  head: pageHead("Dashboard", "Your study overview: courses, tasks and progress."),
  component: Index,
});

const courses = [
  { name: "Data Structures", code: "CS 201", progress: 72, tone: "bg-lavender" },
  { name: "Linear Algebra", code: "MATH 220", progress: 54, tone: "bg-sky" },
  { name: "Organic Chemistry", code: "CHEM 230", progress: 38, tone: "bg-mint" },
  { name: "World History", code: "HIST 110", progress: 85, tone: "bg-peach" },
];
const today = [
  { time: "09:00", title: "Review binary trees", tag: "CS 201" },
  { time: "13:30", title: "Eigenvalues problem set", tag: "MATH 220" },
  { time: "18:00", title: "Lab report draft", tag: "CHEM 230" },
];
const stats = [
  { label: "Study streak", value: "12 days", icon: Flame },
  { label: "Hours this week", value: "18.5 h", icon: Target },
  { label: "Quiz average", value: "86%", icon: Trophy },
];
const quick = [
  { to: "/tutor", label: "Ask the tutor", icon: Bot },
  { to: "/notes", label: "Open notes", icon: BookOpen },
  { to: "/quiz", label: "Take a quiz", icon: ListChecks },
  { to: "/planner", label: "Plan your week", icon: CalendarDays },
] as const;

function Index() {
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-hero p-6 text-primary-foreground shadow-soft animate-rise sm:p-8">
        <p className="text-sm opacity-80">Monday, 14 December</p>
        <h1 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">Good morning, Priya ✨</h1>
        <p className="mt-2 max-w-lg opacity-90">You have 3 study sessions today and a Linear Algebra quiz on Thursday.</p>
        <Link to="/planner" className="mt-5 inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5">
          View today's plan <ArrowRight className="size-4" />
        </Link>
        <div className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-card/10" />
        <div className="pointer-events-none absolute -bottom-16 right-24 size-40 rounded-full bg-card/10" />
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className={card + " flex items-center gap-4"}>
            <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground"><s.icon className="size-5" /></div>
            <div><p className="text-xs text-muted-foreground">{s.label}</p><p className="text-xl font-bold">{s.value}</p></div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className={card}>
          <h2 className="mb-4 text-lg font-semibold">My courses</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {courses.map((c) => (
              <div key={c.code} className={`rounded-2xl p-4 ${c.tone} transition-transform hover:-translate-y-0.5`}>
                <p className="text-xs font-semibold text-muted-foreground">{c.code}</p>
                <p className="font-semibold">{c.name}</p>
                <Progress value={c.progress} className="mt-3 h-2 bg-card" />
                <p className="mt-1 text-xs text-muted-foreground">{c.progress}% complete</p>
              </div>
            ))}
          </div>
        </section>
        <section className={card}>
          <h2 className="mb-4 text-lg font-semibold">Today</h2>
          <ul className="space-y-3">
            {today.map((t) => (
              <li key={t.time} className="flex items-center gap-3 rounded-2xl bg-muted p-3">
                <span className="w-12 shrink-0 text-sm font-bold text-primary">{t.time}</span>
                <div className="min-w-0"><p className="truncate font-medium">{t.title}</p><p className="text-xs text-muted-foreground">{t.tag}</p></div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {quick.map((q) => (
          <Link key={q.to} to={q.to} className={card + " flex flex-col items-start gap-3 transition-transform hover:-translate-y-1"}>
            <q.icon className="size-6 text-primary" /><span className="font-semibold">{q.label}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
