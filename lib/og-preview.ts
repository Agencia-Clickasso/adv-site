const DESCRIPTION_MAX = 170

export function clipOgDescription(text: string, max = DESCRIPTION_MAX) {
  const trimmed = text.trim()
  if (trimmed.length <= max) return trimmed

  const firstSentence = trimmed.match(/^.*?[.!?](?=\s|$)/)?.[0]?.trim()
  if (firstSentence && firstSentence.length >= 40 && firstSentence.length <= max) {
    return firstSentence
  }

  const sliced = trimmed.slice(0, max)
  const cut = sliced.replace(/\s+\S*$/, "").trimEnd()
  return `${cut || sliced.trimEnd()}…`
}

export function ogTitleFontSize(title: string) {
  const length = title.trim().length
  if (length > 96) return 40
  if (length > 72) return 46
  if (length > 52) return 52
  return 60
}

export function blogOgImagePath(pagePath: string) {
  const normalized = pagePath.endsWith("/") ? pagePath.slice(0, -1) : pagePath
  return `${normalized}/opengraph-image`
}

export function blogOgPreview(post: { title: string; excerpt: string; category?: string }) {
  const title = post.title.trim() || "Artigo"
  const excerpt = post.excerpt.trim()

  return {
    kicker: post.category?.trim() || "Artigo jurídico",
    title,
    description: excerpt
      ? clipOgDescription(excerpt)
      : "Artigo do blog da Lucimeire Xavier Advocacia.",
  }
}
