"use client"

import { useCallback, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"

export interface LightboxPhoto {
  src: string
  alt: string
  caption?: string
  location?: string
}

interface PhotoLightboxProps {
  photos: LightboxPhoto[]
  index: number | null
  onOpenChange: (open: boolean) => void
  onIndexChange: (index: number) => void
}

export function PhotoLightbox({
  photos,
  index,
  onOpenChange,
  onIndexChange,
}: PhotoLightboxProps) {
  const open = index !== null
  const photo = index !== null ? photos[index] : null

  const goPrev = useCallback(() => {
    if (index === null) return
    onIndexChange((index - 1 + photos.length) % photos.length)
  }, [index, photos.length, onIndexChange])

  const goNext = useCallback(() => {
    if (index === null) return
    onIndexChange((index + 1) % photos.length)
  }, [index, photos.length, onIndexChange])

  useEffect(() => {
    if (!open) return
    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") goPrev()
      if (e.key === "ArrowRight") goNext()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [open, goPrev, goNext])

  if (!photo) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-5xl overflow-hidden border-none bg-black p-0 text-white sm:rounded-lg">
        <DialogTitle className="sr-only">
          {photo.caption || photo.alt}
        </DialogTitle>
        <div className="relative aspect-[4/3] w-full bg-black sm:aspect-video">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-contain"
            sizes="95vw"
            priority
          />
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        {(photo.caption || photo.location) && (
          <div className="bg-black/90 px-4 py-3 sm:px-6">
            {photo.caption && <p className="text-sm">{photo.caption}</p>}
            {photo.location && (
              <div className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                <MapPin className="h-3.5 w-3.5" />
                {photo.location}
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
