import { createFileRoute } from "@tanstack/react-router";
import { Award, BookOpen, Mail, MapPin } from "lucide-react";
import { PageHeader, card } from "@/components/AppShell";
import { pageHead } from "@/lib/head";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/profile")({
  head: pageHead("Student Profile", "Your student profile and achievements."),
  component: Profile,
});

const badges = ["12-day streak", "Quiz master", "Early bird", "Note taker"];

function Profile() {
  return (
    <div>
      <PageHeader title="Student Profile" subtitle="Sample profile — sign-in isn't connected yet." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <section className={card + " text-center"}>
          <div className="mx-auto grid size-24 place-items-center rounded-full bg-hero font-display text-3xl font-semibold text-primary-foreground shadow-soft">PS</div>
          <h2 className="mt-4 text-xl font-bold">Priya Sharma</h2>
          <p className="text-muted-foreground">B.Sc. Computer Science · Year 2</p>
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            <p className="flex items-center justify-center gap-2"><Mail className="size-4" />priya.sharma@university.edu</p>
            <p className="flex items-center justify-center gap-2"><MapPin className="size-4" />Riverside University</p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2">
            {[["3.7", "GPA"], ["24", "Credits"], ["86%", "Quiz avg"]].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-muted p-3"><p className="text-lg font-bold">{v}</p><p className="text-xs text-muted-foreground">{l}</p></div>
            ))}
          </div>
        </section>
        <div className="space-y-6">
          <section className={card}>
            <h2 className="mb-4 flex items-center gap-2 font-semibold"><Award className="size-5 text-primary" />Achievements</h2>
            <div className="flex flex-wrap gap-2">{badges.map((b) => <span key={b} className="rounded-full bg-lavender px-3 py-1.5 text-sm font-medium text-accent-foreground">{b}</span>)}</div>
          </section>
          <section className={card}>
            <h2 className="mb-4 flex items-center gap-2 font-semibold"><BookOpen className="size-5 text-primary" />Preferences</h2>
            {["Daily study reminders", "Weekly progress summary", "Quiz suggestions"].map((p, i) => (
              <label key={p} className="flex items-center justify-between border-b py-3 text-sm last:border-0">{p}<Switch defaultChecked={i !== 2} /></label>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
