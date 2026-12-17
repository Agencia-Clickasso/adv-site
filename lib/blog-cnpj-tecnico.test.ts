import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import matter from "gray-matter"

const postPath = path.join(
  process.cwd(),
  "content/blog/cnpj-tecnico-quem-precisa-se-cadastrar-e-quem-esta-dispensado.mdx"
)
const slidesPath = path.join(process.cwd(), "components/blog/cnpj-tecnico-slides.tsx")
const imagesDir = path.join(process.cwd(), "public/images/blog/cnpj-tecnico")

const photos = [
  "foto-capa.jpg",
  "foto-reforma.jpg",
  "foto-atento.jpg",
  "foto-dispensa.jpg",
  "foto-cta.jpg",
]

describe("artigo CNPJ técnico", () => {
  it("usa slides em código e as fotos originais, sem print do carrossel", () => {
    const source = fs.readFileSync(postPath, "utf8")
    const slides = fs.readFileSync(slidesPath, "utf8")
    const { data, content } = matter(source)

    expect(data.published).toBe(true)
    expect(data.category).toBe("Direito Tributário")
    expect(String(data.title)).toMatch(/CNPJ Técnico/i)

    expect(content).toContain("1º de janeiro de 2027")
    expect(content).toMatch(/nanoempreendedor/i)
    expect(content).toContain("O CNPJ técnico não significa abrir uma empresa")
    expect(content).not.toMatch(/\.png/)
    expect(content).not.toContain("BlogSlide")

    for (const n of [1, 2, 3, 4, 5, 6, 7]) {
      expect(content).toContain(`<CnpjSlide n="${n}" />`)
    }

    expect(slides).toContain("CNPJ")
    expect(slides).toContain("TÉCNICO")
    expect(slides).toContain("1º de janeiro de 2027")
    expect(slides).toMatch(/Nanoempreendedor/)
    expect(slides).toContain("O CNPJ técnico não significa abrir uma empresa")
    expect(slides).not.toContain("@dra.lucimeirexavier")
    expect(slides).not.toMatch(/GAMMA/i)

    for (const fileName of photos) {
      expect(slides).toContain(`/images/blog/cnpj-tecnico/${fileName}`)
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

    expect(content).not.toMatch(/<CnpjSlide n="2" \/>\s+1\. O chamado CNPJ técnico/)
    expect(content).not.toMatch(/<CnpjSlide n="3" \/>\s+1\. A profissão, sozinha/)
    expect(content).not.toMatch(/<CnpjSlide n="5" \/>\s+### 1\. Nanoempreendedor/)
    expect(content).not.toMatch(/<CnpjSlide n="6" \/>\s+### Já tem CNPJ\?/)
  })
})
