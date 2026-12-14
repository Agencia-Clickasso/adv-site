import { describe, expect, it } from "vitest"
import {
  getPergunta,
  getPerguntaSlugs,
  getPerguntasByTheme,
  getTheme,
  PERGUNTA_THEMES,
  PERGUNTAS,
} from "@/lib/perguntas"

const perguntasSlugs = new Set(getPerguntaSlugs())

const knownTopLevelPrefixes = [
  "/perguntas/",
  "/blog/",
  "/areas/",
  "/advogada-tributarista-",
  "/teses-e-oportunidades-tributarias",
]

function isKnownHref(href: string) {
  if (href === "/") return true
  if (knownTopLevelPrefixes.some((prefix) => href.startsWith(prefix))) return true
  return perguntasSlugs.has(href.replace("/perguntas/", ""))
}

describe("catálogo de perguntas", () => {
  it("tem slugs únicos e em kebab-case", () => {
    const slugs = PERGUNTAS.map((pergunta) => pergunta.slug)
    expect(new Set(slugs).size).toBe(slugs.length)

    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    }
  })

  it("tem o H1 como pergunta de compra", () => {
    for (const pergunta of PERGUNTAS) {
      expect(pergunta.question.trim().endsWith("?")).toBe(true)
    }
  })

  it("responde todas as perguntas com uma resposta direta", () => {
    for (const pergunta of PERGUNTAS) {
      expect(pergunta.answer.length).toBeGreaterThan(80)
      expect(pergunta.sections.length).toBeGreaterThanOrEqual(2)
      expect(pergunta.faqs.length).toBeGreaterThanOrEqual(2)
    }
  })

  it("aponta só para rotas internas conhecidas", () => {
    for (const pergunta of PERGUNTAS) {
      for (const item of pergunta.related) {
        expect(item.href.startsWith("/")).toBe(true)
        expect(isKnownHref(item.href)).toBe(true)
      }
    }
  })

  it("distribui as perguntas entre todos os temas", () => {
    for (const theme of PERGUNTA_THEMES) {
      expect(getPerguntasByTheme(theme.id).length).toBeGreaterThan(0)
    }
  })

  it("resolve pergunta e tema por slug", () => {
    const pergunta = getPergunta("como-suspender-execucao-fiscal")

    expect(pergunta?.theme).toBe("cobranca")
    expect(getTheme("cobranca")?.label).toBe("Cobrança, autuação e execução fiscal")
    expect(getPergunta("nao-existe")).toBeUndefined()
  })

  it("marca a data de atualização em ISO", () => {
    for (const pergunta of PERGUNTAS) {
      expect(pergunta.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })
})
