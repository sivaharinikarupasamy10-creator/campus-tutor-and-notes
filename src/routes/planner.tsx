import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader, card } from "@/components/AppShell";
import { pageHead } from "@/lib/head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/planner")({
  head: pageHead("Study Planner", "Plan your study week and tick off tasks."),
  component: Planner,
});

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
type Task = { id: number; day: string; title: string; done: boolean };
const seed: Task[] = [
  { id: 1, day: "Mon", title: "Review binary trees", done: true },
  { id: 2, day: "Mon", title: "Eigenvalues problem set", done: false },
  { id: 3, day: "Tue", title: "Chem lab report draft", done: false },
  { id: 4, day: "Wed", title: "Read HIST ch. 7", done: false },
  { id: 5, day: "Thu", title: "Linear Algebra quiz", done: false },
  { id: 6, day: "Fri", title: "Group project meeting", done: false },
  { id: 7, day: "Sat", title: "Mock exam: CS 201", done: false },
];

function Planner() {
  const [tasks, setTasks] = useState(seed);
  const [day, setDay] = useState("Mon");
  const [title, setTitle] = useState("");
  const doneCount = tasks.filter((t) => t.done).length;
  return (
    <div>
      <PageHeader title="Study Planner" subtitle={`Week of 14 December · ${doneCount}/${tasks.length} tasks done`} />
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1 animate-rise">
        {days.map((d, idx) => (
          <button key={d} onClick={() => setDay(d)} className={`flex w-16 shrink-0 flex-col items-center rounded-2xl py-3 text-sm font-semibold transition-colors ${day === d ? "bg-primary text-primary-foreground shadow-soft" : "bg-card text-muted-foreground hover:bg-muted"}`}>
            {d}<span className="text-lg">{14 + idx}</span>
          </button>
        ))}
      </div>
      <div className={card + " max-w-2xl"}>
        <h2 className="mb-4 font-semibold">{day} tasks</h2>
        <ul className="space-y-2">
          {tasks.filter((t) => t.day === day).map((t) => (
            <li key={t.id} className="flex items-center gap-3 rounded-2xl bg-muted p-3">
              <Checkbox id={`t${t.id}`} checked={t.done} onCheckedChange={() => setTasks((all) => all.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} />
              <label htmlFor={`t${t.id}`} className={`flex-1 text-sm font-medium ${t.done ? "text-muted-foreground line-through" : ""}`}>{t.title}</label>
            </li>
          ))}
          {!tasks.some((t) => t.day === day) && <p className="text-sm text-muted-foreground">Nothing planned — enjoy a breather.</p>}
        </ul>
        <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!title.trim()) return; setTasks((a) => [...a, { id: Date.now(), day, title, done: false }]); setTitle(""); }}>
          <Input placeholder={`Add a task for ${day}`} value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-full" />
          <Button type="submit" className="shrink-0 rounded-full"><Plus className="size-4" /> Add</Button>
        </form>
      </div>
    </div>
  );
}
