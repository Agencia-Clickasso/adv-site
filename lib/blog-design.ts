import localFont from "next/font/local"

// Self-hosted variable fonts (latin subset, OFL) so the build never depends on
// fetching fonts.googleapis.com — the hosted build failed intermittently there.
export const blogSerif = localFont({
  src: "./fonts/CormorantGaramond-Variable.woff2",
  weight: "500 700",
  style: "normal",
  display: "swap",
})

export const blogSans = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  weight: "400 800",
  style: "normal",
  display: "swap",
})

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date))
}
