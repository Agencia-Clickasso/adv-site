import type { PerguntaFaq } from "@/lib/perguntas"
import { blogSerif } from "@/lib/blog-design"
import PerguntaSectionShell from "./pergunta-section-shell"
import { perguntaDarkTitleClass } from "./pergunta-typography"

type PerguntaFaqsProps = {
  faqs: PerguntaFaq[]
}

export default function PerguntaFaqs({ faqs }: PerguntaFaqsProps) {
  if (faqs.length === 0) return null

  return (
    <PerguntaSectionShell>
      <div className="home-panel rounded-[2rem] p-7 sm:p-10">
        <h2 className={perguntaDarkTitleClass}>Perguntas relacionadas</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {faqs.map((item) => (
            <article
              key={item.question}
              className="rounded-[1.4rem] border border-custom-text-primary/12 bg-black/10 p-5"
            >
              <h3
                className={`${blogSerif.className} text-2xl leading-tight text-custom-text-secondary`}
              >
                {item.question}
              </h3>
              <p className="mt-3 text-sm leading-7 text-custom-text-primary/78">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </PerguntaSectionShell>
  )
}
