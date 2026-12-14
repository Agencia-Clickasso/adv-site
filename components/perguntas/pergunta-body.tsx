import type { Pergunta } from "@/lib/perguntas"
import PerguntaSectionBlock from "./pergunta-section-block"
import PerguntaSectionShell from "./pergunta-section-shell"
import PerguntaSteps from "./pergunta-steps"
import PerguntaTableBlock from "./pergunta-table-block"

type PerguntaBodyProps = {
  pergunta: Pergunta
}

export default function PerguntaBody({ pergunta }: PerguntaBodyProps) {
  return (
    <PerguntaSectionShell>
      <div className="home-paper space-y-10 rounded-[2rem] p-7 text-slate-900 sm:p-10">
        {pergunta.sections.map((section) => (
          <PerguntaSectionBlock key={section.title} section={section} />
        ))}
        {pergunta.table ? <PerguntaTableBlock table={pergunta.table} /> : null}
        {pergunta.steps && pergunta.steps.length > 0 ? (
          <PerguntaSteps steps={pergunta.steps} />
        ) : null}
      </div>
    </PerguntaSectionShell>
  )
}
