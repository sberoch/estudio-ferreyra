import { STATS } from "@/lib/constants"

export function StatsSection() {
  return (
    <section className="border-y border-border bg-warm-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="relative text-center"
            >
              {/* Decorative dot */}
              <div className="mx-auto mb-4 h-1.5 w-1.5 rounded-full bg-primary" />
              <p className="font-heading text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
