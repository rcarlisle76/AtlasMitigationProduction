import type { Metadata } from "next"
import GalleryPageClient from "./gallery-client"
import {
  getAllPanoramaImages,
  getAllFieldPhotos,
  getAllGalleryItems,
} from "@/lib/sanity/fetch-with-fallback"
import { buildOpenGraph, buildTwitter } from "@/lib/seo/metadata"

export const revalidate = 60

const ogTitle = "Restoration Project Gallery | Atlas Mitigation"
const ogDescription =
  "Real photos from our restoration crews throughout metro Atlanta and North Georgia. Quality workmanship on every job."

export const metadata: Metadata = {
  title: "Restoration Project Gallery",
  description:
    "Real photos from our restoration projects in Acworth, Marietta, Kennesaw and metro Atlanta. Water damage, mold remediation, and storm response work. Call (770) 588-1119.",
  openGraph: buildOpenGraph({
    title: ogTitle,
    description: ogDescription,
    path: "/gallery",
  }),
  twitter: buildTwitter({ title: ogTitle, description: ogDescription }),
  alternates: {
    canonical: "/gallery",
  },
}

export default async function GalleryPage() {
  const [panoramaImages, fieldPhotos, galleryProjects] = await Promise.all([
    getAllPanoramaImages(),
    getAllFieldPhotos(),
    getAllGalleryItems(),
  ])
  return (
    <GalleryPageClient
      panoramaImages={panoramaImages}
      fieldPhotos={fieldPhotos}
      galleryProjects={galleryProjects}
    />
  )
}
