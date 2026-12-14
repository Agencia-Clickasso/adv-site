import Link from "next/link"
import { ChevronRight } from "lucide-react"
import type { Pergunta, PerguntaThemeDefinition } from "@/lib/perguntas"
import { perguntaDarkTitleClass } from "./pergunta-typography"

type PerguntasThemeGroupProps = {
  theme: PerguntaThemeDefinition
  perguntas: Pergunta[]
}

export default function PerguntasThemeGroup({ theme, perguntas }: PerguntasThemeGroupProps) {
  if (perguntas.length === 0) return null

  return (
    <section className="py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[1.8rem] border border-custom-text-primary/12 bg-black/12 p-6 sm:p-8">
            <h2 className={perguntaDarkTitleClass}>{theme.label}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-custom-text-primary/72">
              {theme.description}
            </p>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {perguntas.map((pergunta) => (
                <li key={pergunta.slug}>
                  <Link
                    href={`/perguntas/${pergunta.slug}`}
                    className="group flex items-start gap-3 rounded-[1.2rem] border border-custom-text-primary/12 bg-white/5 p-4 transition hover:border-custom-text-primary/35 hover:bg-white/10"
                  >
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-custom-text-primary" />
                    <span>
                      <span className="block text-sm font-medium leading-6 text-custom-text-secondary">
                        {pergunta.question}
                      </span>
                      <span className="mt-1 block text-xs leading-6 text-custom-text-primary/60">
                        {pergunta.answer}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
