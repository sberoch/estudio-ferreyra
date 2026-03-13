import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CONTACT } from "@/lib/constants"

export function HeroSection() {
  return (
    <section className="bg-beige-light">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        {/* Text content */}
        <div className="space-y-6">
          <Badge
            variant="secondary"
            className="border-primary/20 bg-primary/10 text-primary"
          >
            Soluciones Contables e Impositivas - Comodoro Rivadavia
          </Badge>
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Soluciones contables e impositivas en linea
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
            Anos de experiencia motivando a las empresas locales en su
            crecimiento. Te brindamos atencion personalizada y soluciones
            digitales para que inviertas tu tiempo en hacer crecer tu negocio.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Atencion en linea
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/servicios">Conoce nuestros servicios</Link>
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl lg:aspect-video">
            <Image
              src="/images/accounting-desk.jpg"
              alt="Soluciones contables e impositivas"
              className="aspect-video- object-cover"
              width={1920}
              height={1080}
              priority
            />
          </div>
          <div className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-2xl bg-primary/10" />
        </div>
      </div>
    </section>
  )
}
