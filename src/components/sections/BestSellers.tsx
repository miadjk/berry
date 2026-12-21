import { Heart, Star } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import {
  bestSellers,
  bestSellersAreSamples,
  formatPrice,
  products,
  showBestSellers,
} from "@/data/menu";

type Pick = (typeof bestSellers)[number];

const picks = bestSellers.flatMap((pick) => {
  const product = products.find((p) => p.id === pick.productId);
  return product?.image ? [{ ...pick, product, image: product.image }] : [];
});

function Badge({ label }: { label: Pick["label"] }) {
  const Icon = label === "Best Seller" ? Star : Heart;
  return (
    <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-petal px-3 py-1 text-xs font-medium text-berry-dark">
      <Icon className="size-3.5" aria-hidden />
      {label}
    </span>
  );
}

export function BestSellers() {
  if (!showBestSellers || !picks.length) return null;
  const [lead, ...rest] = picks;

  return (
    <section id="best-sellers" className="bg-blush py-20 lg:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <h2 className="section-title">
            Can’t decide? <em>Start here.</em>
          </h2>
          {bestSellersAreSamples && (
            <p className="mt-4 text-sm text-mocha">
              Preview picks. Our real best sellers will be confirmed soon.
            </p>
          )}
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
          <Reveal>
            <article className="group">
              <div className="arch border-[3px] border-oven p-2.5">
                <div className="arch relative aspect-[6/7] overflow-hidden bg-matcha">
                  <Image
                    src={lead.image}
                    alt={lead.product.name}
                    fill
                    placeholder="blur"
                    quality={85}
                    sizes="(min-width: 1024px) 640px, 120vw"
                    className="object-cover object-[16%_50%] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-col items-center text-center">
                <span className="contents [&>span]:self-center">
                  <Badge label={lead.label} />
                </span>
                <h3 className="mt-3 font-serif text-3xl">{lead.product.name}</h3>
                <p className="mt-2 max-w-sm text-mocha">{lead.product.description}</p>
                <p className="mt-2 text-sm italic text-mocha">{formatPrice(lead.product.price)}</p>
              </div>
            </article>
          </Reveal>

          <ul className="flex flex-col justify-between gap-6">
            {rest.map(({ product, label, image }, i) => (
              <li key={product.id}>
                <Reveal delay={i * 0.08}>
                  <article
                    className={`group flex flex-col gap-5 rounded-[2rem] bg-milk p-3 transition-shadow duration-300 hover:shadow-soft sm:items-center ${
                      i % 2 ? "sm:flex-row-reverse" : "sm:flex-row"
                    }`}
                  >
                    <div className="relative aspect-[6/5] overflow-hidden rounded-3xl bg-latte sm:w-[46%] sm:shrink-0">
                      <Image
                        src={image}
                        alt={product.name}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col px-3 pb-3 sm:px-2 sm:pb-0">
                      <Badge label={label} />
                      <h3 className="mt-3 font-serif text-2xl leading-tight">{product.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-mocha">
                        {product.description}
                      </p>
                      <p className="mt-2 text-sm italic text-mocha">{formatPrice(product.price)}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
