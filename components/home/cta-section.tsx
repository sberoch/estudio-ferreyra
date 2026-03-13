import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/constants"

export function CTASection() {
  return (
    <section className="bg-primary py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
          Soluciones contables e impositivas en linea
        </h2>
        <p className="mt-4 text-lg text-primary-foreground/80">
          Contactanos y te asesoramos sin compromiso. Atencion personalizada
          de lunes a viernes de 10 a 18 hs.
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
  )
}
