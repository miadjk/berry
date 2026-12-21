"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { FilterBar } from "@/components/ui/FilterBar";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { categories, products, type CategoryId } from "@/data/menu";
import { site } from "@/data/site";

const available = site.preview ? products : products.filter((p) => p.source !== "sample");

const options: { id: CategoryId | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  ...categories.filter((c) => available.some((p) => p.category === c.id)),
];

export function MenuSection() {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const visible = available.filter((p) => category === "all" || p.category === category);

  return (
    <section id="menu" className="bg-milk py-20 lg:py-28">
      <div className="shell">
        <Reveal className="grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_24rem] lg:items-end">
          <h2 className="section-title">What are you in the mood for?</h2>
          {site.preview && (
            <p className="text-sm text-mocha">
              We’re still writing up our full menu. Drawings stand in for photos, and anything
              marked “Sample” may change.
            </p>
          )}
        </Reveal>

        <Reveal className="mb-8 mt-8">
          <FilterBar
            label="Menu categories"
            options={options}
            value={category}
            onChange={setCategory}
          />
          <p className="sr-only" aria-live="polite">
            Showing {visible.length} items
          </p>
        </Reveal>

        <Reveal>
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {/* Keyed by category so each switch replays the entrance */}
            {visible.map((product, i) => (
              <motion.li
                key={`${category}-${product.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i, 7) * 0.035 }}
              >
                <ProductCard product={product} />
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
