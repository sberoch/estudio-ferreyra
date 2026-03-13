import type { Metadata } from "next"
import Image from "next/image"
import { Receipt, BookOpen, Users, Building } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SERVICES, CONTACT } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Servicios | Estudio Contable Ferreyra",
  description:
    "Servicios impositivos, contables, laborales y societarios. Soluciones contables e impositivas en Comodoro Rivadavia.",
}

const iconMap = {
  Receipt,
  BookOpen,
  Users,
  Building,
}

const serviceImages = [
  "/images/accounting-desk.jpg",
  "/images/office-workspace.jpg",
  "/images/team-meeting.jpg",
  "/images/hero-office.jpg",
]

export default function ServiciosPage() {
  return (
    <>
      {/* Hero with background image */}
      <section className="relative bg-beige-light py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Servicios
          </p>
          <h1 className="mt-2 text-4xl font-bold text-foreground sm:text-5xl">
            Nuestros Servicios
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Brindamos soluciones contables e impositivas integrales, adaptadas a
            la realidad de cada cliente. Atencion en linea para que no pierdas
            tiempo.
          </p>
        </div>
      </section>

      {/* Service sections */}
      {SERVICES.map((service, index) => {
        const Icon = iconMap[service.icon]
        const isEven = index % 2 === 0
        return (
          <section
            key={service.slug}
            id={service.slug}
            className={isEven ? "bg-warm-white" : "bg-beige-light"}
          >
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
              <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                {/* Info side */}
                <div className={isEven ? "" : "lg:order-2"}>
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-beige-dark">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                    {service.longDescription}
                  </p>
                  {/* Image for this service */}
                  <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-xl">
                    <Image
                      src={serviceImages[index]}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Bullets side */}
                <div className={isEven ? "" : "lg:order-1"}>
                  <ul className="space-y-4">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                        <span className="text-foreground">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            {index < SERVICES.length - 1 && (
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Separator className="bg-border/50" />
              </div>
            )}
          </section>
        )
      })}

      {/* CTA */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
            Necesitas alguno de estos servicios?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Escribinos y te asesoramos sin compromiso. Atencion en linea.
          </p>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="mt-8 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
          >
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </>
  )
}
