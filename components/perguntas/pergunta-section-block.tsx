import { CheckCircle2 } from "lucide-react"
import type { PerguntaSection } from "@/lib/perguntas"
import { perguntaTitleClass } from "./pergunta-typography"

type PerguntaSectionBlockProps = {
  section: PerguntaSection
}

export default function PerguntaSectionBlock({ section }: PerguntaSectionBlockProps) {
  return (
    <div className="space-y-4">
      <h2 className={perguntaTitleClass}>{section.title}</h2>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-base leading-8 text-slate-700">
          {paragraph}
        </p>
      ))}
      {section.bullets && section.bullets.length > 0 ? (
        <ul className="space-y-2 text-base leading-8 text-slate-700">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <CheckCircle2 className="mt-1.5 h-4 w-4 shrink-0 text-[#8a6847]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
