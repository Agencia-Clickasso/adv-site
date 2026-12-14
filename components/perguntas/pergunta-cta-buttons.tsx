import { ArrowRight, MessageCircle } from "lucide-react"
import TrackedLink from "@/components/tracked-link"
import { Button } from "@/components/ui/button"

type PerguntaCtaLocation = "hero" | "final"

type PerguntaCtaButtonsProps = {
  whatsappHref: string
  location: PerguntaCtaLocation
}

const ctaLocations = {
  hero: { primary: "pergunta_primary_cta", whatsapp: "pergunta_whatsapp_cta" },
  final: { primary: "pergunta_final_cta", whatsapp: "pergunta_final_whatsapp" },
} as const

export default function PerguntaCtaButtons({ whatsappHref, location }: PerguntaCtaButtonsProps) {
  const labels = ctaLocations[location]

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button
        asChild
        size="lg"
        className="w-full rounded-full bg-custom-text-primary px-6 text-custom-bg-primary hover:bg-custom-text-secondary sm:w-auto sm:px-8"
      >
        <TrackedLink
          href="/#contact"
          ctaLabel="Solicitar atendimento"
          ctaLocation={labels.primary}
          trafficContext="lead_capture"
        >
          Solicitar atendimento
          <ArrowRight className="h-4 w-4" />
        </TrackedLink>
      </Button>
      <Button
        asChild
        variant="outline"
        size="lg"
        className="w-full rounded-full border-custom-text-primary/30 bg-transparent px-6 text-custom-text-primary hover:bg-custom-text-primary hover:text-custom-bg-primary sm:w-auto sm:px-8"
      >
        <TrackedLink
          href={whatsappHref}
          ctaLabel="Falar no WhatsApp"
          ctaLocation={labels.whatsapp}
          trafficContext="lead_capture"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="h-4 w-4" />
          Falar no WhatsApp
        </TrackedLink>
      </Button>
    </div>
  )
}
