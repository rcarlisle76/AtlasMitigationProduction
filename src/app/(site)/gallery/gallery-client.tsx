"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BeforeAfterSlider, PhotoLightbox } from "@/components/gallery"
import { type PanoramaImage, type FieldPhoto, type GalleryProject } from "@/data/gallery"

const fieldPhotoFilterLabels: Record<string, string> = {
  all: "All Photos",
  "water-damage": "Water Damage",
  mold: "Mold Remediation",
  "storm-damage": "Storm Damage",
}

const DOUGLAS_STORM_CASE_STUDY = "douglas-storm-response"

interface GalleryPageClientProps {
  panoramaImages: PanoramaImage[]
  fieldPhotos: FieldPhoto[]
  galleryProjects: GalleryProject[]
}

export default function GalleryPageClient({
  panoramaImages,
  fieldPhotos,
  galleryProjects,
}: GalleryPageClientProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const [lightbox, setLightbox] = useState<{
    photos: FieldPhoto[]
    index: number
  } | null>(null)

  const stormResponsePhotos = fieldPhotos.filter(
    (p) => p.caseStudy === DOUGLAS_STORM_CASE_STUDY
  )
  const recentWorkPhotos = fieldPhotos.filter(
    (p) => p.caseStudy !== DOUGLAS_STORM_CASE_STUDY
  )

  const filteredFieldPhotos: FieldPhoto[] =
    selectedFilter === "all"
      ? recentWorkPhotos
      : recentWorkPhotos.filter((p) => p.serviceType === selectedFilter)

  const visibleStormPhotos = stormResponsePhotos.slice(0, 6)

  return (
    <>
      {/* Hero Section */}
      <section className="bg-atlas-secondary py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Restoration Project Gallery
            </h1>
            <p className="mt-6 text-lg text-white/80">
              Real photos from real jobs across metro Atlanta and North
              Georgia &mdash; straight from our crews on site.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button variant="emergency" size="lg" asChild>
                <a href="tel:+17705881119" className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  (770) 588-1119
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white bg-transparent text-white hover:bg-white hover:text-atlas-secondary"
                asChild
              >
                <Link href="/contact">Get Free Estimate</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Transformations */}
      {galleryProjects.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Badge className="mb-4 bg-atlas-primary">Transformations</Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Before &amp; After
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Drag the slider to see the full transformation on real
                restoration projects.
              </p>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-2">
              {galleryProjects.map((project) => (
                <div
                  key={project.id}
                  className="overflow-hidden rounded-lg border bg-white shadow-sm"
                >
                  <BeforeAfterSlider
                    beforeImage={project.beforeImage}
                    afterImage={project.afterImage}
                    beforeAlt={`${project.title} — before`}
                    afterAlt={`${project.title} — after`}
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold">{project.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-atlas-primary">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {project.location}
                      </div>
                      {project.duration && <span>{project.duration}</span>}
                    </div>
                    {project.stats.length > 0 && (
                      <div className="mt-4 grid grid-cols-3 gap-2 border-t pt-4">
                        {project.stats.map((stat) => (
                          <div key={stat.label}>
                            <div className="text-sm font-bold">
                              {stat.value}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Storm Response Case Study */}
      <section className="bg-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="emergency" className="mb-4">
              Case Study
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Hurricane Response: Douglas, GA
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Real photos from our crews on the ground after a major storm tore
              through Douglas, GA &mdash; from fallen trees and roof breaches to
              emergency tarping and drying for homes and local businesses.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStormPhotos.map((photo, i) => (
              <button
                key={photo.id}
                type="button"
                onClick={() =>
                  setLightbox({ photos: visibleStormPhotos, index: i })
                }
                className="group overflow-hidden rounded-lg bg-white text-left shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground">
                    {photo.caption}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-atlas-primary">
                    <MapPin className="h-3.5 w-3.5" />
                    {photo.location}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground">
              Showing 6 of {stormResponsePhotos.length} photos from this response.
            </p>
            <Button size="lg" className="mt-4" asChild>
              <Link href="/blog/storm-damage-case-study-douglas-ga">
                Read the Full Case Study
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Recent Work */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Recent Work
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Photos from jobs across our service area, documented by our
              crews on site.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {Object.entries(fieldPhotoFilterLabels).map(([key, label]) => (
              <Button
                key={key}
                variant={selectedFilter === key ? "default" : "outline"}
                onClick={() => setSelectedFilter(key)}
                className="rounded-full"
              >
                {label}
              </Button>
            ))}
          </div>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Showing {filteredFieldPhotos.length}{" "}
            {filteredFieldPhotos.length === 1 ? "photo" : "photos"}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFieldPhotos.map((photo, i) => (
              <button
                key={photo.id}
                type="button"
                onClick={() =>
                  setLightbox({ photos: filteredFieldPhotos, index: i })
                }
                className="group overflow-hidden rounded-lg border bg-white text-left shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <Badge variant="outline" className="mb-2 capitalize">
                    {fieldPhotoFilterLabels[photo.serviceType] ?? photo.serviceType}
                  </Badge>
                  <p className="text-sm text-muted-foreground">
                    {photo.caption}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-atlas-primary">
                    <MapPin className="h-3.5 w-3.5" />
                    {photo.location}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 360° Virtual Tours Section */}
      <section className="bg-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 bg-atlas-primary">Interactive</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              360° Virtual Tours
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Explore our restoration projects in immersive 360°. Click and drag
              to look around and see the full scope of our work.
            </p>
          </div>

          {/* Panorama Thumbnail Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {panoramaImages.map((pano) => (
              <Link
                key={pano.id}
                href={`/gallery/360/${pano.id}`}
                className="group rounded-lg focus:outline-none focus:ring-2 focus:ring-atlas-primary focus:ring-offset-2"
              >
                <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={pano.thumbnailUrl}
                    alt={pano.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* 360° Badge */}
                  <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-atlas-primary px-3 py-1 text-xs font-bold text-white shadow-lg">
                    <span>360°</span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="text-center text-white">
                      <div className="text-sm font-semibold">
                        Open 360° tour
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="font-semibold leading-tight">
                    {pano.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    {pano.serviceTitle && (
                      <Badge variant="secondary" className="text-xs">
                        {pano.serviceTitle}
                      </Badge>
                    )}
                    {pano.locationCity && (
                      <span className="text-xs text-muted-foreground">
                        {pano.locationCity}, GA
                      </span>
                    )}
                  </div>
                  {pano.caption && (
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {pano.caption}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-atlas-primary py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Restore Your Property?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Let us bring your property back to its pre-loss condition. Contact
            us today for a free estimate or 24/7 emergency service.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              variant="emergency"
              size="xl"
              className="bg-white text-atlas-primary hover:bg-white/90"
              asChild
            >
              <a href="tel:+17705881119" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                (770) 588-1119
              </a>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="border-white bg-transparent text-white hover:bg-white hover:text-atlas-primary"
              asChild
            >
              <Link href="/contact">Request Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      <PhotoLightbox
        photos={(lightbox?.photos ?? []).map((p) => ({
          src: p.src,
          alt: p.alt,
          caption: p.caption,
          location: p.location,
        }))}
        index={lightbox?.index ?? null}
        onOpenChange={(open) => {
          if (!open) setLightbox(null)
        }}
        onIndexChange={(index) =>
          setLightbox((prev) => (prev ? { ...prev, index } : prev))
        }
      />
    </>
  )
}
