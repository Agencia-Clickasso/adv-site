import { getPostData } from "@/lib/blog"
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card"
import { blogOgPreview } from "@/lib/og-preview"
import { SEO } from "@/lib/seo"

export const alt = "Artigo do blog — Lucimeire Xavier Advocacia"
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostData(slug)

  if (!post) {
    return renderOgCard({
      kicker: "Artigo jurídico",
      title: SEO.siteName,
      description: SEO.defaultDescription,
    })
  }

  return renderOgCard(blogOgPreview(post))
}
