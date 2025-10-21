import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface DashboardCardProps {
  title: string
  description: string
  imageSrc: string
  href?: string
  comingSoon?: boolean
}

export function DashboardCard({ title, description, imageSrc, href, comingSoon }: DashboardCardProps) {
  return (
    <Card className="group relative overflow-hidden border-border/50 bg-card/50 hover:bg-card/60 transition-all">
      <div className="relative">
        <div className="aspect-video relative overflow-hidden">
          <img
            src={imageSrc || "/placeholder.svg?height=600&width=1000&query=dashboard%20preview"}
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${comingSoon ? 'blur-[2px]' : ''}`}
          />
          {/* Live badge */}
          {!comingSoon && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-background/70 px-3 py-1 text-xs text-foreground backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500/60 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Live
            </div>
          )}
          {comingSoon && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/80 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              Coming soon
            </div>
          )}
          {/* Gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90" />
        </div>
      </div>

      <div className="relative z-10 p-5">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        <div className="mt-4">
          {comingSoon ? (
            <Button variant="outline" disabled>
              Coming soon
            </Button>
          ) : (
            <Button variant="outline" asChild>
              <a href={href || "#contact"} aria-label={`View demo for ${title}`}>
                View Demo
              </a>
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
