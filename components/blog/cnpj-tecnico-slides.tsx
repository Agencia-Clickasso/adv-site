import Image from "next/image"
import { ReactNode } from "react"
import { blogSans, blogSerif } from "@/lib/blog-design"

const PHOTO_SIZES = "(min-width: 1024px) 720px, 100vw"

function SlideFrame({ children }: { children: ReactNode }) {
  return (
    <aside
      className={`${blogSans.className} my-10 w-full rounded-[1.5rem] border border-[#e2d0b5] bg-[#fffdf8] px-5 py-7 text-[#1b1b1b] sm:px-8 sm:py-9`}
    >
      {children}
    </aside>
  )
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a7358]">{children}</p>
  )
}

function Body({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-[1.06rem] leading-8 text-slate-700">{children}</p>
}

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`}>
      <Image src={src} alt={alt} fill sizes={PHOTO_SIZES} className="object-cover" />
    </div>
  )
}

function Step({ n, title, children }: { n: string; title?: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#cbb79a] text-sm font-semibold text-[#9a8060]">
        {n}
      </span>
      <div>
        {title ? (
          <p className="text-[1.06rem] font-semibold leading-7 text-slate-950">{title}</p>
        ) : null}
        <p className={`${title ? "mt-1" : ""} text-[1.06rem] leading-8 text-slate-700`}>
          {children}
        </p>
      </div>
    </div>
  )
}

function SlideCapa() {
  return (
    <SlideFrame>
      <Kicker>Economia & negócios</Kicker>
      <p
        className={`${blogSerif.className} mt-4 text-5xl leading-[0.92] text-slate-950 sm:text-6xl`}
      >
        CNPJ
        <br />
        TÉCNICO
      </p>
      <Photo
        src="/images/blog/cnpj-tecnico/foto-capa.jpg"
        alt="Profissional escrevendo no caderno ao lado do notebook."
        className="mt-6 aspect-[16/9]"
      />
      <p className={`${blogSerif.className} mt-6 text-2xl leading-snug text-slate-950 sm:text-4xl`}>
        Quem precisa se cadastrar? Quem está dispensado?
      </p>
      <Body>Uma mudança que está gerando dúvidas entre profissionais e autônomos.</Body>
    </SlideFrame>
  )
}

function SlideReforma() {
  return (
    <SlideFrame>
      <Photo
        src="/images/blog/cnpj-tecnico/foto-reforma.jpg"
        alt="Profissional conferindo documentos ao lado do notebook."
        className="aspect-[16/9]"
      />
      <div className="mt-6">
        <Kicker>Reforma tributária</Kicker>
      </div>
      <Body>
        A Reforma Tributária trouxe novas regras de identificação cadastral para determinadas
        pessoas físicas que exercem atividade econômica.
      </Body>
      <div className="mt-6 space-y-5">
        <Step n="01">
          O chamado CNPJ técnico está ligado à identificação perante a administração tributária para
          fins de IBS e CBS.
        </Step>
        <Step n="02">
          A obrigatoriedade de inscrição no CNPJ para as pessoas físicas enquadradas nas hipóteses
          previstas está prevista para <strong>1º de janeiro de 2027</strong>.
        </Step>
      </div>
    </SlideFrame>
  )
}

function SlideAtento() {
  return (
    <SlideFrame>
      <Photo
        src="/images/blog/cnpj-tecnico/foto-atento.jpg"
        alt="Profissional em escritório de projetos, de pé ao lado da mesa de trabalho."
        className="aspect-[16/9]"
      />
      <div className="mt-6">
        <Kicker>Quem deve observar</Kicker>
      </div>
      <Body>
        Advogados, médicos, dentistas, psicólogos, engenheiros, entre outros profissionais que atuam
        por conta própria entram no radar da mudança.
      </Body>
      <div className="mt-6 space-y-5">
        <Step n="01">A profissão, sozinha, não decide a obrigação.</Step>
        <Step n="02">
          É preciso verificar se a atividade e a forma de atuação colocam a pessoa física nas
          hipóteses de contribuinte ou responsável pelo IBS ou pela CBS.
        </Step>
      </div>
    </SlideFrame>
  )
}

function SlideResposta() {
  return (
    <SlideFrame>
      <Kicker>A resposta curta</Kicker>
      <p
        className={`${blogSerif.className} mt-5 text-6xl leading-none tracking-tight text-slate-950 sm:text-7xl`}
      >
        Não.
      </p>
      <Body>A obrigação não alcança automaticamente todos os trabalhadores autônomos.</Body>
      <Body>O ponto central é o enquadramento nas regras legais do IBS e da CBS.</Body>
      <Body>
        Isso depende da atividade econômica exercida e das condições concretas de cada caso.
      </Body>
      <p className="mt-8 inline-flex border border-slate-900 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-900">
        Depende do enquadramento
      </p>
    </SlideFrame>
  )
}

function SlideDispensa() {
  return (
    <SlideFrame>
      <Photo
        src="/images/blog/cnpj-tecnico/foto-dispensa.jpg"
        alt="Profissional à mesa com notebook, olhando para a janela."
        className="aspect-[16/9]"
      />
      <div className="mt-6">
        <Kicker>Possível dispensa</Kicker>
      </div>
      <div className="mt-6 space-y-6">
        <Step n="1" title="Nanoempreendedor">
          Pode estar dispensado da inscrição, desde que cumpra os requisitos legais e não opte pelo
          regime regular do IBS e da CBS.
        </Step>
        <Step n="2" title="Não é automático">
          A dispensa depende do caso concreto e das regras vigentes.
        </Step>
        <Step n="3" title="Há uma exceção importante">
          A dispensa não se aplica ao nanoempreendedor que optar pelo regime regular do IBS e da
          CBS.
        </Step>
      </div>
      <p className="mt-6 text-[1.06rem] font-semibold leading-8 text-slate-950">
        Antes de concluir, confira o enquadramento.
      </p>
    </SlideFrame>
  )
}

function FaqItem({ title, body }: { title: string; body: ReactNode }) {
  return (
    <div>
      <p className={`${blogSerif.className} text-2xl leading-snug text-slate-950`}>{title}</p>
      <p className="mt-3 text-[1.06rem] leading-8 text-slate-700">{body}</p>
    </div>
  )
}

function SlideFaq() {
  return (
    <SlideFrame>
      <Kicker>Dúvidas frequentes</Kicker>
      <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10">
        <FaqItem
          title="Já tem CNPJ?"
          body="1. Pode precisar de outro cadastro: ter empresa ou outro CNPJ não impede, por si só, a inscrição da pessoa física, se os requisitos forem atendidos."
        />
        <FaqItem
          title="Poucos clientes?"
          body="2. O número de clientes, isoladamente, não responde à pergunta."
        />
        <FaqItem
          title="Trabalhar como pessoa física muda?"
          body="3. A inscrição é cadastral e não transforma a pessoa física em empresa."
        />
        <FaqItem
          title="É preciso abrir empresa?"
          body={
            <>
              4. <strong>Não.</strong> O CNPJ técnico não significa abrir uma empresa.
            </>
          }
        />
      </div>
    </SlideFrame>
  )
}

function SlideCta() {
  return (
    <SlideFrame>
      <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-8">
        <Photo
          src="/images/blog/cnpj-tecnico/foto-cta.jpg"
          alt="Profissional sentado à mesa com notebook e café."
          className="aspect-[4/5] md:aspect-[4/5]"
        />
        <div>
          <Kicker>Participe</Kicker>
          <Body>Ainda tem dúvidas sobre o CNPJ técnico?</Body>
          <p className="mt-3 text-[1.06rem] font-semibold leading-8 text-slate-950">
            Deixe sua pergunta nos comentários.
          </p>
          <Body>As principais dúvidas serão respondidas em novas publicações.</Body>
        </div>
      </div>
    </SlideFrame>
  )
}

const slides = {
  1: SlideCapa,
  2: SlideReforma,
  3: SlideAtento,
  4: SlideResposta,
  5: SlideDispensa,
  6: SlideFaq,
  7: SlideCta,
} as const

type SlideN = keyof typeof slides

export function CnpjSlide({ n }: { n: SlideN | `${SlideN}` }) {
  // next-mdx-remote/rsc defaults blockJS, so the MDX must pass n as a string.
  const Slide = slides[Number(n) as SlideN]
  return Slide ? <Slide /> : null
}
