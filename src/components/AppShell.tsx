import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { BookOpen, Bot, CalendarDays, GraduationCap, LayoutDashboard, ListChecks, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home", icon: LayoutDashboard },
  { to: "/tutor", label: "AI Tutor", icon: Bot },
  { to: "/notes", label: "My Notes", icon: BookOpen },
  { to: "/quiz", label: "Quiz", icon: ListChecks },
  { to: "/planner", label: "Planner", icon: CalendarDays },
  { to: "/profile", label: "Profile", icon: UserRound },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const active = (to: string) => (to === "/" ? path === "/" : path.startsWith(to));
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r bg-sidebar p-5 md:flex">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="grid size-10 place-items-center rounded-2xl bg-hero text-primary-foreground shadow-soft">
            <GraduationCap className="size-5" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold leading-none">StudyMate AI</p>
            <p className="text-xs text-muted-foreground">Your study companion</p>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {nav.map((n) => (
            <Link key={n.to} to={n.to}
              className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active(n.to) ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
              <n.icon className="size-4.5" />{n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-sky p-4 text-sm">
          <p className="font-semibold text-secondary-foreground">Demo mode</p>
          <p className="mt-1 text-xs text-muted-foreground">Sample data only. AI, sign-in and saving aren't connected yet.</p>
        </div>
      </aside>
      <main className="pb-24 md:pb-10 md:pl-64">
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-8 md:pt-10">{children}</div>
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t bg-card/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        {nav.map((n) => (
          <Link key={n.to} to={n.to}
            className={cn("flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium",
              active(n.to) ? "text-primary" : "text-muted-foreground")}>
            <n.icon className="size-5" /><span className="truncate">{n.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return (
    <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 animate-rise">
      <div className="min-w-0">
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-1 text-muted-foreground">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export const card = "rounded-3xl border bg-card p-5 shadow-soft animate-rise";
