import Link from "next/link"
import { ChevronRight } from "lucide-react"

export type PerguntaBreadcrumbItem = {
  label: string
  href?: string
}

type PerguntasBreadcrumbProps = {
  items: PerguntaBreadcrumbItem[]
}

export default function PerguntasBreadcrumb({ items }: PerguntasBreadcrumbProps) {
  return (
    <nav
      aria-label="Você está aqui"
      className="container mx-auto px-4 pb-4 text-xs text-custom-text-primary/70 sm:px-6 lg:px-8"
    >
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {index > 0 ? <ChevronRight className="h-3 w-3" aria-hidden="true" /> : null}
            {item.href ? (
              <Link href={item.href} className="transition hover:text-custom-text-secondary">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-custom-text-primary">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
