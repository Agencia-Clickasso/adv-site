import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { blogOgImagePath, blogOgPreview, ogTitleFontSize } from "@/lib/og-preview"

describe("blogOgImagePath", () => {
  it("aponta para o gerador OG do slug", () => {
    expect(
      blogOgImagePath("/blog/cnpj-tecnico-quem-precisa-se-cadastrar-e-quem-esta-dispensado")
    ).toBe("/blog/cnpj-tecnico-quem-precisa-se-cadastrar-e-quem-esta-dispensado/opengraph-image")
  })
})

describe("blogOgPreview", () => {
  it("usa categoria, título e excerpt do artigo", () => {
    expect(
      blogOgPreview({
        title: "Reforma Tributária: sua empresa conhece o Simples Nacional Híbrido?",
        excerpt:
          "A possibilidade de recolher IBS e CBS pelo regime regular pode mudar o planejamento tributário das pequenas empresas.",
        category: "Direito Tributário",
      })
    ).toEqual({
      kicker: "Direito Tributário",
      title: "Reforma Tributária: sua empresa conhece o Simples Nacional Híbrido?",
      description:
        "A possibilidade de recolher IBS e CBS pelo regime regular pode mudar o planejamento tributário das pequenas empresas.",
    })
  })

  it("cai em Artigo jurídico quando a categoria vem vazia", () => {
    expect(blogOgPreview({ title: "Título", excerpt: "Resumo" }).kicker).toBe("Artigo jurídico")
  })

  it("encurta excerpt longo para caber no card", () => {
    const preview = blogOgPreview({ title: "Título", excerpt: "Palavra ".repeat(80) })
    expect(preview.description.length).toBeLessThanOrEqual(180)
    expect(preview.description.endsWith("…")).toBe(true)
  })

  it("prefere a primeira frase quando o excerpt passa do limite", () => {
    const preview = blogOgPreview({
      title: "Título",
      excerpt:
        "A possibilidade de recolher IBS e CBS pelo regime regular pode mudar o planejamento tributário das pequenas empresas. Veja o prazo de 20/12/2026, o crédito de estoque da LC 214/2025 e por que a escolha é empresa a empresa.",
    })

    expect(preview.description).toBe(
      "A possibilidade de recolher IBS e CBS pelo regime regular pode mudar o planejamento tributário das pequenas empresas."
    )
  })
})

describe("ogTitleFontSize", () => {
  it("reduz o título longo para o card 1200×630", () => {
    expect(ogTitleFontSize("CNPJ Técnico")).toBeGreaterThan(ogTitleFontSize("A".repeat(90)))
  })
})

describe("gerador OG do artigo", () => {
  it("lê o post e pinta o texto no card compartilhado", () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), "app/blog/[slug]/opengraph-image.tsx"),
      "utf8"
    )

    expect(source).toContain("getPostData")
    expect(source).toContain("blogOgPreview")
    expect(source).toContain("renderOgCard")
  })
})
