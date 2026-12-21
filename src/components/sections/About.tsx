import { CupSoda, Flame, Soup, type LucideIcon } from "lucide-react";
import Image from "next/image";
// Both photos appear only here, so this section doesn't repeat the menu or gallery.
import curry from "@/assets/photos/detail-vegetable-curry.jpg";
import soupMango from "@/assets/photos/detail-soup-mango.jpg";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

// Limited to what the café's own materials and photos show.
const highlights: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Flame, title: "Wood-fired pizza", text: "Baked in a wood-fired oven." },
  { icon: Soup, title: "Thai plates", text: "Curries, noodles and skewers to share." },
  {
    icon: CupSoda,
    title: "Something to sip",
    text: "Coffee, tea, and halo-halo when it’s hot out.",
  },
];

export function About() {
  const { title, paragraphs, story, storyPlaceholder, welcome } = site.about;

  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="relative pb-16 pr-10 sm:pr-24 lg:pr-16">
          <Image
            src={curry}
            alt="A black bowl of curry with carrots, long beans and basil"
            placeholder="blur"
            sizes="(min-width: 1024px) 480px, 85vw"
            className="h-auto w-full rounded-[2rem]"
          />
          <Image
            src={soupMango}
            alt="A bowl of shrimp soup with chili beside sliced mango and lime"
            placeholder="blur"
            sizes="(min-width: 1024px) 270px, 50vw"
            className="absolute bottom-0 right-0 h-auto w-[52%] rounded-3xl border-8 border-cream"
          />
        </Reveal>

        <Reveal>
          <h2 className="section-title">{title}</h2>
          <div className="mt-6 max-w-[34rem] space-y-4 text-mocha">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {story && <p>{story}</p>}
            {!story && site.preview && (
              <PlaceholderNote>
                <strong className="font-semibold">Our story, to be added:</strong>{" "}
                {storyPlaceholder}
              </PlaceholderNote>
            )}
          </div>

          <dl className="mt-9 grid gap-x-6 gap-y-5 border-t border-latte pt-7 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title: name, text }) => (
              <div key={name}>
                <dt className="font-semibold leading-snug">
                  <Icon className="mb-2.5 size-6 text-oven" strokeWidth={1.6} aria-hidden />
                  {name}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-mocha">{text}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-9 font-serif text-2xl italic text-berry">{welcome}</p>
        </Reveal>
      </div>
    </section>
  );
}
