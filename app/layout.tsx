import { Inter, Bitter, Open_Sans, Source_Code_Pro } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin", "latin-ext"],
  variable: "--font-source-code-pro",
})

const openSans = Open_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-open-sans",
})

const bitter = Bitter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bitter",
})

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Estudio Contable Ferreyra | Soluciones Contables e Impositivas - Comodoro Rivadavia",
  description:
    "Estudio contable en Comodoro Rivadavia, Chubut. Soluciones contables e impositivas en linea. Impuestos, liquidacion de sueldos, estados contables y asesoramiento societario. Alvear 1236.",
  openGraph: {
    title: "Estudio Contable Ferreyra",
    description:
      "Soluciones contables e impositivas en Comodoro Rivadavia, Chubut. Impuestos, liquidacion de sueldos, EECC y asesoramiento societario.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn("antialiased", inter.variable, bitter.variable, openSans.variable, sourceCodePro.variable)}
    >
      <body className="font-sans">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
