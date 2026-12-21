import { Disclaimer } from "@/components/ui/Disclaimer";
import { navLinks } from "@/data/nav";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-latte bg-cream">
      <div className="shell flex flex-col gap-6 py-10 text-sm text-mocha md:flex-row md:items-center md:justify-between">
        <p className="font-serif text-lg text-cocoa">{site.name}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {[...navLinks, { id: "feedback", label: "Feedback" }].map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className="inline-block py-1 hover:text-berry">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-latte/70 px-5 py-5 text-mocha">
        <Disclaimer className="text-cocoa" />
        {site.preview && (
          <p className="mt-2 text-center text-xs">
            Items tagged “Sample”, prices and café details are placeholders until confirmed.
          </p>
        )}
      </div>
    </footer>
  );
}
