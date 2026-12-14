import PerguntaCtaButtons from "./pergunta-cta-buttons"
import PerguntaSectionShell from "./pergunta-section-shell"
import { perguntaDarkTitleClass } from "./pergunta-typography"

type PerguntaFinalCtaProps = {
  whatsappHref: string
}

export default function PerguntaFinalCta({ whatsappHref }: PerguntaFinalCtaProps) {
  return (
    <PerguntaSectionShell>
      <div className="rounded-[1.9rem] border border-custom-text-primary/12 bg-black/12 px-6 py-8 text-center">
        <h2 className={perguntaDarkTitleClass}>Precisa avaliar o seu caso?</h2>
        <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-custom-text-primary/78">
          O atendimento começa pelo diagnóstico da operação e do histórico fiscal. A partir dele, o
          escritório indica o caminho cabível — sem promessa de resultado.
        </p>
        <div className="mt-6 flex justify-center">
          <PerguntaCtaButtons whatsappHref={whatsappHref} location="final" />
        </div>
      </div>
    </PerguntaSectionShell>
  )
}
