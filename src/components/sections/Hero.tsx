"use client";

import { ArrowRight, Bean, Heart, MapPin, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import heroPhoto from "@/assets/photos/thai-table.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Steam } from "@/components/ui/Steam";
import { bestSellers, products, showBestSellers } from "@/data/menu";
import { site } from "@/data/site";

// Names only: their photos are shown once, in the Best Sellers section.
const featured = showBestSellers
  ? bestSellers.flatMap((b) => products.find((p) => p.id === b.productId)?.name ?? []).slice(0, 3)
  : [];

const rise = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[30%] bg-blush lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[32%] lg:rounded-bl-[6rem]"
      />
      <div className="shell relative grid items-center gap-x-14 gap-y-16 pb-20 pt-12 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1fr_1.08fr] lg:py-14">
        <motion.div
          initial="hidden"
          animate="shown"
          transition={{ staggerChildren: 0.12 }}
          className="max-w-xl"
        >
          <motion.h1 data-reveal variants={rise}>
            <span className="block font-serif text-2xl italic text-berry lg:text-3xl">
              {site.name}
            </span>
            <span className="mt-4 block font-serif text-[clamp(2.75rem,1.6rem+4.6vw,5rem)] leading-[1.04] tracking-[-0.025em]">
              {site.hero.title}
            </span>
          </motion.h1>
          <motion.p data-reveal variants={rise} className="mt-7 text-lg leading-relaxed lg:text-xl">
            {site.hero.intro}
          </motion.p>
          <motion.p data-reveal variants={rise} className="mt-3 max-w-md text-mocha">
            {site.hero.detail}
          </motion.p>
          <motion.div data-reveal variants={rise} className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#menu">
              See the menu
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </ButtonLink>
            <ButtonLink href="#visit" variant="outline">
              <MapPin className="size-4" aria-hidden />
              Plan your visit
            </ButtonLink>
          </motion.div>
          {featured.length > 0 && (
            <motion.p data-reveal variants={rise} className="mt-8 text-sm text-mocha">
              <Sparkles className="mr-1.5 inline size-4 text-oven" aria-hidden />
              Featured:{" "}
              {featured.map((name, i) => (
                <span key={name}>
                  {i > 0 && " · "}
                  <a
                    href="#best-sellers"
                    className="text-cocoa underline decoration-petal decoration-2 underline-offset-4 transition-colors hover:text-berry hover:decoration-berry"
                  >
                    {name}
                  </a>
                </span>
              ))}
            </motion.p>
          )}
        </motion.div>

        {/* The photo sits in an arched frame with a curl of steam */}
        <motion.div
          data-reveal
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-8 w-full max-w-[36rem] lg:mt-10"
        >
          <Steam className="absolute -top-16 left-1/2 w-20 text-oven" />
          <div className="arch border-[3px] border-oven bg-cream p-2.5 sm:p-3.5">
            <div className="arch relative aspect-[9/10] overflow-hidden bg-latte lg:aspect-auto lg:h-[min(40rem,calc(100svh-13rem))]">
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={heroPhoto}
                  alt="A wooden table filled with Thai noodles, curries, grilled skewers, mango and purple rice"
                  fill
                  priority
                  placeholder="blur"
                  quality={85}
                  sizes="(min-width: 1024px) 900px, 140vw"
                  className="object-cover object-[52%_50%]"
                />
              </motion.div>
            </div>
          </div>

          <span className="drift absolute -left-3 top-[24%] grid size-14 place-items-center rounded-full bg-ube text-cocoa sm:-left-5">
            <Bean className="size-6" strokeWidth={1.6} aria-hidden />
          </span>
          <span
            className="drift absolute -right-2 bottom-[14%] grid size-12 place-items-center rounded-full bg-petal text-berry sm:-right-5"
            style={{ animationDelay: "-3s" }}
          >
            <Heart className="size-5" strokeWidth={1.8} aria-hidden />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
