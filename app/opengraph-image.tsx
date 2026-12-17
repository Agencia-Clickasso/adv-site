import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card"

export const alt =
  "Lucimeire Xavier Advocacia — Direito Tributário em São Paulo, ABC e Grande São Paulo"
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

/** Shared OG preview for the site (WhatsApp, LinkedIn, Facebook, etc.). */
export default function OpenGraphImage() {
  return renderOgCard({
    kicker: "Advocacia tributária estratégica",
    title: "Lucimeire Xavier Advocacia",
    description:
      "Direito tributário para empresas e clínicas — com clareza, prevenção e segurança jurídica.",
    titleSize: 64,
    descriptionSize: 32,
  })
}
