import { blogSerif } from "@/lib/blog-design"
import PerguntaCtaButtons from "./pergunta-cta-buttons"
import PerguntaSectionShell from "./pergunta-section-shell"

type PerguntaHeroProps = {
  kicker: string
  question: string
  intro: string
  whatsappHref: string
}

export default function PerguntaHero({ kicker, question, intro, whatsappHref }: PerguntaHeroProps) {
  return (
    <PerguntaSectionShell className="pb-8">
      <div className="space-y-6 rounded-[2rem] border border-custom-text-primary/14 bg-gradient-to-br from-white/8 via-white/3 to-transparent p-6 shadow-[0_28px_100px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-10">
        <div className="section-kicker max-w-full">{kicker}</div>
        <h1
          className={`${blogSerif.className} max-w-4xl text-[2.6rem] leading-[0.98] tracking-[-0.03em] text-custom-text-secondary sm:text-5xl lg:text-6xl`}
        >
          {question}
        </h1>
        <p className="max-w-3xl text-base leading-8 text-custom-text-primary/84 sm:text-lg">
          {intro}
        </p>
        <PerguntaCtaButtons whatsappHref={whatsappHref} location="hero" />
      </div>
    </PerguntaSectionShell>
  )
}
