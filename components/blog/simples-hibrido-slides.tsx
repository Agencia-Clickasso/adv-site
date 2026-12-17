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

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 text-[1.06rem] leading-8 text-slate-700">
      <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#c4a35a]" />
      <span>{children}</span>
    </li>
  )
}

function SlideCapa() {
  return (
    <SlideFrame>
      <Kicker>Reforma tributária</Kicker>
      <p
        className={`${blogSerif.className} mt-4 text-4xl leading-[0.95] text-slate-950 sm:text-5xl`}
      >
        Reforma Tributária: sua empresa conhece o{" "}
        <span className="text-[#9a7a3f]">Simples Nacional Híbrido</span>?
      </p>
      <Photo
        src="/images/blog/simples-hibrido/foto-capa.jpg"
        alt="Galpão com prateleiras de paletes e profissional conferindo o estoque."
        className="mt-6 aspect-[16/9]"
      />
      <Body>
        A possibilidade de recolher IBS e CBS pelo regime regular pode mudar o planejamento
        tributário das pequenas empresas.
      </Body>
    </SlideFrame>
  )
}

function SlidePossibilidade() {
  return (
    <SlideFrame>
      <Kicker>Uma nova possibilidade</Kicker>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-[#0b1f3a] p-5 text-white sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c4a35a]">
            Simples
          </p>
          <p className={`${blogSerif.className} mt-3 text-2xl leading-snug sm:text-3xl`}>
            Permanece no Simples
          </p>
          <p className="mt-3 text-[1.06rem] leading-8 text-slate-200">
            A empresa não precisa necessariamente abandonar o Simples Nacional para recolher IBS e
            CBS pelo regime regular.
          </p>
        </div>
        <div className="rounded-xl bg-[#c4a35a] p-5 text-[#0b1f3a] sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em]">Modelo híbrido</p>
          <p className={`${blogSerif.className} mt-3 text-2xl leading-snug sm:text-3xl`}>
            Duas formas de recolher os tributos
          </p>
          <p className="mt-3 text-[1.06rem] leading-8">
            No tradicional, IBS e CBS são recolhidos dentro do DAS. No híbrido, a empresa permanece
            no Simples e recolhe IBS e CBS separadamente, pelo regime regular.
          </p>
        </div>
      </div>
      <p className={`${blogSerif.className} mt-8 text-2xl leading-snug text-slate-950 sm:text-3xl`}>
        Simples Nacional Híbrido
      </p>
      <Body>Essa modalidade é conhecida como Simples Nacional Híbrido.</Body>
    </SlideFrame>
  )
}

function SlidePratica() {
  return (
    <SlideFrame>
      <Photo
        src="/images/blog/simples-hibrido/foto-pratica.jpg"
        alt="Comerciante conferindo prateleira de produtos com um tablet."
        className="aspect-[16/9]"
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#e2d0b5] bg-white p-5">
          <p className={`${blogSerif.className} text-2xl leading-snug text-slate-950`}>
            Simples tradicional
          </p>
          <p className="mt-3 text-[1.06rem] leading-8 text-slate-700">
            IBS e CBS dentro do DAS, junto com os demais tributos abrangidos pelo regime.
          </p>
        </div>
        <div className="rounded-xl bg-[#0b1f3a] p-5 text-white">
          <p className={`${blogSerif.className} text-2xl leading-snug text-[#c4a35a]`}>
            Simples Híbrido
          </p>
          <p className="mt-3 text-[1.06rem] leading-8 text-slate-200">
            A empresa permanece no Simples, mas recolhe IBS e CBS pelo regime regular,
            separadamente; os demais tributos continuam no Simples.
          </p>
        </div>
      </div>
      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#8a7358]">
        Aproveitamento de créditos
      </p>
      <Body>
        A escolha pode permitir o aproveitamento de créditos, conforme as regras aplicáveis. A
        apuração pelo regime regular permite a apropriação de créditos de IBS e CBS, conforme as
        regras aplicáveis.
      </Body>
    </SlideFrame>
  )
}

function SlidePrazo() {
  return (
    <SlideFrame>
      <Kicker>Duas opções. Duas decisões.</Kicker>
      <p
        className={`${blogSerif.className} mt-4 text-5xl leading-[0.9] tracking-tight text-slate-950 sm:text-7xl`}
      >
        20/12/2026
      </p>
      <Body>
        Prazo para cancelar, de forma irretratável para o período, a opção pelo Simples Nacional
        para 2027 e a opção pelo regime regular de IBS e CBS para o primeiro semestre de 2027.
      </Body>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#8a7358]">
        Importante
      </p>
      <ul className="mt-4 space-y-3">
        <Bullet>
          <strong>Simples Nacional para 2027:</strong> opção pelo regime para o período.
        </Bullet>
        <Bullet>
          <strong>Regime regular de IBS e CBS</strong> para o primeiro semestre de 2027.
        </Bullet>
        <Bullet>São decisões independentes. O cancelamento é irretratável para o período.</Bullet>
        <Bullet>
          Avalie as duas opções antes do prazo; cancelar o regime regular não significa excluir a
          empresa do Simples Nacional.
        </Bullet>
      </ul>
      <p className="mt-6 text-sm leading-7 text-slate-500">Referências: gov.br · Sefaz-ES</p>
    </SlideFrame>
  )
}

function SlideEstoque() {
  return (
    <SlideFrame>
      <Kicker>Estoque de abertura</Kicker>
      <Photo
        src="/images/blog/simples-hibrido/foto-estoque.jpg"
        alt="Operador conferindo caixas no estoque com leitor e prancheta."
        className="mt-5 aspect-[16/9]"
      />
      <Body>
        A Reforma Tributária prevê crédito presumido de CBS sobre determinadas parcelas do estoque
        de bens materiais existentes em <strong>1º de janeiro de 2027</strong>.
      </Body>
      <ul className="mt-5 space-y-3">
        <Bullet>
          A possibilidade pode alcançar empresas do Simples que optarem pela apuração regular da
          CBS.
        </Bullet>
        <Bullet>
          O crédito depende do enquadramento do contribuinte e dos bens nas hipóteses legais; não é
          automático para todas as empresas do Simples.
        </Bullet>
        <Bullet>Não é todo estoque que gera crédito.</Bullet>
      </ul>
      <p className="mt-6 text-sm leading-7 text-slate-500">Base legal: LC nº 214/2025</p>
    </SlideFrame>
  )
}

function Stat({ label, value, gold = false }: { label: string; value: string; gold?: boolean }) {
  return (
    <div
      className={`rounded-xl px-5 py-4 ${gold ? "bg-[#c4a35a] text-[#0b1f3a]" : "bg-white text-slate-950"}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-80">{label}</p>
      <p className={`${blogSerif.className} mt-1 text-3xl leading-tight sm:text-4xl`}>{value}</p>
    </div>
  )
}

function SlideSimulacao() {
  return (
    <SlideFrame>
      <Kicker>Simulação ilustrativa</Kicker>
      <div className="mt-5 space-y-3 rounded-xl bg-[#0b1f3a] p-5 sm:p-6">
        <Stat label="Estoque elegível" value="R$ 200.000,00" />
        <Stat label="Percentual do exemplo" value="9,25%" gold />
        <div className="px-1 py-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c4a35a]">
            Crédito potencial
          </p>
          <p
            className={`${blogSerif.className} mt-1 text-3xl leading-tight text-white sm:text-4xl`}
          >
            R$ 18.500,00
          </p>
        </div>
      </div>
      <Body>
        Exemplo ilustrativo com bens nacionais elegíveis e condições legais. O resultado depende da
        natureza dos bens, origem, enquadramento e demais condições.
      </Body>
      <p className="mt-4 text-[1.06rem] font-semibold leading-8 text-slate-950">
        Não é valor automático ou garantido. 9,25% não é percentual universal.
      </p>
    </SlideFrame>
  )
}

function SlideParcelas() {
  return (
    <SlideFrame>
      <Kicker>Como usar</Kicker>
      <p
        className={`${blogSerif.className} mt-4 text-4xl leading-tight text-[#9a7a3f] sm:text-5xl`}
      >
        12 parcelas
      </p>
      <Body>
        O crédito presumido deverá ser apurado e apropriado até <strong>30 de junho de 2027</strong>
        .
      </Body>
      <div className="mt-6 grid grid-cols-6 gap-2 sm:gap-3">
        {Array.from({ length: 12 }, (_, index) => (
          <span
            key={index + 1}
            className="flex aspect-square items-center justify-center rounded-lg bg-[#c4a35a] text-sm font-semibold text-[#0b1f3a] sm:text-base"
          >
            {index + 1}
          </span>
        ))}
      </div>
      <Body>
        Utilização em 12 parcelas mensais, iguais e sucessivas, a partir do período seguinte ao da
        apropriação.
      </Body>
      <p className="mt-5 rounded-lg bg-[#0b1f3a] px-4 py-3 text-[1.06rem] leading-8 text-white">
        Compensação apenas com a CBS, conforme as regras aplicáveis.
      </p>
      <Body>
        <strong>Não pode</strong> compensar outros tributos nem ser objeto de ressarcimento.
      </Body>
    </SlideFrame>
  )
}

function SlideElegibilidade() {
  return (
    <SlideFrame>
      <Kicker>Estoque não é tudo igual</Kicker>
      <Body>
        A elegibilidade depende da natureza dos bens, origem da aquisição, tratamento tributário
        anterior e hipóteses do <strong>art. 381 da LC nº 214/2025</strong>.
      </Body>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#8a7358]">
        O que observar
      </p>
      <ul className="mt-4 space-y-3">
        <Bullet>Bens importados têm regra própria de cálculo.</Bullet>
        <Bullet>
          Bens de uso e consumo pessoal, imóveis e ativo imobilizado estão sujeitos às exclusões
          legais aplicáveis.
        </Bullet>
      </ul>
      <Body>Há hipóteses de elegibilidade e exclusões legais.</Body>
      <p className="mt-5 text-[1.06rem] font-semibold leading-8 text-slate-950">
        Não basta possuir estoque. É necessário verificar se os produtos e as operações atendem às
        condições exigidas.
      </p>
      <p className="mt-6 text-sm leading-7 text-slate-500">
        Base legal: art. 381 da LC nº 214/2025
      </p>
    </SlideFrame>
  )
}

function SlideDecisao() {
  return (
    <SlideFrame>
      <Kicker>A decisão</Kicker>
      <Body>
        A decisão entre o Simples tradicional e o modelo híbrido exige análise de faturamento,
        atividade, fornecedores, clientes, custos, despesas, estoques, créditos possíveis e impacto
        financeiro.
      </Body>
      <div className="mt-6 rounded-xl bg-[#0b1f3a] px-5 py-6 text-white">
        <p className={`${blogSerif.className} text-2xl leading-snug sm:text-3xl`}>
          Empresa por empresa
        </p>
        <p className="mt-3 text-[1.06rem] leading-8 text-slate-200">
          Cada empresa tem realidade tributária diferente. O que pode ser vantajoso para uma empresa
          pode não ser para outra.
        </p>
      </div>
    </SlideFrame>
  )
}

function SlideCta() {
  return (
    <SlideFrame>
      <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-8">
        <Photo
          src="/images/blog/simples-hibrido/foto-cta.jpg"
          alt="Empresária organizando caixa em ateliê com estoque ao fundo."
          className="aspect-[4/5]"
        />
        <div>
          <Kicker>Prepare-se para 2027</Kicker>
          <p
            className={`${blogSerif.className} mt-4 text-3xl leading-snug text-slate-950 sm:text-4xl`}
          >
            Sua empresa está preparada para 2027?
          </p>
          <Body>
            A Reforma Tributária exige compreender como as mudanças afetam custos, créditos e
            competitividade.
          </Body>
          <Body>A escolha do regime tributário merece análise individualizada.</Body>
          <p className="mt-5 text-[1.06rem] font-semibold leading-8 text-slate-950">
            Planejamento tributário começa com informação.
          </p>
        </div>
      </div>
    </SlideFrame>
  )
}

const slides = {
  1: SlideCapa,
  2: SlidePossibilidade,
  3: SlidePratica,
  4: SlidePrazo,
  5: SlideEstoque,
  6: SlideSimulacao,
  7: SlideParcelas,
  8: SlideElegibilidade,
  9: SlideDecisao,
  10: SlideCta,
} as const

type SlideN = keyof typeof slides

export function SimplesHibridoSlide({ n }: { n: SlideN | `${SlideN}` }) {
  // next-mdx-remote/rsc defaults blockJS, so the MDX must pass n as a string.
  const Slide = slides[Number(n) as SlideN]
  return Slide ? <Slide /> : null
}
