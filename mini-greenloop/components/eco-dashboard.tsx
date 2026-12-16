"use client"

import { useState } from "react"
import { BusFront, Check, Droplet, Leaf, Recycle, Sprout, Trophy } from "lucide-react"
import { EcoActionCard, type EcoAction } from "@/components/eco-action-card"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const actions: EcoAction[] = [
  {
    id: "bottle",
    title: "Use a reusable water bottle",
    description: "Refill your favorite bottle and skip disposable plastic today.",
    category: "Everyday habit",
    icon: Droplet,
  },
  {
    id: "plastic",
    title: "Avoid single-use plastic",
    description: "Choose a reusable bag, cup, or container on your next outing.",
    category: "Less waste",
    icon: Recycle,
  },
  {
    id: "transport",
    title: "Choose public transport",
    description: "Take the bus or train and make your commute a lighter one.",
    category: "Greener travel",
    icon: BusFront,
  },
]

export function EcoDashboard() {
  const [completedActions, setCompletedActions] = useState<string[]>([])
  const totalActions = actions.length
  const completedCount = completedActions.length
  const points = completedCount * 10
  const progress = Math.round((completedCount / totalActions) * 100)
  const allComplete = completedCount === totalActions

  function completeAction(id: string) {
    setCompletedActions((current) => current.includes(id) ? current : [...current, id])
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/80 bg-card/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#home" className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" aria-label="GreenLoop home">
            <span className="grid size-10 place-items-center rounded-[14px] bg-primary text-primary-foreground"><Sprout className="size-5" aria-hidden="true" /></span>
            <span className="text-lg font-bold tracking-tight">GreenLoop</span>
          </a>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="hidden sm:inline">A little better, every day</span>
            <span className="grid size-9 place-items-center rounded-full bg-secondary text-primary" aria-hidden="true"><Leaf className="size-4" /></span>
          </div>
        </div>
      </header>

      <main id="home" className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:gap-10 lg:py-14">
        <section className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <Badge variant="secondary" className="w-fit rounded-full px-3 py-1.5 text-xs font-semibold tracking-[0.12em] uppercase">Your daily reset</Badge>
            <h1 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-[2.75rem]">Make every small action count.</h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">Simple choices add up. Pick a few thoughtful actions and give your day a greener loop.</p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-border/80 bg-card px-4 py-3 shadow-sm">
            <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary"><Trophy className="size-5" aria-hidden="true" /></span>
            <div>
              <p className="text-xs font-medium text-muted-foreground">Your eco points</p>
              <p className="text-xl font-bold tabular-nums tracking-tight" aria-live="polite">{points} <span className="text-sm font-medium text-muted-foreground">pts</span></p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2" aria-label="Today's summary">
          <Card className="border-border/80 bg-card shadow-sm">
            <CardContent className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium text-muted-foreground">Actions completed</p>
                <p className="text-2xl font-semibold tracking-tight tabular-nums" aria-live="polite">{completedCount}<span className="text-base font-medium text-muted-foreground"> / {totalActions}</span></p>
              </div>
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary"><Check className="size-5" aria-hidden="true" /></span>
            </CardContent>
          </Card>
          <Card className="border-border/80 bg-card shadow-sm">
            <CardContent className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium text-muted-foreground">Daily progress</p>
                <p className="text-2xl font-semibold tracking-tight tabular-nums" aria-live="polite">{progress}<span className="text-base font-medium text-muted-foreground">%</span></p>
              </div>
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary"><Leaf className="size-5" aria-hidden="true" /></span>
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="actions-heading" className="flex flex-col gap-5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Today&apos;s opportunities</p>
              <h2 id="actions-heading" className="text-2xl font-semibold tracking-tight">Small steps, real impact</h2>
            </div>
            <p className="text-sm text-muted-foreground">Each completed action earns 10 points</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {actions.map((action) => (
              <EcoActionCard
                key={action.id}
                action={action}
                completed={completedActions.includes(action.id)}
                onComplete={completeAction}
              />
            ))}
          </div>
        </section>

        <Card className="overflow-hidden border-border/80 bg-card shadow-sm">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Your daily progress</p>
              <CardTitle className="text-lg font-semibold tracking-tight">Keep your green streak going</CardTitle>
            </div>
            <Badge variant="outline" className="shrink-0 rounded-full px-3 py-1 tabular-nums">{completedCount} of {totalActions}</Badge>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pb-6">
            <Progress value={progress} aria-label="Daily eco actions completed" className="gap-0 [&_[data-slot=progress-track]]:h-3 [&_[data-slot=progress-track]]:rounded-full [&_[data-slot=progress-indicator]]:rounded-full [&_[data-slot=progress-indicator]]:bg-primary" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{allComplete ? "All of today's actions are complete." : `${totalActions - completedCount} ${totalActions - completedCount === 1 ? "action" : "actions"} left for today`}</span>
              <span className="font-semibold tabular-nums text-primary">{progress}%</span>
            </div>
            {allComplete && (
              <div role="status" className="flex items-start gap-3 rounded-xl bg-secondary px-4 py-3 text-sm text-secondary-foreground">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-3.5" aria-hidden="true" /></span>
                <span><strong className="font-semibold">Beautiful work!</strong> You completed every action and earned 30 eco points today.</span>
              </div>
            )}
          </CardContent>
        </Card>

        <footer className="flex items-center justify-center gap-2 pb-2 text-sm text-muted-foreground">
          <Sprout className="size-4 text-primary" aria-hidden="true" />
          <span>Small steps make a greener world.</span>
        </footer>
      </main>
    </div>
  )
}
