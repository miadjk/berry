"use client";

import { Maximize2 } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { FilterBar } from "@/components/ui/FilterBar";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { galleryGroups, galleryPhotos, type GalleryGroup } from "@/data/gallery";

const options: { id: GalleryGroup | "all"; label: string }[] = [
  { id: "all", label: "All photos" },
  ...galleryGroups.filter((g) => galleryPhotos.some((p) => p.group === g.id)),
];

export function Gallery() {
  const [group, setGroup] = useState<GalleryGroup | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const photos = galleryPhotos.filter((p) => group === "all" || p.group === group);

  return (
    <section id="gallery" className="bg-milk py-20 lg:py-28">
      <div className="shell">
        <Reveal className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="section-title">Fresh from our table</h2>
          <FilterBar label="Gallery photos" options={options} value={group} onChange={setGroup} />
        </Reveal>

        {/* Columns keep every photo at its own proportions */}
        <motion.ul
          key={group}
          className="mt-10 columns-2 gap-3 sm:gap-5 lg:columns-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {photos.map((photo, i) => (
            <li key={photo.id} className="mb-3 break-inside-avoid sm:mb-5">
              <Reveal>
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Enlarge photo: ${photo.caption}`}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-latte sm:rounded-3xl"
                >
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 390px, 50vw"
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-milk text-berry opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="size-4" aria-hidden />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </motion.ul>
      </div>

      <Lightbox photos={photos} index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}
