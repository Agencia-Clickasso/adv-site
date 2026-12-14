import { getTheme, type Pergunta } from "@/lib/perguntas"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import PerguntaAnswer from "./pergunta-answer"
import PerguntaBody from "./pergunta-body"
import PerguntaFinalCta from "./pergunta-final-cta"
import PerguntaFaqs from "./pergunta-faqs"
import PerguntaHero from "./pergunta-hero"
import PerguntaRelated from "./pergunta-related"
import PerguntaSectionShell from "./pergunta-section-shell"
import PerguntasBreadcrumb from "./perguntas-breadcrumb"

type PerguntaPageProps = {
  pergunta: Pergunta
}

function formatUpdatedAt(updatedAt: string) {
  return new Date(`${updatedAt}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

export default function PerguntaPage({ pergunta }: PerguntaPageProps) {
  const theme = getTheme(pergunta.theme)
  const kicker = theme?.label ?? "Direito Tributário"
  const whatsappHref = buildWhatsAppUrl(
    `Olá, vim pelo site e quero entender melhor: ${pergunta.question}`
  )

  return (
    <main className="relative min-h-screen overflow-x-clip bg-custom-bg-primary text-custom-text-secondary">
      <div className="pointer-events-none absolute inset-0 opacity-65">
        <div className="home-grid-pattern absolute inset-0" />
        <div className="home-orb absolute left-[-8rem] top-20 h-[22rem] w-[22rem]" />
        <div className="home-orb absolute right-[-8rem] top-[28rem] h-[18rem] w-[18rem]" />
      </div>

      <div className="relative pt-24 sm:pt-28">
        <PerguntasBreadcrumb
          items={[
            { label: "Início", href: "/" },
            { label: "Perguntas", href: "/perguntas" },
            { label: kicker },
          ]}
        />
        <PerguntaHero
          kicker={kicker}
          question={pergunta.question}
          intro={pergunta.intro}
          whatsappHref={whatsappHref}
        />
        <PerguntaAnswer answer={pergunta.answer} />
        <PerguntaBody pergunta={pergunta} />
        <PerguntaFaqs faqs={pergunta.faqs} />
        <PerguntaFinalCta whatsappHref={whatsappHref} />
        <PerguntaRelated links={pergunta.related} />
        <PerguntaSectionShell className="pb-14 pt-2">
          <div className="space-y-2 text-xs leading-6 text-custom-text-primary/55">
            <p>
              Conteúdo informativo sobre Direito Tributário. Não substitui a análise do caso
              concreto, que depende de documentos, prazos e histórico da empresa.
            </p>
            <p>Atualizado em {formatUpdatedAt(pergunta.updatedAt)}.</p>
          </div>
        </PerguntaSectionShell>
      </div>
    </main>
  )
}
