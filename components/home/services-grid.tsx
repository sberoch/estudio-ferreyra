import Link from "next/link"
import { Receipt, BookOpen, Users, Building, ArrowRight } from "lucide-react"

import { SERVICES } from "@/lib/constants"

const iconMap = {
  Receipt,
  BookOpen,
  Users,
  Building,
}

export function ServicesGrid() {
  return (
    <section className="bg-warm-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with decorative line */}
        <div className="mb-16 flex items-end justify-between border-b border-border pb-8">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-8 bg-primary" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Servicios
              </span>
            </div>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              Nuestros Servicios
            </h2>
          </div>
          <p className="hidden max-w-sm text-right text-muted-foreground md:block">
            Soluciones integrales para que puedas enfocarte en lo que mas
            importa: tu negocio.
          </p>
        </div>

        {/* Grid with numbered cards */}
        <div className="grid grid-cols-1 gap-0 divide-y divide-border md:grid-cols-2 lg:grid-cols-4 md:divide-x md:divide-y-0">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon]
            return (
              <Link
                key={service.slug}
                href={`/servicios#${service.slug}`}
                className="group relative px-0 py-8 transition-colors first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0"
              >
                {/* Number */}
                <span className="absolute -top-1 right-0 font-heading text-7xl font-bold text-primary/[0.06] md:right-4 md:top-0">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-all group-hover:opacity-100">
                    Mas info <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
