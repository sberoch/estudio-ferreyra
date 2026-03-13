import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { TEAM } from "@/lib/constants"

export function AboutPreview() {
  return (
    <section className="bg-beige-light py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image column - takes 5 cols */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/team-meeting.jpg"
                alt="Equipo de profesionales contables"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              {/* Gradient overlay at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/80 to-transparent" />
              {/* Stats overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex gap-8">
                  <div>
                    <p className="font-heading text-3xl font-bold text-primary-foreground">
                      10+
                    </p>
                    <p className="text-xs text-primary-foreground/70">
                      Anos de experiencia
                    </p>
                  </div>
                  <div className="h-12 w-px bg-primary-foreground/20" />
                  <div>
                    <p className="font-heading text-3xl font-bold text-primary-foreground">
                      3
                    </p>
                    <p className="text-xs text-primary-foreground/70">
                      Profesionales
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text column - takes 7 cols */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-8 bg-primary" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Sobre Nosotros
              </span>
            </div>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              Nuestro Equipo
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
              Somos un estudio joven y emprendedor, dedicado a brindar
              asesoramiento integral y personalizado en materia impositiva,
              contable y laboral. Desde Comodoro Rivadavia acompanamos a pymes
              y emprendedores en su crecimiento.
            </p>

            {/* Team members */}
            <div className="mt-8 space-y-4">
              {TEAM.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center gap-4 rounded-xl border border-border/50 bg-card px-5 py-4 transition-colors hover:border-primary/20"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <span className="font-heading text-sm font-bold">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-semibold text-foreground">
                      {member.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {member.title} — {member.matricula}
                    </p>
                  </div>
                  {member.specialization && (
                    <span className="ml-auto hidden rounded-full bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary sm:inline-block">
                      {member.specialization}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <Button asChild variant="outline" className="mt-8">
              <Link href="/sobre-nosotros">
                Mas sobre nosotros
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
