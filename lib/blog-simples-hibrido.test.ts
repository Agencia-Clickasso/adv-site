import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import matter from "gray-matter"

const postPath = path.join(
  process.cwd(),
  "content/blog/simples-nacional-hibrido-reforma-tributaria-ibs-cbs.mdx"
)
const slidesPath = path.join(process.cwd(), "components/blog/simples-hibrido-slides.tsx")
const imagesDir = path.join(process.cwd(), "public/images/blog/simples-hibrido")
const blogPath = path.join(process.cwd(), "lib/blog.ts")
const sitemapPath = path.join(process.cwd(), "app/sitemap.ts")
const mdxPath = path.join(process.cwd(), "components/mdx-components.tsx")

const photos = ["foto-capa.jpg", "foto-pratica.jpg", "foto-estoque.jpg", "foto-cta.jpg"]

describe("artigo Simples Nacional Híbrido", () => {
  it("usa slides em código e as fotos originais, sem print do carrossel", () => {
    const source = fs.readFileSync(postPath, "utf8")
    const slides = fs.readFileSync(slidesPath, "utf8")
    const { data, content } = matter(source)

    expect(data.published).toBe(true)
    expect(data.category).toBe("Direito Tributário")
    expect(String(data.title)).toMatch(/Simples Nacional Híbrido/i)

    expect(content).toContain("20/12/2026")
    expect(content).toMatch(/irretratável/)
    expect(content).toContain("LC nº 214/2025")
    expect(content).toContain("Não é valor automático ou garantido")
    expect(content).toContain("[formulário de contato](/#contact)")
    expect(content).not.toMatch(/\.png/)
    expect(content).not.toContain("BlogSlide")
    expect(content).not.toContain("@dra.lucimeirexavier")

    for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
      expect(content).toContain(`<SimplesHibridoSlide n="${n}" />`)
    }

    expect(slides).toContain("Simples Nacional Híbrido")
    expect(slides).toContain("20/12/2026")
    expect(slides).toContain("1º de janeiro de 2027")
    expect(slides).toContain("30 de junho de 2027")
    expect(slides).toContain("R$ 200.000,00")
    expect(slides).toContain("9,25%")
    expect(slides).toContain("R$ 18.500,00")
    expect(slides).toContain("Não é valor automático ou garantido")
    expect(slides).toContain("art. 381 da LC nº 214/2025")
    expect(slides).toContain("12 parcelas")
    expect(slides).not.toContain("@dra.lucimeirexavier")
    expect(slides).not.toMatch(/GAMMA/i)
    expect(slides).not.toMatch(/comentários/i)

    for (const fileName of photos) {
      expect(slides).toContain(`/images/blog/simples-hibrido/${fileName}`)
      expect(fs.existsSync(path.join(imagesDir, fileName))).toBe(true)
    }

    expect(fs.readdirSync(imagesDir).some((name) => name.endsWith(".png"))).toBe(false)
  })

  it("usa a largura do artigo e tipo de leitura, sem repetir o slide em lista", () => {
    const source = fs.readFileSync(postPath, "utf8")
    const slides = fs.readFileSync(slidesPath, "utf8")
    const { content } = matter(source)

    expect(slides).not.toContain("max-w-[22.5rem]")
    expect(slides).toMatch(/text-\[1\.06rem\]/)
    expect(slides).toMatch(/leading-8/)
    expect(slides).toMatch(/sm:text-4xl/)

    expect(content).not.toMatch(/<SimplesHibridoSlide n="2" \/>\s+Permanece/)
    expect(content).not.toMatch(/<SimplesHibridoSlide n="4" \/>\s+[-*] Simples Nacional/)
    expect(content).not.toMatch(/<SimplesHibridoSlide n="5" \/>\s+[-*] A possibilidade/)
    expect(content).not.toMatch(/<SimplesHibridoSlide n="8" \/>\s+[-*] Bens importados/)
  })

  it("entra no MDX, na fila do blog e no sitemap", () => {
    const mdx = fs.readFileSync(mdxPath, "utf8")
    const blog = fs.readFileSync(blogPath, "utf8")
    const sitemap = fs.readFileSync(sitemapPath, "utf8")
    const slug = "simples-nacional-hibrido-reforma-tributaria-ibs-cbs"

    expect(mdx).toContain("SimplesHibridoSlide")
    expect(blog).toContain(`"${slug}"`)
    expect(sitemap).toContain(`"${slug}"`)
  })
})
