import Image from "next/image";
import { formatPrice, type Product } from "@/data/menu";
import { ProductArt } from "./ProductArt";

/** A compact row on phones, a card from the `sm` breakpoint up. */
export function ProductCard({ product }: { product: Product }) {
  const { name, description, image, art, price, source } = product;

  return (
    <article className="group flex h-full gap-4 rounded-3xl border border-latte bg-milk p-2.5 transition duration-300 hover:-translate-y-1 hover:border-petal hover:shadow-soft sm:flex-col sm:gap-0">
      <div className="relative aspect-square w-28 shrink-0 self-start overflow-hidden rounded-2xl bg-latte sm:aspect-[6/5] sm:w-full">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 140px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          art && (
            <ProductArt
              kind={art}
              className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-1 pr-2 sm:px-2.5 sm:pb-2 sm:pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold leading-snug">{name}</h3>
          {source === "sample" && (
            <span className="rounded-full border border-dashed border-mocha/50 px-2 text-xs leading-5 text-mocha">
              Sample
            </span>
          )}
        </div>
        <p className="mt-1 text-sm leading-relaxed text-mocha">{description}</p>
        <p
          className={`mt-auto pt-2.5 text-sm ${price === null ? "italic text-mocha" : "font-semibold text-berry"}`}
        >
          {formatPrice(price)}
        </p>
      </div>
    </article>
  );
}
