"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryPhoto } from "@/data/gallery";

type Props = {
  photos: GalleryPhoto[];
  index: number | null;
  onChange: (index: number | null) => void;
};

const control =
  "grid size-12 place-items-center rounded-full bg-milk text-berry transition-colors duration-300 hover:bg-petal";

/** Uses <dialog>, so focus trapping, Escape and focus return are built in. */
export function Lightbox({ photos, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const photo = open ? photos[index] : undefined;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const step = (by: number) => {
    if (index === null) return;
    onChange((index + by + photos.length) % photos.length);
  };

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent backdrop:bg-cocoa/85"
    >
      {photo && (
        <div
          className="flex h-full flex-col items-center justify-center gap-5 p-4 sm:p-8"
          onClick={(e) => e.target === e.currentTarget && onChange(null)}
        >
          <button
            type="button"
            aria-label="Close photo"
            onClick={() => onChange(null)}
            className={`${control} absolute right-4 top-4 z-10 sm:right-6 sm:top-6`}
          >
            <X className="size-5" />
          </button>

          <motion.figure
            key={photo.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.22 }}
            className="flex w-full flex-col items-center gap-4"
          >
            <Image
              src={photo.image}
              alt={photo.alt}
              quality={85}
              sizes="(min-width: 1024px) 1000px, 100vw"
              placeholder="blur"
              // Fits the screen at the photo's own proportions, even before it loads
              style={{
                width: `min(100%, ${photo.image.width}px, ${(70 * photo.image.width) / photo.image.height}dvh)`,
              }}
              className="h-auto rounded-3xl"
            />
            <figcaption className="text-center font-serif text-xl text-milk" aria-live="polite">
              {photo.caption}
            </figcaption>
          </motion.figure>

          {photos.length > 1 && (
            <div className="flex items-center gap-5 text-sm text-milk">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => step(-1)}
                className={control}
              >
                <ChevronLeft className="size-5" />
              </button>
              <span className="tabular-nums">
                {index! + 1} of {photos.length}
              </span>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => step(1)}
                className={control}
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
