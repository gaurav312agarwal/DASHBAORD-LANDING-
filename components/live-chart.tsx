"use client"

import { useEffect, useState } from "react"

interface LiveChartProps {
  type: "area" | "line" | "bar"
  color: "blue" | "cyan" | "purple"
}

export function LiveChart({ type, color }: LiveChartProps) {
  const [data, setData] = useState<number[]>([])

  useEffect(() => {
    // Initialize with random data
    const initialData = Array.from({ length: 20 }, () => Math.random() * 100)
    setData(initialData)

    // Update data every 2 seconds to simulate live updates
    const interval = setInterval(() => {
      setData((prev) => {
        const newData = [...prev.slice(1), Math.random() * 100]
        return newData
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const colorClasses = {
    blue: "fill-blue-500/20 stroke-blue-500",
    cyan: "fill-cyan-500/20 stroke-cyan-500",
    purple: "fill-purple-500/20 stroke-purple-500",
  }

  const max = Math.max(...data, 1)
  const points = data.map((value, index) => ({
    x: (index / (data.length - 1)) * 100,
    y: 100 - (value / max) * 100,
  }))

  if (type === "bar") {
    return (
      <div className="h-32 flex items-end gap-1">
        {data.map((value, index) => (
          <div
            key={index}
            className={`flex-1 rounded-t transition-all duration-500 ${
              color === "blue" ? "bg-blue-500" : color === "cyan" ? "bg-cyan-500" : "bg-purple-500"
            }`}
            style={{ height: `${(value / max) * 100}%`, opacity: 0.6 }}
          />
        ))}
      </div>
    )
  }

  const pathD =
    type === "area"
      ? `M 0,100 L ${points.map((p) => `${p.x},${p.y}`).join(" L ")} L 100,100 Z`
      : `M ${points.map((p) => `${p.x},${p.y}`).join(" L ")}`

  return (
    <svg viewBox="0 0 100 100" className="w-full h-32" preserveAspectRatio="none">
      <path
        d={pathD}
        className={`transition-all duration-500 ${colorClasses[color]}`}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
