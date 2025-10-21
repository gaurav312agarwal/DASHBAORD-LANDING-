"use client"

import { useEffect, useState } from "react"

type KPI = {
  label: string
  base: number
  variance: number
  suffix?: string
}

const KPIS: KPI[] = [
  { label: "Spend Optimized", base: 24.2, variance: 0.3, suffix: "%" },
  { label: "Cycle Time Reduction", base: 31.8, variance: 0.4, suffix: "%" },
  { label: "Data Sources Connected", base: 42, variance: 1 },
  { label: "Dashboards Deployed", base: 120, variance: 2 },
]

export function KPITicker() {
  const [values, setValues] = useState<number[]>(KPIS.map((k) => k.base))

  useEffect(() => {
    const id = setInterval(() => {
      setValues((prev) =>
        prev.map((v, i) => {
          const d = KPIS[i].variance
          const delta = (Math.random() - 0.5) * d
          const next = Math.max(0, v + delta)
          return Number(next.toFixed(1))
        }),
      )
    }, 1800)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {KPIS.map((kpi, i) => (
        <div key={kpi.label} className="rounded-lg border border-border/40 bg-card/40 p-4">
          <div className="text-xs text-muted-foreground">{kpi.label}</div>
          <div className="mt-1 text-2xl font-semibold">
            {values[i]}
            {kpi.suffix || ""}
          </div>
        </div>
      ))}
    </div>
  )
}
