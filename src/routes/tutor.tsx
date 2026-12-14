import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bot, Info, Send, Sparkles } from "lucide-react";
import { PageHeader, card } from "@/components/AppShell";
import { pageHead } from "@/lib/head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/tutor")({
  head: pageHead("AI Tutor", "Ask questions about your courses."),
  component: Tutor,
});

type Msg = { from: "you" | "tutor"; text: string };
const sample: Msg[] = [
  { from: "you", text: "Can you explain what a binary search tree is?" },
  { from: "tutor", text: "Sure! A binary search tree stores values so that every node's left child is smaller and its right child is larger. That ordering lets you find a value in about log₂(n) steps instead of checking every item." },
  { from: "you", text: "So searching 1,000 items takes about 10 steps?" },
  { from: "tutor", text: "Exactly — as long as the tree stays balanced. An unbalanced tree can degrade to a linked list, which is why AVL and red-black trees exist." },
];
const prompts = ["Explain eigenvectors simply", "Quiz me on SN1 vs SN2", "Summarise the French Revolution"];

function Tutor() {
  const [msgs, setMsgs] = useState<Msg[]>(sample);
  const [text, setText] = useState("");
  const send = (t: string) => {
    if (!t.trim()) return;
    setMsgs((m) => [...m, { from: "you", text: t }, { from: "tutor", text: "The AI tutor isn't connected yet, so I can't answer this one. This is a preview of how the conversation will look." }]);
    setText("");
  };
  return (
    <div>
      <PageHeader title="AI Tutor" subtitle="Ask anything about your courses." />
      <div className="mb-4 flex items-start gap-2 rounded-2xl bg-sky p-3 text-sm text-secondary-foreground animate-rise">
        <Info className="mt-0.5 size-4 shrink-0" /> Preview only: the conversation below is sample content and the tutor isn't connected to AI yet.
      </div>
      <div className={card + " flex h-[60vh] flex-col p-0"}>
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {msgs.map((m, i) => (
            <div key={i} className={`flex gap-3 animate-rise ${m.from === "you" ? "justify-end" : ""}`}>
              {m.from === "tutor" && <div className="grid size-8 shrink-0 place-items-center rounded-full bg-hero text-primary-foreground"><Bot className="size-4" /></div>}
              <p className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.from === "you" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{m.text}</p>
            </div>
          ))}
        </div>
        <div className="border-t p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {prompts.map((p) => (
              <button key={p} onClick={() => send(p)} className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground hover:opacity-80">
                <Sparkles className="size-3" />{p}
              </button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-2">
            <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question…" className="rounded-full" />
            <Button type="submit" size="icon" className="shrink-0 rounded-full" aria-label="Send"><Send className="size-4" /></Button>
          </form>
        </div>
      </div>
    </div>
  );
}
