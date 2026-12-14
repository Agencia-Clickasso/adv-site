import type { PerguntaStep } from "@/lib/perguntas"
import { perguntaTitleClass } from "./pergunta-typography"

type PerguntaStepsProps = {
  steps: PerguntaStep[]
}

export default function PerguntaSteps({ steps }: PerguntaStepsProps) {
  return (
    <div className="space-y-4">
      <h2 className={perguntaTitleClass}>O caminho em 3 passos</h2>
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7f5b39] text-sm font-semibold text-white">
              {index + 1}
            </span>
            <div>
              <p className="font-semibold text-slate-900">{step.title}</p>
              <p className="mt-1 text-base leading-8 text-slate-700">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
