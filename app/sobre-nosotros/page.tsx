import type { Metadata } from "next"
import Image from "next/image"
import {
  Handshake,
  ShieldCheck,
  GraduationCap,
  MapPin,
  UserCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CONTACT, TEAM } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Sobre Nosotros | Estudio Contable Ferreyra",
  description:
    "Conoce al equipo del Estudio Contable Ferreyra. Soluciones contables e impositivas en Comodoro Rivadavia, Chubut.",
}

const values = [
  {
    icon: Handshake,
    title: "Compromiso",
    description:
      "Nos involucramos con cada cliente como si fuera propio. Tu tranquilidad fiscal es nuestra prioridad.",
  },
  {
    icon: ShieldCheck,
    title: "Atencion en Linea",
    description:
      "Sabemos que el tiempo es plata. Por eso te brindamos tecnologia para que inviertas menos tiempo en recibos y facturas.",
  },
  {
    icon: GraduationCap,
    title: "Actualizacion",
    description:
      "Nos capacitamos constantemente para estar al dia con los cambios normativos e impositivos.",
  },
]

export default function SobreNosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-beige-light py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Sobre Nosotros
          </p>
          <h1 className="mt-2 text-4xl font-bold text-foreground sm:text-5xl">
            Nuestro Estudio
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Soluciones contables e impositivas en Comodoro Rivadavia, Chubut.
            Un estudio joven y emprendedor dedicado a acompanar a pymes y
            emprendedores en su crecimiento.
          </p>
        </div>
      </section>

      {/* About text with image */}
      <section className="bg-warm-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="space-y-5">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Nuestra Historia
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Somos un Estudio joven, emprendedor, dedicado a brindar
              asesoramiento integral y personalizado a nuestros clientes en
              materia impositiva, contable y laboral. Fuimos concebidos para
              acompanar a las pymes y pequenos negocios que no cuentan con una
              estructura Administrativa-Contable y/o que estan iniciando
              actividades, como asi tambien, a empresas de trayectoria que se
              encuentran en riesgo fiscal.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Nuestra intencion como Estudio Contable es brindarle un servicio
              de alto nivel profesional, ofrecerle soluciones concretas a sus
              necesidades y acompanarlo en su crecimiento. Nuestro objetivo es
              construir relaciones de largo plazo, manteniendo una comunicacion
              proactiva y ofreciendo atencion personalizada.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/office-workspace.jpg"
              alt="Oficina del estudio contable"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-beige-light py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Nuestro Equipo
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Profesionales matriculados comprometidos con tu crecimiento.
            </p>
          </div>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
            {TEAM.map((member) => (
              <Card key={member.name} className="border-border/50 text-center">
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-beige-dark">
                    <UserCircle className="h-9 w-9 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {member.title}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {member.university}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground/70">
                    {member.matricula}
                  </p>
                  {member.specialization && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      {member.specialization}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-warm-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Nuestros Valores
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Los pilares que guian cada decision y cada gestion.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-beige-dark">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office */}
      <section className="bg-beige-light py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Nuestra Oficina
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Atencion personalizada de lunes a viernes de 10 a 18 hs.
            </p>
          </div>
          <div className="mx-auto max-w-md">
            {CONTACT.offices.map((office) => (
              <Card key={office.name} className="border-border/50">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige-dark">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {office.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {office.address}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
            Queremos conocer tu situacion
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Contactanos y te asesoramos sin compromiso.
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
              Escribinos por WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </>
  )
}
