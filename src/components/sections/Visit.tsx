import { Clock, MapPin, Navigation, Phone, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

function Detail({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 py-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blush text-berry">
        <Icon className="size-5" strokeWidth={1.7} aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">{title}</h3>
        <div className="mt-0.5 text-mocha">{children}</div>
      </div>
    </div>
  );
}

const Pending = ({ children }: { children: React.ReactNode }) => (
  <p className="italic">{children}</p>
);

export function Visit() {
  const { address, phone, hours, mapEmbedUrl, directionsUrl } = site.visit;
  const directions =
    directionsUrl ??
    (address
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${site.name}, ${address}`)}`
      : null);

  return (
    <section id="visit" className="py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
        <Reveal>
          <h2 className="section-title">Come say hello</h2>
          <div className="mt-6 divide-y divide-latte">
            <Detail icon={MapPin} title="Address">
              {address ? <p>{address}</p> : <Pending>Address to be added</Pending>}
            </Detail>
            <Detail icon={Clock} title="Opening hours">
              {hours.length ? (
                <dl className="max-w-sm">
                  {hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4">
                      <dt>{h.days}</dt>
                      <dd className="tabular-nums">{h.hours}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <Pending>Hours to be added</Pending>
              )}
            </Detail>
            <Detail icon={Phone} title="Contact number">
              {phone ? (
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:text-berry">
                  {phone}
                </a>
              ) : (
                <Pending>Phone number to be added</Pending>
              )}
            </Detail>
          </div>
          {directions && (
            <div className="mt-6">
              <ButtonLink href={directions} external>
                <Navigation className="size-4" aria-hidden />
                Get directions
              </ButtonLink>
            </div>
          )}
        </Reveal>

        <Reveal className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-latte bg-matcha/60">
          {mapEmbedUrl ? (
            <iframe
              src={mapEmbedUrl}
              title={`Map showing ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
              allowFullScreen
            />
          ) : (
            <MapPlaceholder />
          )}
        </Reveal>
      </div>
    </section>
  );
}

/** An obviously drawn map, so nobody mistakes it for a real location. */
function MapPlaceholder() {
  return (
    <>
      <svg
        viewBox="0 0 500 400"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <path d="M-20 300 C90 250 150 330 260 290 S430 220 530 260 V420 H-20 Z" fill="#e6daf1" />
        <g stroke="#fffdf8" strokeWidth="16" fill="none" strokeLinecap="round">
          <path d="M-20 120 C120 90 220 170 520 110" />
          <path d="M140 -20 C120 130 210 240 170 420" />
          <path d="M360 -20 C390 120 330 260 380 420" />
        </g>
        <g fill="#c8d8a6">
          <circle cx="62" cy="50" r="20" />
          <circle cx="92" cy="66" r="14" />
          <circle cx="446" cy="180" r="22" />
          <circle cx="270" cy="62" r="16" />
        </g>
      </svg>
      <div className="absolute inset-0 grid place-items-center p-6">
        <div className="rounded-3xl bg-milk px-7 py-6 text-center shadow-soft">
          <MapPin className="drift mx-auto size-8 text-oven" strokeWidth={1.7} aria-hidden />
          {site.visit.address ? (
            <>
              <p className="mt-3 font-serif text-xl">Find us in Lupon</p>
              <p className="mt-1 max-w-64 text-sm text-mocha">{site.visit.address}</p>
            </>
          ) : (
            <>
              <p className="mt-3 font-serif text-xl">Our map is on its way</p>
              <p className="mt-1 text-sm text-mocha">
                Directions will appear here with our address.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
