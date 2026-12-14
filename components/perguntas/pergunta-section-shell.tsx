import type { ReactNode } from "react"

type PerguntaSectionShellProps = {
  children: ReactNode
  className?: string
}

export default function PerguntaSectionShell({
  children,
  className = "py-8",
}: PerguntaSectionShellProps) {
  return (
    <section className={className}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">{children}</div>
      </div>
    </section>
  )
}
