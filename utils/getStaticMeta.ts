import { Metadata } from "next"
import metaData from "@/lib/data/meta.json"

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

export const getBasicPath = (path: string) => {
  return new URL(path, baseUrl).toString()
}

export const getStaticMeta = (
  pageName: keyof typeof metaData
): Metadata => {
  const meta = metaData[pageName]

  return {
    title: meta.title,
    description: meta.description,

    metadataBase: new URL(baseUrl),

    alternates: {
      canonical: new URL(pageName, baseUrl).toString(),
    },

    openGraph: {
      title: meta.title,
      description: meta.description,
      siteName: meta.title,
      type: "website",
      url: new URL(pageName, baseUrl).toString(),
      images: [
        "https://term-cat.ru/_next/static/media/logo.6b56f61b.svg",
      ],
    },

    twitter: {
      card: "summary",
      title: meta.title,
      description: meta.description,
      images: [
        "https://term-cat.ru/_next/static/media/logo.6b56f61b.svg",
      ],
    },
  }
}
