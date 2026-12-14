import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, Trash2 } from "lucide-react";
import { PageHeader, card } from "@/components/AppShell";
import { pageHead } from "@/lib/head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/notes")({
  head: pageHead("My Notes", "Organise your lecture notes by course."),
  component: Notes,
});

type Note = { id: number; title: string; course: string; body: string; tone: string };
const tones = ["bg-lavender", "bg-sky", "bg-mint", "bg-peach"];
const initial: Note[] = [
  { id: 1, title: "Tree traversals", course: "CS 201", body: "In-order: left, root, right → sorted output for BSTs.\nPre-order: root first. Post-order: root last.", tone: "bg-lavender" },
  { id: 2, title: "Eigenvalues", course: "MATH 220", body: "Solve det(A − λI) = 0. Each λ gives eigenvectors in the null space of (A − λI).", tone: "bg-sky" },
  { id: 3, title: "SN1 vs SN2", course: "CHEM 230", body: "SN2: one step, backside attack, inversion.\nSN1: carbocation intermediate, racemic mix.", tone: "bg-mint" },
  { id: 4, title: "Causes of WWI", course: "HIST 110", body: "Militarism, Alliances, Imperialism, Nationalism (MAIN). Trigger: assassination of Franz Ferdinand.", tone: "bg-peach" },
];

function Notes() {
  const [notes, setNotes] = useState(initial);
  const [q, setQ] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const shown = notes.filter((n) => (n.title + n.body + n.course).toLowerCase().includes(q.toLowerCase()));
  const add = () => {
    if (!title.trim()) return;
    setNotes((n) => [{ id: Date.now(), title, course: "General", body, tone: tones[n.length % 4] ?? "bg-lavender" }, ...n]);
    setTitle(""); setBody("");
  };
  return (
    <div>
      <PageHeader title="My Notes" subtitle="New notes stay until you refresh — saving isn't connected yet." />
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <form className={card + " h-fit space-y-3"} onSubmit={(e) => { e.preventDefault(); add(); }}>
          <h2 className="font-semibold">New note</h2>
          <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea placeholder="Write something…" rows={5} value={body} onChange={(e) => setBody(e.target.value)} />
          <Button type="submit" className="w-full rounded-full"><Plus className="size-4" /> Add note</Button>
        </form>
        <div>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="rounded-full bg-card pl-9" placeholder="Search notes" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {shown.map((n) => (
              <article key={n.id} className={`group rounded-3xl p-5 ${n.tone} animate-rise transition-transform hover:-translate-y-1`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0"><p className="text-xs font-semibold text-muted-foreground">{n.course}</p><h3 className="truncate font-semibold">{n.title}</h3></div>
                  <button aria-label="Delete note" onClick={() => setNotes((all) => all.filter((x) => x.id !== n.id))} className="rounded-full p-1.5 text-muted-foreground hover:bg-card"><Trash2 className="size-4" /></button>
                </div>
                <p className="mt-2 whitespace-pre-line text-sm">{n.body}</p>
              </article>
            ))}
            {shown.length === 0 && <p className="text-muted-foreground">No notes match your search.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
