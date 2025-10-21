import { Play } from "lucide-react"
import { Card } from "@/components/ui/card"

interface VideoPlaceholderProps {
  title: string
  description: string
  className?: string
  posterSrc?: string // optional poster image
  sizeLabel?: string // optional size label, defaults to 1280×720
}

export function VideoPlaceholder({
  title,
  description,
  className,
  posterSrc,
  sizeLabel = "1280×720",
}: VideoPlaceholderProps) {
  return (
    <Card
      className={`relative group overflow-hidden bg-muted/50 backdrop-blur border-border/50 hover:border-border transition-all ${className || ""}`}
    >
      <div className="aspect-video relative">
        {/* If no poster is provided, render a YouTube-style placeholder at 16:9 */}
        <img
          src={
            posterSrc ||
            "/placeholder.svg?height=720&width=1280&query=YouTube%2016%3A9%20Video%20Placeholder" ||
            "/placeholder.svg"
          }
          alt={title}
          className="w-full h-full object-cover"
        />
        {/* size badge */}
        <div className="absolute top-3 left-3 rounded-md bg-red-600/20 border border-red-600/30 text-red-400 text-xs px-2 py-1">
          YouTube • {sizeLabel}
        </div>
        {/* overlay + play */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 transition-all flex items-center justify-center group-hover:scale-110 transform duration-300 shadow-lg shadow-red-600/40"
            aria-label="Play video placeholder"
          >
            <Play className="w-8 h-8 text-white ml-1" fill="white" />
          </button>
        </div>
        {/* caption */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>
    </Card>
  )
}
