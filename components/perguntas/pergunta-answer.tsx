import PerguntaSectionShell from "./pergunta-section-shell"

type PerguntaAnswerProps = {
  answer: string
}

export default function PerguntaAnswer({ answer }: PerguntaAnswerProps) {
  return (
    <PerguntaSectionShell className="pb-8">
      <div className="rounded-[1.6rem] border border-custom-text-primary/20 bg-black/20 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-custom-text-primary/70">
          Resposta direta
        </p>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-custom-text-secondary">{answer}</p>
      </div>
    </PerguntaSectionShell>
  )
}
