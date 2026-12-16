import type { LucideIcon } from "lucide-react"
import { Check, Leaf } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export type EcoAction = {
  id: string
  title: string
  description: string
  category: string
  icon: LucideIcon
}

type EcoActionCardProps = {
  action: EcoAction
  completed: boolean
  onComplete: (id: string) => void
}

export function EcoActionCard({ action, completed, onComplete }: EcoActionCardProps) {
  const Icon = action.icon

  return (
    <Card className="h-full border-border/80 bg-card shadow-[0_12px_32px_-24px_rgba(32,91,67,0.32)] transition-transform duration-200 hover:-translate-y-0.5">
      <CardHeader className="gap-5">
        <div className="flex items-center justify-between">
          <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary" aria-hidden="true">
            <Icon className="size-5" />
          </span>
          <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">+10 pts</Badge>
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">{action.category}</p>
          <CardTitle className="text-lg leading-snug tracking-tight">{action.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="min-h-14">
        <p className="text-sm leading-relaxed text-muted-foreground">{action.description}</p>
      </CardContent>
      <CardFooter className="pt-3">
        <Button
          type="button"
          onClick={() => onComplete(action.id)}
          disabled={completed}
          variant={completed ? "secondary" : "default"}
          className="h-11 w-full rounded-xl font-semibold"
          aria-label={completed ? `${action.title} completed` : `Complete action: ${action.title}`}
        >
          {completed ? <><Check data-icon="inline-start" /> Done for today</> : <><Leaf data-icon="inline-start" /> Mark as done</>}
        </Button>
      </CardFooter>
    </Card>
  )
}
