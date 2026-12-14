import Link from "next/link"
import { ChevronRight } from "lucide-react"
import type { PerguntaLink } from "@/lib/perguntas"
import PerguntaSectionShell from "./pergunta-section-shell"

type PerguntaRelatedProps = {
  links: PerguntaLink[]
}

export default function PerguntaRelated({ links }: PerguntaRelatedProps) {
  if (links.length === 0) return null

  return (
    <PerguntaSectionShell>
      <div className="rounded-[1.6rem] border border-custom-text-primary/12 bg-black/12 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-custom-text-primary/70">
          Continue lendo
        </p>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-start gap-2 text-sm leading-7 text-custom-text-primary transition hover:text-custom-text-secondary"
              >
                <ChevronRight className="mt-1 h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PerguntaSectionShell>
  )
}
