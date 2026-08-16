import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { FieldPhoto } from "@/data/gallery"

const serviceTypeLabels: Record<string, string> = {
  "water-damage": "Water Damage",
  "fire-damage": "Fire Damage",
  mold: "Mold Remediation",
  "smoke-damage": "Smoke Damage",
  "storm-damage": "Storm Damage",
}

const DOUGLAS_STORM_CASE_STUDY = "douglas-storm-response"

function pickPreviewPhotos(photos: FieldPhoto[]): FieldPhoto[] {
  const recentWork = photos.filter((p) => p.caseStudy !== DOUGLAS_STORM_CASE_STUDY)
  const stormPhotos = photos.filter((p) => p.caseStudy === DOUGLAS_STORM_CASE_STUDY)

  const picks = [
    recentWork.find((p) => p.serviceType === "mold"),
    recentWork.find((p) => p.serviceType === "water-damage"),
    stormPhotos.find((p) => p.caption.toLowerCase().includes("harnessed")) ||
      stormPhotos[0],
  ]

  return picks.filter((p): p is FieldPhoto => Boolean(p))
}

interface GalleryPreviewSectionProps {
  photos: FieldPhoto[]
}

export function GalleryPreviewSection({ photos }: GalleryPreviewSectionProps) {
  const previewPhotos = pickPreviewPhotos(photos)
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Work Speaks for Itself
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Real photos from real jobs across metro Atlanta and North Georgia.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {previewPhotos.map((photo) => (
            <Card key={photo.id} className="overflow-hidden">
              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold">
                  {serviceTypeLabels[photo.serviceType]}
                </h3>
                <p className="text-sm text-muted-foreground">{photo.location}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" variant="outline" asChild>
            <Link href="/gallery">View Full Gallery</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
