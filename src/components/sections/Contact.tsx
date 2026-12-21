import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { FacebookIcon, InstagramIcon, MessengerIcon } from "@/components/ui/SocialIcons";
import { site } from "@/data/site";

const { facebook, instagram, messenger, email } = site.contact;

const channels = [
  { label: "Facebook", href: facebook, Icon: FacebookIcon },
  { label: "Instagram", href: instagram, Icon: InstagramIcon },
  { label: "Messenger", href: messenger, Icon: MessengerIcon },
  { label: "Email", href: email && `mailto:${email}`, Icon: Mail },
];

const tile = "flex items-center gap-4 rounded-3xl p-4 sm:p-5";

export function Contact() {
  return (
    <section id="contact" className="bg-blush py-20 lg:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-20">
        <Reveal>
          <h2 className="section-title">Keep in touch</h2>
          <p className="mt-4 max-w-sm text-mocha">
            Got a question about the menu or a visit? Message us wherever you already hang out.
          </p>
        </Reveal>

        <Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {channels.map(({ label, href, Icon }) => {
              const body = (
                <>
                  <Icon className="size-6 shrink-0 text-berry" strokeWidth={1.75} />
                  <span className="flex-1">
                    <span className="block font-semibold leading-snug">{label}</span>
                    {!href && <span className="text-sm italic text-mocha">Link to be added</span>}
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className={`${tile} group bg-milk transition duration-300 hover:-translate-y-0.5 hover:shadow-soft`}
                    >
                      {body}
                      <ArrowUpRight
                        className="size-5 text-mocha transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </a>
                  ) : (
                    <div className={`${tile} border border-dashed border-mocha/45`}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
